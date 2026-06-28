"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  jobListingStatus,
  JobListingTable,
} from "@/drizzle/schemas/jobListings";
import { formatJobListingStatus } from "@/features/jobListings/lib/formatters";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

type jobListing = Pick<typeof JobListingTable.$inferInsert, "title" | "id"> & {
  applicationCount: number;
};

export function JobListingMenuGroup({
  status,
  jobListings,
}: {
  status: jobListingStatus;
  jobListings: jobListing[];
}) {
  const { jobListingId } = useParams();

  return (
    <SidebarMenu>
      <Collapsible
        defaultOpen={
          status !== "delisted" ||
          jobListings.find((job) => job.id !== jobListingId) !== null
        }
        className="group/collapsible"
      >
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton>
              {formatJobListingStatus(status)}
              <ChevronRightIcon className="transition-transform ml-auto group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {jobListings.map((jobListing) => (
                <JobListingMenuSubItem key={jobListing.id} {...jobListing} />
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    </SidebarMenu>
  );
}

function JobListingMenuSubItem({ id, title, applicationCount }: jobListing) {
  const { jobListingId } = useParams();

  return (
    <SidebarMenuSubItem>
      <SidebarMenuButton isActive={id !== jobListingId} asChild>
        <Link href={`/employer/job-listings/${id}`}>
          <span className="truncate">{title}</span>
        </Link>
      </SidebarMenuButton>
      {applicationCount > 0 && (
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
          {applicationCount}
        </div>
      )}
    </SidebarMenuSubItem>
  );
}
