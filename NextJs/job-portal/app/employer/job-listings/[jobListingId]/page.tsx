import { ActionButton } from "@/components/ActionButton";
import { AsyncIf } from "@/components/AsyncIf";
import { MarkdownPartial } from "@/components/markdown/MarkdownPartial";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { jobListingStatus } from "@/drizzle/schema";
import {
  deleteJobListing,
  toggleJobListingFeatured,
  toggleJobListingStatus,
} from "@/features/jobListings/actions/actions";
import { JobListingBadges } from "@/features/jobListings/components/JobListingBadges";
import { getJobListing } from "@/features/jobListings/db/jobListings";
import { formatJobListingStatus } from "@/features/jobListings/lib/formatters";
import { getNextJoblistingStatus } from "@/features/jobListings/lib/utils";
import { getCurrenOrganization } from "@/services/clerk/lib/getAuth";
import { hasOrgUserPermission } from "@/services/clerk/lib/orgUserPermissions";
import {
  hasReachedMaxFeaturedJoblistings,
  hasReachedMaxPublishedJoblistings,
} from "@/services/clerk/lib/planFeatureHelpers";
import {
  EditIcon,
  EyeIcon,
  EyeOffIcon,
  StarIcon,
  StarOffIcon,
  Trash2Icon,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReactNode, Suspense } from "react";

type Props = {
  params: Promise<{ jobListingId: string }>;
};

export default function JobListingPage(props: Props) {
  return (
    <Suspense>
      <SuspendedPage {...props} />
    </Suspense>
  );
}

async function SuspendedPage({ params }: Props) {
  const { orgId } = await getCurrenOrganization({ allData: false });
  if (!orgId) return null;

  const { jobListingId } = await params;

  const jobListing = await getJobListing(jobListingId, orgId);
  if (!jobListing) return notFound();

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-4 @container">
      <div className="flex items-center justify-between gap-4 @max-4xl:flex-col @max-4xl:items-start">
        <div>
          <h1 className="text-2xl text-chart-5 dark:text-chart-3 font-bold tracking-tight">
            {jobListing.title}
          </h1>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge>{formatJobListingStatus(jobListing.status)}</Badge>
            <JobListingBadges jobListing={jobListing} />
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 empty:-mt-4">
          <AsyncIf
            condition={() =>
              hasOrgUserPermission(
                "org:job_listing_applications:job_listing_update",
              )
            }
          >
            <Button asChild variant="outline">
              <Link href={`/employer/job-listings/${jobListingId}/edit`}>
                <EditIcon className="size-4" /> Edit
              </Link>
            </Button>
          </AsyncIf>
          <StatusUpdateButton
            status={jobListing.status}
            joblistingId={jobListing.id}
          />
          {jobListing.status === "published" && (
            <ToggleIsFeaturedButton
              isFeatured={jobListing.isFeatured}
              joblistingId={jobListing.id}
            />
          )}
          <AsyncIf
            condition={() =>
              hasOrgUserPermission(
                "org:job_listing_applications:job_listing_delete",
              )
            }
          >
            <ActionButton
              variant="destructive"
              action={deleteJobListing.bind(null, jobListing.id)}
              requireAreYouSure
              areYouSureDescription="Are you sure you want to delete this job listing?"
            >
              <Trash2Icon className="size-4" /> Delete
            </ActionButton>
          </AsyncIf>
        </div>
      </div>

      <MarkdownPartial
        dialogTitle={jobListing.title}
        mainMarkdown={
          <MarkdownRenderer
            className="prose-sm"
            source={jobListing.description}
          />
        }
        dialogMarkdown={<MarkdownRenderer source={jobListing.description} />}
      />
    </div>
  );
}

function StatusUpdateButton({
  status,
  joblistingId,
}: {
  status: jobListingStatus;
  joblistingId: string;
}) {
  const nextJoblistingState = getNextJoblistingStatus(status);
  const button = (
    <ActionButton
      action={toggleJobListingStatus.bind(null, joblistingId)}
      variant={"outline"}
      requireAreYouSure={nextJoblistingState === "published"}
      areYouSureDescription="This will immediately make this job listing available to all users."
    >
      {statusToggleButtonText(status)}
    </ActionButton>
  );
  return (
    <AsyncIf
      condition={() =>
        hasOrgUserPermission(
          "org:job_listing_applications:job_listing_change_status",
        )
      }
    >
      {nextJoblistingState === "published" ? (
        <AsyncIf
          condition={async () => {
            const isMaxed = await hasReachedMaxPublishedJoblistings();
            return !isMaxed;
          }}
          otherwise={UpgradePopover(
            statusToggleButtonText(status),
            "You must upgrade your plan to publish more job listings.",
          )}
        >
          {button}
        </AsyncIf>
      ) : (
        button
      )}
    </AsyncIf>
  );
}

function ToggleIsFeaturedButton({
  isFeatured,
  joblistingId,
}: {
  isFeatured: boolean;
  joblistingId: string;
}) {
  const button = (
    <ActionButton
      action={toggleJobListingFeatured.bind(null, joblistingId)}
      variant={"outline"}
    >
      {isFeaturedToggleButtonText(isFeatured)}
    </ActionButton>
  );
  return (
    <AsyncIf
      condition={() =>
        hasOrgUserPermission(
          "org:job_listing_applications:job_listing_change_status",
        )
      }
    >
      {isFeatured ? (
        button
      ) : (
        <AsyncIf
          condition={async () => {
            const isMaxed = await hasReachedMaxFeaturedJoblistings();
            return !isMaxed;
          }}
          otherwise={UpgradePopover(
            isFeaturedToggleButtonText(isFeatured),
            "You must upgrade your plan to publish more job listings.",
          )}
        >
          {button}
        </AsyncIf>
      )}
    </AsyncIf>
  );
}

function statusToggleButtonText(status: jobListingStatus) {
  switch (status) {
    case "draft":
    case "delisted":
      return (
        <>
          <EyeIcon className="size-4 inline mr-1" />
          Publish
        </>
      );
    case "published":
      return (
        <>
          <EyeOffIcon className="size-4 inline mr-1" />
          Delist
        </>
      );
    default:
      throw new Error(`Unknown status: ${status satisfies never}`);
  }
}

function isFeaturedToggleButtonText(isFeatured: boolean) {
  if (isFeatured) {
    return (
      <>
        <StarOffIcon className="size-4 inline mr-1" />
        UnFeature
      </>
    );
  } else {
    return (
      <>
        <StarIcon className="size-4 inline mr-1" />
        Feature
      </>
    );
  }
}

function UpgradePopover(triggerTitle: ReactNode, description: string) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">{triggerTitle}</Button>
      </PopoverTrigger>
      <PopoverContent className="flex flex-col">
        {description}
        <Button asChild>
          <Link href="/employer/pricing">Upgrade Plan</Link>
        </Button>
      </PopoverContent>
    </Popover>
  );
}
