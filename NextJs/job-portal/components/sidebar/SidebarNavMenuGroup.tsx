"use client"

import { ReactNode } from "react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { SignedIn, SignedOut } from "@/services/clerk/components/SignInStatus";
import Link from "next/link";
import { LogInIcon } from "lucide-react";
import { usePathname } from "next/navigation";

type item = {
  href: string;
  icon: ReactNode;
  label: string;
  authstatus?: "signedIn" | "signedOut";
};

function MenuItem({
  href,
  icon,
  label,
}: {
  href: string;
  icon: ReactNode;
  label: string;
}) {
  const pathname = usePathname();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={pathname === href}>
        <Link href={href}>
          {icon}
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export default function SidebarNavMenuGroup({
  items,
  className,
}: {
  items: item[];
  className: string;
}) {
  return (
    <SidebarGroup className={className}>
      <SidebarMenu>
        {items.map((item) => {
          if (item.authstatus === "signedOut") {
            return (
              <SignedOut key={item.href}>
                <MenuItem
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                />
              </SignedOut>
            );
          }

          return (
            <SignedIn key={item.href}>
              <MenuItem href={item.href} icon={item.icon} label={item.label} />
            </SignedIn>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
