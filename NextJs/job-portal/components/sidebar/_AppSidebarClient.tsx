"use client"

import { SidebarTrigger } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { ReactNode } from "react";

export function AppSidebarClient({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="w-full flex flex-col">
        <div className="flex items-center p-2 border-b">
          <SidebarTrigger />
          <span className="text-xl text-nowrap">Sam Jobs</span>
        </div>
        <div className="flex flex-1">
            {children}
        </div>
      </div>
    );
  }

  return children;
}
