"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Globe,
  Briefcase,
  Building2,
  FileText,
  Workflow,
  Quote,
  MessageSquare,
  PhoneCall,
  Share2,
  Search,
  ShieldCheck,
  LogOut,
  SlidersHorizontal,
  ChevronRight,
  Menu,
  X,
  Languages,
  Zap,
  Activity,
  Sparkles,
  Bot,
  Inbox,
  Users,
  History,
  Palette,
  ChevronDown,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  newInboxCount?: number;
}

export function AdminSidebar({
  activeTab,
  setActiveTab,
  onLogout,
  newInboxCount = 0,
}: AdminSidebarProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);
  const [collapsedGroups, setCollapsedGroups] = React.useState<Record<string, boolean>>({});

  const toggleGroup = (label: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const navGroups = [
    {
      groupLabel: "OVERVIEW & INBOX",
      items: [
        { id: "dashboard", label: "Control Center Overview", icon: LayoutDashboard },
        { id: "inbox", label: "Operations Inbox", icon: Inbox, badgeCount: newInboxCount },
      ],
    },
    {
      groupLabel: "WEBSITE MANAGEMENT",
      items: [
        { id: "hero", label: "Homepage & Hero", icon: Globe },
        { id: "services", label: "Core Services", icon: Briefcase },
        { id: "products", label: "Products (AstroBeams)", icon: Sparkles },
        { id: "industries", label: "Industry Solutions", icon: Building2 },
        { id: "casestudies", label: "Case Studies", icon: FileText },
        { id: "methodology", label: "5-Step Methodology", icon: Workflow },
        { id: "testimonials", label: "Client Testimonials", icon: Quote },
        { id: "footer", label: "Footer & Regional", icon: Share2 },
        { id: "navbar", label: "Navbar / Translucency", icon: SlidersHorizontal },
      ],
    },
    {
      groupLabel: "DESIGN STUDIO",
      items: [
        { id: "design-studio", label: "Design Studio & Tokens", icon: Palette },
        { id: "design", label: "Brand Colours & Palette", icon: Zap },
        { id: "motion", label: "Animation Controls", icon: Sparkles },
      ],
    },
    {
      groupLabel: "CONTENT & MEDIA",
      items: [
        { id: "content-versioning", label: "Content & Version History", icon: History },
        { id: "media-library", label: "Supabase Media & Video", icon: Sparkles },
        { id: "media", label: "Focal Point Editor", icon: Sparkles },
      ],
    },
    {
      groupLabel: "COMMUNICATION & CHATBOT",
      items: [
        { id: "chatbot", label: "Chatbot & Knowledge Base", icon: MessageSquare },
        { id: "chatbot_inquiries", label: "Chatbot Inquiries", icon: Bot },
        { id: "contact", label: "Contacts & Leads", icon: PhoneCall },
      ],
    },
    {
      groupLabel: "RECRUITMENT & TEAM",
      items: [
        { id: "recruitment", label: "Recruitment & Offers", icon: Briefcase },
        { id: "employees", label: "Employees & RBAC", icon: Users },
      ],
    },
    {
      groupLabel: "MARKETING, SEO & LEGAL",
      items: [
        { id: "seo", label: "SEO Management", icon: Search },
        { id: "socials", label: "Social Media & URLs", icon: Share2 },
        { id: "languages", label: "Languages & RTL", icon: Languages },
        { id: "verification", label: "Verification & Claims", icon: ShieldCheck },
        { id: "legal", label: "Legal & DPDP Policies", icon: ShieldCheck },
      ],
    },
    {
      groupLabel: "SYSTEM & HEALTH",
      items: [
        { id: "system-health", label: "API, DB & Audit Logs", icon: Activity },
        { id: "system", label: "Website Status & Maintenance", icon: SlidersHorizontal },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FFFDF9] dark:bg-[#161310] border-r border-[#EFE2D6] dark:border-[#1f1f1f] p-4 sm:p-6 w-64 lg:w-72 shrink-0">
      {/* Brand Header */}
      <div className="flex items-center justify-between pb-6 border-b border-[#EFE2D6] dark:border-[#1f1f1f] mb-6">
        <BrandLogo />
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          className="lg:hidden p-1.5 text-[#7A6A5F] hover:text-[#3A2E27] dark:hover:text-[#FAF5EE]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Group Items */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {navGroups.map((group) => {
          const isCollapsed = !!collapsedGroups[group.groupLabel];
          return (
            <div key={group.groupLabel} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleGroup(group.groupLabel)}
                className="w-full flex items-center justify-between text-[10px] font-bold font-mono uppercase tracking-wider text-[#7A6A5F] dark:text-[#B8ACA0] px-3 py-1 hover:text-[#f15e1c] transition-colors"
              >
                <span>{group.groupLabel}</span>
                <ChevronDown className={cn("w-3 h-3 transition-transform", isCollapsed && "-rotate-90")} />
              </button>
              {!isCollapsed && (
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const badgeCount = "badgeCount" in item ? (item.badgeCount ?? 0) : 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileDrawerOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer",
                          isActive
                            ? "bg-[#f15e1c] text-white shadow-md shadow-[#f15e1c]/25"
                            : "text-[#3A2E27] dark:text-[#FAF5EE] hover:bg-[#FBF3EA] dark:hover:bg-[#1A1613]"
                        )}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {badgeCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold leading-none">
                              NEW {badgeCount}
                            </span>
                          )}
                          {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Logout Action */}
      <div className="pt-4 border-t border-[#EFE2D6] dark:border-[#1f1f1f] mt-4">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out Admin</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Bar & Drawer Overlay */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#FFFDF9] dark:bg-[#161310] border-b border-[#EFE2D6] dark:border-[#1f1f1f] px-4 py-3 flex items-center justify-between">
        <BrandLogo />
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
          className="p-2 rounded-xl bg-[#FBF3EA] dark:bg-[#1A1613] border border-[#EFE2D6] dark:border-[#1f1f1f] text-[#3A2E27] dark:text-[#FAF5EE]"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#3A2E27]/55 backdrop-blur-xs flex">
          {sidebarContent}
          <div
            className="flex-1"
            onClick={() => setMobileDrawerOpen(false)}
          />
        </div>
      )}
    </>
  );
}
