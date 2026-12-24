import * as React from "react";
import { redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getAdminSession } from "@/lib/admin-auth";
import { RecruitmentAdminPanel } from "@/components/admin/RecruitmentAdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminRecruitmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await getAdminSession();
  if (!session.isAuthenticated || !session.user) {
    redirect(`/${locale}/admin/login`);
  }

  return <RecruitmentAdminPanel locale={locale} adminEmail={session.user.email} />;
}
