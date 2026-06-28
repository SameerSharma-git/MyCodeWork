import AppSidebar from "@/components/sidebar/AppSidebar";
import SidebarNavMenuGroup from "@/components/sidebar/SidebarNavMenuGroup";
import {
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { SidebarUserButton } from "@/features/users/components/SidebarUserButton";
import { BrainCircuitIcon, ClipboardListIcon, LayoutDashboardIcon, LogInIcon } from "lucide-react";
import { ReactNode } from "react";

const jobSeekerNavItems = [
    {href: "/", icon: <ClipboardListIcon />, label: "Job Board"},
    {href: "/ai-search", icon: <BrainCircuitIcon />, label: "Ai Search"},
    {href: "/employer", icon: <LayoutDashboardIcon />, label: "Employer Dashboard", authstatus: "signedIn" as const},
    {href: "/sign-in", icon: <LogInIcon />, label: "Sign In", authstatus: "signedOut" as const},
]

const footerButton = () => (
  <SidebarMenuButton asChild>
    <SidebarUserButton />
  </SidebarMenuButton>
);

export default function JobSeekerLayout({ children }: { children: ReactNode }) {
  return (
    <AppSidebar
      content={<SidebarNavMenuGroup className="mt-auto" items={jobSeekerNavItems} />}
      footerButton={footerButton()}
      children={children}
    />
  );
}
