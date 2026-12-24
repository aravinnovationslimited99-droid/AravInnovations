import nodemailer from "nodemailer";

interface RecruitmentNotificationPayload {
  applicationId: string;
  fullName: string;
  email: string;
  positionTitle: string;
  experience: string;
  location: string;
}

function createTransporter() {
  const host = process.env.EMAIL_HOST || "smtp.gmail.com";
  const port = parseInt(process.env.EMAIL_PORT || "587", 10);
  const secure = process.env.EMAIL_SECURE === "true";
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Safely sends candidate confirmation and recruitment team notification emails
 * when SMTP credentials are configured. Never throws and never leaks PII to logs.
 */
export async function sendRecruitmentNotifications(
  payload: RecruitmentNotificationPayload
): Promise<{ candidateSent: boolean; recruiterSent: boolean; configured: boolean }> {
  const transporter = createTransporter();
  if (!transporter) {
    console.warn("[Recruitment Email]: SMTP not configured (EMAIL_USER / EMAIL_PASSWORD missing). Skipping email delivery.");
    return { candidateSent: false, recruiterSent: false, configured: false };
  }

  const fromEmail = process.env.EMAIL_FROM || "noreply@aravinnovations.com";
  const recruitmentEmail = process.env.RECRUITMENT_EMAIL || process.env.ADMIN_EMAIL || "careers@aravinnovations.com";

  let candidateSent = false;
  let recruiterSent = false;

  const safeName = escapeHtml(payload.fullName);
  const safePosition = escapeHtml(payload.positionTitle);
  const safeLocation = escapeHtml(payload.location);
  const safeExperience = escapeHtml(payload.experience);
  const safeId = escapeHtml(payload.applicationId);

  try {
    await transporter.sendMail({
      from: `Arav Innovations Careers <${fromEmail}>`,
      to: payload.email,
      subject: `Application Received — ${payload.positionTitle} | Arav Innovations`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; background: #fefaf5; color: #16221d;">
          <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border: 1px solid #f7d7b0; border-radius: 16px; padding: 28px;">
            <h2 style="color: #f15e1c; margin-top: 0;">Application Submitted Successfully</h2>
            <p>Dear ${safeName},</p>
            <p>Thank you for your interest in joining Arav Innovations. We have received your application for <strong>${safePosition}</strong>.</p>
            <p>Our recruitment team will review your profile and reach out if your experience matches our current requirements.</p>
            <p style="font-size: 12px; color: #555; margin-top: 20px;">Reference ID: ${safeId}</p>
            <p style="font-size: 13px; color: #555; margin-top: 24px;">Best regards,<br/><strong>Arav Innovations Recruitment Team</strong></p>
          </div>
        </div>
      `,
    });
    candidateSent = true;
  } catch {
    console.error("[Recruitment Email]: Failed to send candidate confirmation.");
  }

  try {
    await transporter.sendMail({
      from: `Arav Innovations Recruitment <${fromEmail}>`,
      to: recruitmentEmail,
      subject: `[New Application] ${payload.positionTitle} — Reference ${payload.applicationId.slice(0, 8)}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; background: #fefaf5; color: #16221d;">
          <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border: 1px solid #f7d7b0; border-radius: 16px; padding: 28px;">
            <h2 style="color: #f15e1c; margin-top: 0;">New Job Application Received</h2>
            <p><strong>Position:</strong> ${safePosition}</p>
            <p><strong>Candidate:</strong> ${safeName}</p>
            <p><strong>Location:</strong> ${safeLocation}</p>
            <p><strong>Experience:</strong> ${safeExperience}</p>
            <p><strong>Reference ID:</strong> ${safeId}</p>
            <p style="font-size: 12px; color: #555; margin-top: 16px;">Please sign in to the Admin Recruitment Dashboard to review the application and securely access the resume.</p>
          </div>
        </div>
      `,
    });
    recruiterSent = true;
  } catch {
    console.error("[Recruitment Email]: Failed to send recruiter notification.");
  }

  return { candidateSent, recruiterSent, configured: true };
}
