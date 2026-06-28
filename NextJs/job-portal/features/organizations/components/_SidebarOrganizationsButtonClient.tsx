"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenuButton, useSidebar } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { SignedIn } from "@/services/clerk/components/SignInStatus";
import { ArrowLeftRightIcon, Building2Icon, ChevronsUpDown, CreditCardIcon, LogOut, UserRoundCogIcon } from "lucide-react";
import Link from "next/link";
import { ClerkSignOutButton } from "@/features/users/components/AuthButtons";
import { useClerk } from "@clerk/nextjs";

type userType = {
  name: string;
  email: string;
  imageUrl: string;
};

type organizationType = {
  name: string;
  imageUrl: string | null;
};

export default function SidebarOrganizationsButtonClient({
  user,
  organization,
}: {
  user: userType;
  organization: organizationType;
}) {
  const isMobile = useIsMobile();
  const { setOpenMobile } = useSidebar();
  const { openOrganizationProfile } = useClerk();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="p-2" asChild>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
          <OrganisationInfo user={user} organization={organization} />
          <ChevronsUpDown
            className={`ml-auto group-data-[state=collapsed]:hidden`}
          />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        sideOffset={2}
        align="end"
        side={isMobile ? "bottom" : "right"}
        className="min-w-64 max-w-80"
      >
        <DropdownMenuLabel>
          <OrganisationInfo user={user} organization={organization} />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            openOrganizationProfile();
            setOpenMobile(false);
          }}
        >
          <Building2Icon className="mr-0.5" /> Manage Organization
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/employer/user-settings">
            <UserRoundCogIcon className="mr-0.5" /> User Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/employer/pricing">
            <CreditCardIcon className="mr-0.5" /> Change Plan
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/organizations/select">
            <ArrowLeftRightIcon className="mr-0.5" /> Switch Organizations
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <SignedIn>
          <DropdownMenuItem asChild>
            <ClerkSignOutButton>
              <span className="flex items-center gap-2">
                <LogOut className="h-4 w-4" /> Log Out
              </span>
            </ClerkSignOutButton>
          </DropdownMenuItem>
        </SignedIn>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function OrganisationInfo({
  user,
  organization,
}: {
  user: userType;
  organization: organizationType;
}) {
  const organizationInitials = organization.name
    .split(" ")
    .slice(0, 2)
    .map((str) => str[0])
    .join("");

  return (
    <div className="flex items-center gap-2 overflow-hidden">
      <Avatar className="rounded-lg size-8">
        <AvatarImage src={organization.imageUrl ? organization.imageUrl : undefined} alt={organization.name} />
        <AvatarFallback className="uppercase bg-primary text-primary-foreground">
          {organizationInitials}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col flex-1 min-w-8 leading-tight group-data-state-collapsed:hidden">
        <span className="truncate text-sm font-semibold">{organization.name}</span>
        <span className="truncate text-xs">{user.email}</span>
      </div>
    </div>
  );
}
