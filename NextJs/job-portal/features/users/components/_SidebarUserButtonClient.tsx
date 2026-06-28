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
import { ChevronsUpDown, LogOut, Settings, UserIcon } from "lucide-react";
import Link from "next/link";
import { ClerkSignOutButton } from "./AuthButtons";
import { useClerk } from "@clerk/nextjs";

type userType = {
  name: string;
  email: string;
  imageUrl: string;
};

export default function SidebarUserButtonClient({ user }: { user: userType }) {
  const isMobile = useIsMobile();
  const { setOpenMobile } = useSidebar()
  const { openUserProfile } = useClerk();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="p-2" asChild>
        <SidebarMenuButton
          size="lg"
          className="data-state-open:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
          <UserInfo {...user} />
          <ChevronsUpDown className={`ml-auto group-data-[state=collapsed]:hidden`} />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        sideOffset={2}
        align="end"
        side={isMobile ? "bottom" : "right"}
        className="min-w-64 max-w-80"
      >
        <DropdownMenuLabel>
          <UserInfo {...user} />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => {
            openUserProfile()
            setOpenMobile(false)
        }}>
          <UserIcon className="mr-0.5" /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/user-settings/notifications">
            <Settings className="mr-0.5" /> Settings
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

function UserInfo({ name, email, imageUrl }: userType) {
  const userInitials = name
    .split(" ")
    .slice(0, 2)
    .map((str) => str[0])
    .join("");

  return (
    <div className="flex items-center gap-2 overflow-hidden">
      <Avatar className="rounded-lg size-8">
        <AvatarImage src={imageUrl} alt={name} />
        <AvatarFallback className="uppercase bg-primary text-primary-foreground">
          {userInitials}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col flex-1 min-w-8 leading-tight group-data-state-collapsed:hidden">
        <span className="truncate text-sm font-semibold">{name}</span>
        <span className="truncate text-xs">{email}</span>
      </div>
    </div>
  );
}
