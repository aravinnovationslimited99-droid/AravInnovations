import { NextRequest, NextResponse } from "next/server";
import { getPublishedJobBySlug } from "@/lib/recruitment";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return NextResponse.json({ error: "Invalid job slug." }, { status: 400 });
  }

  const job = await getPublishedJobBySlug(slug);
  if (!job) {
    return NextResponse.json({ error: "Job listing not found." }, { status: 404 });
  }

  return NextResponse.json(job, { status: 200 });
}
