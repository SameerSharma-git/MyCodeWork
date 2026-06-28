import { getJobListingsGlobalTag } from "@/features/jobListings/db/cache/jobListingsCacheHelpers";
import { getGlobalTag, getIdTag, getJobListingTag } from "@/lib/dataCache";
import { revalidateTag } from "next/cache";

export function getJobListingApplicationGlobalTag() {
  return getGlobalTag("jobListingApplications");
}

export function getJobListingApplicationJobListingTag(jobListingId: string) {
  return getJobListingTag("jobListings", jobListingId);
}

export function getJobListingApplicationIdTag({
  jobListingId,
  userId,
}: {
  jobListingId: string;
  userId: string;
}) {
  return getIdTag("jobListingApplications", `${jobListingId}-${userId}`);
}

export function revalidateJobListingApplicationsCache({
  userId,
  jobListingId,
}: {
  userId: string;
  jobListingId: string;
}) {
  revalidateTag(getJobListingsGlobalTag(), "max");
  revalidateTag(getJobListingApplicationJobListingTag(jobListingId), "max");
  revalidateTag(getJobListingApplicationIdTag({ jobListingId, userId }), "max");
}
