import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";
import {
  RESUME_BUCKET,
  generateSafeResumePath,
  isValidEmail,
  sanitizeHttpUrl,
  validateResumeFile,
} from "@/lib/recruitment";
import { sendRecruitmentNotifications } from "@/lib/recruitment-email";

export async function POST(request: NextRequest) {
  if (!isSupabaseServiceConfigured()) {
    return NextResponse.json(
      {
        error:
          "Recruitment storage is not yet configured. Please contact our careers team directly while setup is completed.",
        code: "STORAGE_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Database service unavailable.", code: "DB_UNAVAILABLE" },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const str = (key: string, maxLen = 2000) =>
    String(formData.get(key) ?? "").trim().slice(0, maxLen);

  const fullName = str("full_name", 150);
  const email = str("email", 200).toLowerCase();
  const phone = str("phone", 40);
  const jobId = str("job_id", 100) || null;
  const positionTitle = str("position_title", 200) || "General Application";
  const location = str("location", 150);
  const experience = str("experience", 100);
  const introduction = str("introduction", 4000);
  const additionalInfo = str("additional_information", 2000) || null;
  const idempotencyKey = str("idempotency_key", 120) || null;

  const rawLinkedin = str("linkedin_url", 400);
  const rawPortfolio = str("portfolio_url", 400);
  const rawGithub = str("github_url", 400);

  const linkedinUrl = rawLinkedin ? sanitizeHttpUrl(rawLinkedin) : null;
  const portfolioUrl = rawPortfolio ? sanitizeHttpUrl(rawPortfolio) : null;
  const githubUrl = rawGithub ? sanitizeHttpUrl(rawGithub) : null;

  if (!fullName || fullName.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!phone || phone.length < 7) {
    return NextResponse.json({ error: "Please enter a valid phone number with country code." }, { status: 400 });
  }
  if (!location) {
    return NextResponse.json({ error: "Please enter your current location." }, { status: 400 });
  }
  if (!experience) {
    return NextResponse.json({ error: "Please specify your experience level or fresher status." }, { status: 400 });
  }
  if (!introduction || introduction.length < 20) {
    return NextResponse.json(
      { error: "Please include a short introduction or cover letter (at least 20 characters)." },
      { status: 400 }
    );
  }
  if (rawLinkedin && !linkedinUrl) {
    return NextResponse.json({ error: "Please enter a valid LinkedIn URL (starting with https://)." }, { status: 400 });
  }
  if (rawPortfolio && !portfolioUrl) {
    return NextResponse.json({ error: "Please enter a valid portfolio/website URL (starting with https://)." }, { status: 400 });
  }
  if (rawGithub && !githubUrl) {
    return NextResponse.json({ error: "Please enter a valid GitHub URL (starting with https://)." }, { status: 400 });
  }

  const resumeEntry = formData.get("resume");
  if (!resumeEntry || typeof resumeEntry === "string") {
    return NextResponse.json({ error: "Please upload your resume (PDF, DOC, or DOCX)." }, { status: 400 });
  }
  const resumeValidation = validateResumeFile(resumeEntry);
  if (!resumeValidation.ok) {
    return NextResponse.json({ error: resumeValidation.error }, { status: 400 });
  }

  // Duplicate / idempotency check
  if (idempotencyKey) {
    const { data: existing } = await supabase
      .from("recruitment_applications")
      .select("id")
      .eq("idempotency_key", idempotencyKey)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        {
          id: existing.id,
          duplicate: true,
          message:
            "Your application has been submitted successfully. Thank you for your interest in Arav Innovations. Our recruitment team will review your application.",
        },
        { status: 200 }
      );
    }
  }

  // If job_id is provided, confirm it exists and is published
  let resolvedJobId: string | null = null;
  let resolvedTitle = positionTitle;
  if (jobId) {
    const { data: jobRow } = await supabase
      .from("recruitment_jobs")
      .select("id, title, status")
      .eq("id", jobId)
      .maybeSingle();

    if (!jobRow || jobRow.status !== "published") {
      return NextResponse.json(
        { error: "The selected position is no longer accepting applications." },
        { status: 400 }
      );
    }
    resolvedJobId = jobRow.id;
    resolvedTitle = jobRow.title;
  }

  // Upload resume to PRIVATE storage bucket
  const storagePath = generateSafeResumePath(resumeValidation.ext);
  const buffer = Buffer.from(await resumeEntry.arrayBuffer());
  const mimeType = resumeEntry.type || "application/octet-stream";

  const { error: uploadError } = await supabase.storage
    .from(RESUME_BUCKET)
    .upload(storagePath, buffer, {
      contentType: mimeType,
      upsert: false,
    });

  if (uploadError) {
    console.error("[Recruitment Upload Error]:", uploadError.message);
    return NextResponse.json(
      { error: "Could not upload your resume securely. Please try again." },
      { status: 500 }
    );
  }

  // Persist application record
  const { data: created, error: insertError } = await supabase
    .from("recruitment_applications")
    .insert({
      job_id: resolvedJobId,
      position_title: resolvedTitle,
      full_name: fullName,
      email,
      phone,
      location,
      experience,
      introduction,
      linkedin_url: linkedinUrl,
      portfolio_url: portfolioUrl,
      github_url: githubUrl,
      additional_information: additionalInfo,
      resume_storage_path: storagePath,
      resume_original_name: resumeEntry.name.slice(0, 200),
      resume_mime_type: mimeType,
      resume_size_bytes: resumeEntry.size,
      application_status: "New Application",
      idempotency_key: idempotencyKey,
    })
    .select("id")
    .single();

  if (insertError || !created) {
    // Best-effort cleanup of orphaned uploaded file
    await supabase.storage.from(RESUME_BUCKET).remove([storagePath]).catch(() => {});
    console.error("[Recruitment Insert Error]:", insertError?.message);
    return NextResponse.json(
      { error: "We could not save your application right now. Please try again." },
      { status: 500 }
    );
  }

  // Initial status history audit entry
  await supabase.from("recruitment_status_history").insert({
    application_id: created.id,
    previous_status: null,
    new_status: "New Application",
    changed_by: "Candidate Submission",
    notes: "Application submitted via public Careers portal.",
  });

  // Safe async-style notification (never fails the submission response)
  const emailResult = await sendRecruitmentNotifications({
    applicationId: created.id,
    fullName,
    email,
    positionTitle: resolvedTitle,
    experience,
    location,
  });

  return NextResponse.json(
    {
      id: created.id,
      message:
        "Your application has been submitted successfully. Thank you for your interest in Arav Innovations. Our recruitment team will review your application.",
      emailConfigured: emailResult.configured,
    },
    { status: 201 }
  );
}
