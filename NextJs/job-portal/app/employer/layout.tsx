import AppSidebar from "@/components/sidebar/AppSidebar";
import SidebarNavMenuGroup from "@/components/sidebar/SidebarNavMenuGroup";
import {
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { SidebarOrganizationsButton } from "@/features/organizations/components/SidebarOrganizationsButton";
import { getCurrenOrganization } from "@/services/clerk/lib/getAuth";
import { ClipboardListIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ReactNode, Suspense } from "react";
import "@mdxeditor/editor/style.css";
import { AsyncIf } from "@/components/AsyncIf";
import { hasOrgUserPermission } from "@/services/clerk/lib/orgUserPermissions";
import { cacheTag } from "next/cache";
import {
  JobListingApplicationTable,
  jobListingStatus,
  JobListingTable,
} from "@/drizzle/schema";
import { count, desc, eq } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { getJobListingsOrganizationTag } from "@/features/jobListings/db/cache/jobListingsCacheHelpers";
import { getJobListingApplicationJobListingTag } from "@/features/jobListingsApplications/db/cache/jobListingApplicationsCacheHelpers";
import { sortJobListingsByStatus } from "@/features/jobListings/lib/utils";
import { JobListingMenuGroup } from "./_JobListingMenuGroup";

const employerNavItems = [
  { href: "/", icon: <ClipboardListIcon />, label: "Job Board" },
];

const footerButton = () => (
  <SidebarMenuButton asChild>
    <SidebarOrganizationsButton />
  </SidebarMenuButton>
);

export default function EmployerLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <LayoutSuspense>{children}</LayoutSuspense>
    </Suspense>
  );
}

async function LayoutSuspense({ children }: { children: ReactNode }) {
  const { orgId } = await getCurrenOrganization({ allData: false });

  if (!orgId) return redirect("/organizations/select");

  return (
    <AppSidebar
      content={
        <>
          <SidebarGroup>
            <SidebarGroupLabel>Job Listings</SidebarGroupLabel>
            <AsyncIf
              condition={hasOrgUserPermission.bind(
                null,
                "org:job_listing_applications:job_listing_create",
              )}
            >
              <SidebarGroupAction title="Add Job Listing" asChild>
                <Link href="/employer/job-listings/new">
                  <PlusIcon /> <span className="sr-only">Add Job Listing</span>
                </Link>
              </SidebarGroupAction>
            </AsyncIf>
            <SidebarSeparator />
            <SidebarGroupContent className="group-data-[state=collapsed]:hidden">
              <JobListingMenu orgId={orgId} />
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarNavMenuGroup className="mt-auto" items={employerNavItems} />
        </>
      }
      footerButton={footerButton()}
      children={children}
    />
  );
}

async function JobListingMenu({ orgId }: { orgId: string }) {
  const jobListings = await getJobListings(orgId);

  if (
    jobListings.length === 0 &&
    (await hasOrgUserPermission(
      "org:job_listing_applications:job_listing_create",
    ))
  ) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/employer/job-listings/new">
              <PlusIcon /> Create your first job listing
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return Object.entries(Object.groupBy(jobListings, (j) => j.status))
    .sort(([a], [b]) => {
      return sortJobListingsByStatus(
        a as jobListingStatus,
        b as jobListingStatus,
      );
    })
    .map(([status, jobListings]) => (
      <JobListingMenuGroup
        key={status}
        status={status as jobListingStatus}
        jobListings={jobListings}
      />
    ));
}

async function getJobListings(orgId: string) {
  "use cache";
  cacheTag(getJobListingsOrganizationTag(orgId));

  const data = await db
    .select({
      id: JobListingTable.id,
      title: JobListingTable.title,
      status: JobListingTable.status,
      applicationCount: count(JobListingApplicationTable.userId),
    })
    .from(JobListingTable)
    .leftJoin(
      JobListingApplicationTable,
      eq(JobListingApplicationTable.jobListingId, JobListingTable.id),
    )
    .where(eq(JobListingTable.organizationId, orgId))
    .groupBy(JobListingApplicationTable.jobListingId, JobListingTable.id)
    .orderBy(desc(JobListingTable.createdAt));

  data.forEach((jobListing) => {
    cacheTag(getJobListingApplicationJobListingTag(jobListing.id));
  });

  return data;
}
