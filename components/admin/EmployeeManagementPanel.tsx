"use client";

import * as React from "react";
import {
  CheckCircle2,
  Mail,
  Plus,
  RefreshCw,
  Shield,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";

interface AdminProfileRow {
  id: string;
  email: string;
  full_name: string;
  role: string;
  department: string | null;
  is_active: boolean | null;
  permissions: string[] | null;
  last_active_at: string | null;
  created_at: string;
}

interface InvitationRow {
  id: string;
  email: string;
  full_name: string | null;
  department: string | null;
  role: string;
  status: string;
  invited_by: string | null;
  created_at: string;
}

const ROLES = [
  "Super Admin",
  "Admin",
  "HR Admin",
  "Content Manager",
  "Marketing Manager",
  "Operations Manager",
  "Editor",
  "Employee",
];

export function EmployeeManagementPanel() {
  const [profiles, setProfiles] = React.useState<AdminProfileRow[]>([]);
  const [invitations, setInvitations] = React.useState<InvitationRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [inviteName, setInviteName] = React.useState("");
  const [inviteDept, setInviteDept] = React.useState("Engineering");
  const [inviteRole, setInviteRole] = React.useState("Employee");
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);

  const loadDirectory = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/employees");
      if (res.ok) {
        const data = await res.json();
        setProfiles(data.profiles || []);
        setInvitations(data.invitations || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void Promise.resolve().then(() => loadDirectory());
  }, [loadDirectory]);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: inviteEmail.trim(),
          full_name: inviteName.trim(),
          department: inviteDept.trim(),
          role: inviteRole,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setInviteEmail("");
        setInviteName("");
        setMessage("Invitation created and logged.");
        await loadDirectory();
      } else {
        setMessage(data.error || "Could not create invitation");
      }
    } finally {
      setBusy(false);
    }
  };

  const updateProfile = async (
    id: string,
    updates: { role?: string; department?: string; is_active?: boolean }
  ) => {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/employees", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });
      if (res.ok) {
        await loadDirectory();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-[#F15E1C]" />
            Employee, Admin & RBAC Directory
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
            Manage team roles, departments, portal access, and invitations. Employee Portal remains cleanly separated.
          </p>
        </div>
        <button
          type="button"
          onClick={loadDirectory}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-[#F7D7B0] dark:border-neutral-800 text-xs font-bold self-start"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#F15E1C]" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Invite Form */}
      <form
        onSubmit={handleInvite}
        className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5 space-y-3"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-[#F15E1C] flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5" />
          Invite Team Member / Admin
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="email"
            required
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="name@aravinnovations.com"
            className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
          />
          <input
            type="text"
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            placeholder="Full Name"
            className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
          />
          <input
            type="text"
            value={inviteDept}
            onChange={(e) => setInviteDept(e.target.value)}
            placeholder="Department"
            className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs"
          />
          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs font-semibold"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <button
            type="submit"
            disabled={busy}
            className="px-4 py-2 rounded-xl bg-[#F15E1C] hover:bg-[#d84d0e] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Send Invite
          </button>
        </div>
        {message && (
          <p className="text-xs font-semibold text-[#2E936F] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            {message}
          </p>
        )}
      </form>

      {/* Directory Table */}
      <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-[#F7D7B0]/50 dark:border-neutral-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#16221D] dark:text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#2E936F]" />
            Active Profiles ({profiles.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FEFAF5] dark:bg-neutral-950 text-neutral-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="px-4 py-3">Member</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F7D7B0]/40 dark:divide-neutral-800">
              {profiles.map((p) => {
                const active = p.is_active !== false;
                return (
                  <tr key={p.id}>
                    <td className="px-4 py-3">
                      <p className="font-bold text-[#16221D] dark:text-white">{p.full_name || "—"}</p>
                      <p className="text-[11px] text-neutral-500">{p.email}</p>
                    </td>
                    <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">
                      {p.department || "General"}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        disabled={busy}
                        value={p.role}
                        onChange={(e) => updateProfile(p.id, { role: e.target.value })}
                        className="px-2.5 py-1.5 rounded-lg bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/70 dark:border-neutral-800 text-xs font-semibold"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          active
                            ? "bg-emerald-100 text-[#2E936F]"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {active ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => updateProfile(p.id, { is_active: !active })}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 ${
                          active
                            ? "bg-red-50 text-red-700 hover:bg-red-100"
                            : "bg-emerald-50 text-[#2E936F] hover:bg-emerald-100"
                        }`}
                      >
                        {active ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                        {active ? "Suspend" : "Activate"}
                      </button>
                    </td>
                  </tr>
                );
              })}
              {profiles.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-neutral-500">
                    No admin/employee profiles found in `admin_profiles`.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Invitations */}
      {invitations.length > 0 && (
        <div className="bg-white dark:bg-neutral-900 border border-[#F7D7B0]/70 dark:border-neutral-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[#16221D] dark:text-white mb-3">
            Invitations ({invitations.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {invitations.map((inv) => (
              <div
                key={inv.id}
                className="p-3 rounded-xl bg-[#FEFAF5] dark:bg-neutral-950 border border-[#F7D7B0]/60 dark:border-neutral-800 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-[#16221D] dark:text-white">{inv.email}</p>
                  <p className="text-[11px] text-neutral-500">
                    {inv.role} · {inv.department || "General"}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                  {inv.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
