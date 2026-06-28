import { Suspense } from "react";
import SidebarOrganizationsButtonClient from "./_SidebarOrganizationsButtonClient";
import { getCurrenOrganization, getCurrentUser } from "@/services/clerk/lib/getAuth";
import { SignOutButton } from "@clerk/nextjs";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { LogOutIcon } from "lucide-react";

export function SidebarOrganizationsButton() {
  return (
    <Suspense>
      <SidebarOrganizationsSuspense />
    </Suspense>
  );
}

async function SidebarOrganizationsSuspense() {
  const [{ user }, { organization }] = await Promise.all([
    getCurrentUser({allData: true}),
    getCurrenOrganization({allData: true}),
  ]);

  if (!user || !organization) {
    return (
      <SignOutButton>
        <SidebarMenuButton>
          <LogOutIcon />
          <span>Log In</span>
        </SidebarMenuButton>
      </SignOutButton>
    );
  }

  return <SidebarOrganizationsButtonClient user={user} organization={organization} />;
}
