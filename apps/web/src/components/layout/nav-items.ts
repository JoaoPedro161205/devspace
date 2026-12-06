import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Hash,
  HelpCircle,
  Home,
  MessageCircle,
  Newspaper,
  Bell,
  Settings,
  FolderGit2,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
};

export const primaryNavItems: NavItem[] = [
  { label: "Feed", href: "/feed", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Ask", href: "/ask", icon: HelpCircle },
  { label: "Articles", href: "/articles", icon: Newspaper },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Communities", href: "/communities", icon: Hash },
];

export const secondaryNavItems: NavItem[] = [
  { label: "Messages", href: "/messages", icon: MessageCircle, badge: 3 },
  { label: "Notifications", href: "/notifications", icon: Bell, badge: 5 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export const mobileNavItems: NavItem[] = [
  { label: "Feed", href: "/feed", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Ask", href: "/ask", icon: HelpCircle },
  { label: "Messages", href: "/messages", icon: MessageCircle, badge: 3 },
  { label: "Notifications", href: "/notifications", icon: Bell, badge: 5 },
];
