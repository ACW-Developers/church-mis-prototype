import {
  Activity,
  BarChart3,
  CalendarDays,
  CircleDollarSign,
  Church,
  ContactRound,
  GitBranch,
  HandHeart,
  LayoutDashboard,
  Mail,
  Settings2,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import type { RecordModule } from "@/lib/church-data";

export type ChurchField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  required?: boolean;
  options?: readonly string[];
};

export type ChurchModule = {
  key: RecordModule;
  title: string;
  singular: string;
  description: string;
  addLabel: string;
  icon: LucideIcon;
  fields: readonly ChurchField[];
  columns: readonly { key: string; label: string }[];
};

export type AppPath =
  | "/dashboard"
  | "/members"
  | "/attendance"
  | "/ministries"
  | "/events"
  | "/branches"
  | "/finance"
  | "/reports"
  | "/communication"
  | "/settings";

export const navigationSections: readonly {
  title: string;
  items: readonly { title: string; href: AppPath; icon: LucideIcon }[];
}[] = [
  {
    title: "Workspace",
    items: [{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    title: "People & ministry",
    items: [
      { title: "Members", href: "/members", icon: UsersRound },
      { title: "Attendance", href: "/attendance", icon: Activity },
      { title: "Ministries", href: "/ministries", icon: HandHeart },
      { title: "Events", href: "/events", icon: CalendarDays },
      { title: "Branches", href: "/branches", icon: GitBranch },
    ],
  },
  {
    title: "Stewardship",
    items: [
      { title: "Finance", href: "/finance", icon: CircleDollarSign },
      { title: "Reports", href: "/reports", icon: BarChart3 },
      { title: "Communication", href: "/communication", icon: Mail },
    ],
  },
  {
    title: "Administration",
    items: [{ title: "Settings", href: "/settings", icon: Settings2 }],
  },
];

export const churchModules: Record<RecordModule, ChurchModule> = {
  members: {
    key: "members",
    title: "Members",
    singular: "member",
    description: "Keep member and visitor details organized in one place.",
    addLabel: "Add member",
    icon: UsersRound,
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "email", label: "Email address", type: "email" },
      { name: "phone", label: "Phone number", type: "tel" },
      {
        name: "status",
        label: "Relationship",
        type: "select",
        options: ["Member", "Visitor", "Inactive"],
      },
      { name: "ministry", label: "Ministry", type: "text" },
    ],
    columns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Phone" },
      { key: "status", label: "Relationship" },
      { key: "ministry", label: "Ministry" },
    ],
  },
  attendance: {
    key: "attendance",
    title: "Attendance",
    singular: "attendance record",
    description: "Record service attendance and follow patterns over time.",
    addLabel: "Record attendance",
    icon: Activity,
    fields: [
      { name: "date", label: "Service date", type: "date", required: true },
      {
        name: "service",
        label: "Service",
        type: "select",
        required: true,
        options: ["Sunday service", "Midweek gathering", "Special service", "Other"],
      },
      { name: "count", label: "People present", type: "number", required: true },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
    columns: [
      { key: "date", label: "Date" },
      { key: "service", label: "Service" },
      { key: "count", label: "People present" },
      { key: "notes", label: "Notes" },
    ],
  },
  finance: {
    key: "finance",
    title: "Finance",
    singular: "transaction",
    description: "Record giving and expenses with clear category and date details.",
    addLabel: "Add transaction",
    icon: CircleDollarSign,
    fields: [
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: ["Tithe", "Offering", "Donation", "Expenditure"],
      },
      { name: "fund", label: "Fund or purpose", type: "text", required: true },
      { name: "amount", label: "Amount", type: "number", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      {
        name: "method",
        label: "Method",
        type: "select",
        options: ["Cash", "Bank transfer", "Card", "Other"],
      },
      { name: "note", label: "Note", type: "text" },
    ],
    columns: [
      { key: "date", label: "Date" },
      { key: "category", label: "Category" },
      { key: "fund", label: "Fund or purpose" },
      { key: "method", label: "Method" },
      { key: "amount", label: "Amount" },
    ],
  },
  ministries: {
    key: "ministries",
    title: "Ministries & departments",
    singular: "ministry",
    description: "Organize teams, leadership, and ministry groups.",
    addLabel: "Add ministry",
    icon: HandHeart,
    fields: [
      { name: "name", label: "Ministry name", type: "text", required: true },
      { name: "leader", label: "Leader", type: "text" },
      { name: "department", label: "Department", type: "text" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Planning", "Paused"],
      },
    ],
    columns: [
      { key: "name", label: "Ministry" },
      { key: "leader", label: "Leader" },
      { key: "department", label: "Department" },
      { key: "status", label: "Status" },
    ],
  },
  events: {
    key: "events",
    title: "Events & scheduling",
    singular: "event",
    description: "Keep gatherings, event details, and schedules together.",
    addLabel: "Create event",
    icon: CalendarDays,
    fields: [
      { name: "name", label: "Event name", type: "text", required: true },
      {
        name: "type",
        label: "Type",
        type: "select",
        options: ["Worship", "Community", "Youth", "Meeting", "Other"],
      },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "location", label: "Location", type: "text" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Planned", "Confirmed", "Completed", "Cancelled"],
      },
    ],
    columns: [
      { key: "name", label: "Event" },
      { key: "type", label: "Type" },
      { key: "date", label: "Date" },
      { key: "location", label: "Location" },
      { key: "status", label: "Status" },
    ],
  },
  branches: {
    key: "branches",
    title: "Branches",
    singular: "branch",
    description: "Keep locations and pastoral contacts connected.",
    addLabel: "Add branch",
    icon: GitBranch,
    fields: [
      { name: "name", label: "Branch name", type: "text", required: true },
      { name: "pastor", label: "Pastor or lead", type: "text" },
      { name: "location", label: "Location", type: "text" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Planning", "Paused"],
      },
    ],
    columns: [
      { key: "name", label: "Branch" },
      { key: "pastor", label: "Pastor or lead" },
      { key: "location", label: "Location" },
      { key: "status", label: "Status" },
    ],
  },
  communication: {
    key: "communication",
    title: "Communication",
    singular: "communication draft",
    description: "Plan church-wide updates and keep outreach drafts organized.",
    addLabel: "Create message",
    icon: Mail,
    fields: [
      { name: "subject", label: "Subject", type: "text", required: true },
      {
        name: "channel",
        label: "Channel",
        type: "select",
        options: ["Email", "SMS", "Announcement"],
      },
      { name: "audience", label: "Audience", type: "text" },
      { name: "date", label: "Planned date", type: "date" },
      { name: "status", label: "Status", type: "select", options: ["Draft", "Ready to send"] },
    ],
    columns: [
      { key: "subject", label: "Subject" },
      { key: "channel", label: "Channel" },
      { key: "audience", label: "Audience" },
      { key: "date", label: "Planned date" },
      { key: "status", label: "Status" },
    ],
  },
};

export const specialNavigationIcons = {
  dashboard: LayoutDashboard,
  reports: BarChart3,
  settings: Settings2,
  members: ContactRound,
  church: Church,
};
