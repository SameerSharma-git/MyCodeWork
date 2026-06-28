import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db } from "@/drizzle/db";
import { JobListingTable, OrganizationTable } from "@/drizzle/schema";
import { convertSearchParamsToString } from "@/lib/convertSearchParamsToString";
import { cn } from "@/lib/utils";
import { and, desc, eq, or, SQL } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { differenceInDays } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { JobListingBadges } from "@/features/jobListings/components/JobListingBadges";

export type searchParams = Promise<Record<string, string | string[]>>;

type Props = {
  searchParams: searchParams;
  params?: Promise<{ jobListingId: string }>;
};

export function JobListingItems(props: Props) {
  return (
    <Suspense>
      <SuspendedPage {...props} />
    </Suspense>
  );
}

async function SuspendedPage({ searchParams, params }: Props) {
  const jobListingId = params ? (await params).jobListingId : undefined;
  //  TODO: Zod Validate
  const search = await searchParams;

  const jobListings = await getJobListings(search, jobListingId);

  if (jobListings.length === 0) {
    return (
      <div className="text-muted-foreground p-4">No job listings found</div>
    );
  }

  return (
    <div className="space-y-4 flex flex-col gap-1">
      {jobListings.map((jobListing) => (
        <Link
          key={jobListing.id}
          href={`/employer/job-listings/${jobListing.id}?${convertSearchParamsToString(search)}`}
        >
          <JobListingListItem
            jobListing={jobListing}
            organization={jobListing.organization}
          />
        </Link>
      ))}
    </div>
  );
}

function JobListingListItem({
  jobListing,
  organization,
}: {
  jobListing: Pick<
    typeof JobListingTable.$inferSelect,
    | "title"
    | "stateAbbreviation"
    | "city"
    | "wage"
    | "wageInterval"
    | "experienceLevel"
    | "type"
    | "postedAt"
    | "locationRequirement"
    | "isFeatured"
  >;
  organization: Pick<
    typeof OrganizationTable.$inferSelect,
    "name" | "imageUrl"
  >;
}) {
  const organizationNameInitials = organization.name
    .split(" ")
    .splice(0, 4)
    .map((word) => word[0])
    .join("");

  return (
    <Card
      className={cn(
        "@container",
        jobListing.isFeatured && "border-featured bg-featured/20",
      )}
    >
      <CardHeader className="flex gap-4">
        <Avatar className="size-14">
          <AvatarImage src={organization.imageUrl ?? undefined} />
          <AvatarFallback>{organizationNameInitials}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1">
          <CardTitle className="text-xl">{jobListing.title}</CardTitle>
          <CardDescription className="text-sm">
            {organization.name}
          </CardDescription>
        </div>
        {jobListing.postedAt && (
          <div className="text-sm font-bold text-primary ml-auto">
            <Suspense fallback={jobListing.postedAt.toLocaleDateString()}>
              <DaysSincePosting postedAt={jobListing.postedAt} />
            </Suspense>
          </div>
        )}
      </CardHeader>
      <CardContent className="flex gap-2 mt-1.5">
        <JobListingBadges jobListing={jobListing} />
      </CardContent>
    </Card>
  );
}

async function DaysSincePosting({ postedAt }: { postedAt: Date }) {
  const daysSincePosting = differenceInDays(postedAt, Date.now());

  if (daysSincePosting === 0) return <Badge>New</Badge>;

  return new Intl.RelativeTimeFormat(undefined, {
    style: "narrow",
    numeric: "always",
  }).format(daysSincePosting, "days");
}

async function getJobListings(
  searchParams: any,
  jobListingId: string | undefined,
) {
  const whereConditions: (SQL | undefined)[] = [];

  return await db.query.JobListingTable.findMany({
    where: or(
      jobListingId
        ? and(
            eq(JobListingTable.status, "published"),
            eq(JobListingTable.id, jobListingId),
          )
        : undefined,
      and(eq(JobListingTable.status, "published"), ...whereConditions),
    ),
    with: {
      organization: {
        columns: {
          name: true,
          imageUrl: true,
        },
      },
    },
    orderBy: [desc(JobListingTable.isFeatured), desc(JobListingTable.postedAt)],
  });
}
