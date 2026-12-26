import { cookies } from "next/headers";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseConfigured, isSupabaseServiceConfigured } from "@/lib/supabase/config";

export type AdminRole =
  | "superadmin"
  | "admin"
  | "hr_admin"
  | "content_manager"
  | "marketing_manager"
  | "operations_manager"
  | "editor"
  | "employee";

export type AdminPermission =
  | "overview.view"
  | "cms.read"
  | "cms.write"
  | "cms.publish"
  | "design.manage"
  | "media.manage"
  | "inbox.read"
  | "inbox.manage"
  | "recruitment.read"
  | "recruitment.manage"
  | "employees.read"
  | "employees.manage"
  | "chatbot.manage"
  | "seo.manage"
  | "system.manage";

const ROLE_DEFAULT_PERMISSIONS: Record<AdminRole, AdminPermission[]> = {
  superadmin: [
    "overview.view",
    "cms.read",
    "cms.write",
    "cms.publish",
    "design.manage",
    "media.manage",
    "inbox.read",
    "inbox.manage",
    "recruitment.read",
    "recruitment.manage",
    "employees.read",
    "employees.manage",
    "chatbot.manage",
    "seo.manage",
    "system.manage",
  ],
  admin: [
    "overview.view",
    "cms.read",
    "cms.write",
    "cms.publish",
    "design.manage",
    "media.manage",
    "inbox.read",
    "inbox.manage",
    "recruitment.read",
    "recruitment.manage",
    "employees.read",
    "employees.manage",
    "chatbot.manage",
    "seo.manage",
    "system.manage",
  ],
  hr_admin: ["overview.view", "inbox.read", "recruitment.read", "recruitment.manage", "employees.read"],
  content_manager: ["overview.view", "cms.read", "cms.write", "cms.publish", "design.manage", "media.manage"],
  marketing_manager: ["overview.view", "cms.read", "cms.write", "media.manage", "seo.manage", "chatbot.manage"],
  operations_manager: ["overview.view", "inbox.read", "inbox.manage", "chatbot.manage"],
  editor: ["overview.view", "cms.read", "cms.write", "media.manage"],
  employee: [],
};

export interface AdminSession {
  isAuthenticated: boolean;
  mode: "supabase" | "local_recovery" | "unauthenticated";
  user: {
    id: string;
    email: string;
    role: AdminRole;
    permissions: AdminPermission[];
    fullName?: string;
    department?: string;
  } | null;
}

const RECOVERY_COOKIE_NAME = "arav_admin_recovery_token";
const RECOVERY_TOKEN_SECRET =
  process.env.ADMIN_RECOVERY_SECRET || "arav_local_dev_secret_token_2026";

export function hasAdminPermission(
  session: AdminSession,
  permission: AdminPermission
): boolean {
  if (!session.isAuthenticated || !session.user) return false;
  if (session.user.role === "superadmin" || session.user.role === "admin") {
    return true;
  }
  return session.user.permissions.includes(permission);
}

/**
 * Checks admin authentication on the server for route handlers and Server Components.
 */
export async function getAdminSession(): Promise<AdminSession> {
  const cookieStore = await cookies();

  // 1. Try Supabase Auth session if configured
  if (isSupabaseConfigured()) {
    try {
      const supabase = await getSupabaseServerClient();
      if (supabase) {
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();
        if (!error && user && user.email) {
          let role: AdminRole = "admin";
          let permissions: AdminPermission[] = ROLE_DEFAULT_PERMISSIONS.admin;
          let fullName: string | undefined;
          let department: string | undefined;
          let isActive = true;

          if (isSupabaseServiceConfigured()) {
            const adminClient = getSupabaseAdmin();
            if (adminClient) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const { data: profile } = await (adminClient as any)
                .from("admin_profiles")
                .select("role, permissions, full_name, department, is_active")
                .eq("id", user.id)
                .maybeSingle();

              if (profile) {
                if (profile.is_active === false) {
                  isActive = false;
                }
                if (profile.role && profile.role in ROLE_DEFAULT_PERMISSIONS) {
                  role = profile.role as AdminRole;
                }
                const customPerms = Array.isArray(profile.permissions)
                  ? (profile.permissions as AdminPermission[])
                  : [];
                permissions = Array.from(
                  new Set([...(ROLE_DEFAULT_PERMISSIONS[role] || []), ...customPerms])
                );
                fullName = profile.full_name || undefined;
                department = profile.department || undefined;
              }
            }
          }

          if (!isActive || role === "employee") {
            return {
              isAuthenticated: false,
              mode: "unauthenticated",
              user: null,
            };
          }

          return {
            isAuthenticated: true,
            mode: "supabase",
            user: {
              id: user.id,
              email: user.email,
              role,
              permissions,
              fullName,
              department,
            },
          };
        }
      }
    } catch (err) {
      console.error("[Supabase Admin Auth Verification Exception]:", err);
    }
  }

  // 2. Recovery / Local Fallback session check (during onboarding before Supabase is connected)
  const recoveryCookie = cookieStore.get(RECOVERY_COOKIE_NAME)?.value;
  if (recoveryCookie && recoveryCookie === RECOVERY_TOKEN_SECRET) {
    return {
      isAuthenticated: true,
      mode: "local_recovery",
      user: {
        id: "local-recovery-admin",
        email: "admin@aravinnovations.com",
        role: "superadmin",
        permissions: ROLE_DEFAULT_PERMISSIONS.superadmin,
        fullName: "Arav Super Admin",
        department: "Executive",
      },
    };
  }

  return {
    isAuthenticated: false,
    mode: "unauthenticated",
    user: null,
  };
}

export {
  RECOVERY_COOKIE_NAME,
  RECOVERY_TOKEN_SECRET,
  ROLE_DEFAULT_PERMISSIONS,
};
