import { cacheTag } from "next/cache";
import { getCurrenOrganization } from "./getAuth";
import { getJobListingsOrganizationTag } from "@/features/jobListings/db/cache/jobListingsCacheHelpers";
import { db } from "@/drizzle/db";
import { and, count, eq } from "drizzle-orm";
import { JobListingTable } from "@/drizzle/schema";
import { hasPlanFeatures } from "./planFeatures";

export async function hasReachedMaxPublishedJoblistings() {
  const { orgId } = await getCurrenOrganization({ allData: false });
  if (!orgId) return true;

  const count = await getPublishedJobListingcounts(orgId);

  const canPost = await Promise.all([
    hasPlanFeatures("post_1_job_listing").then((has) => has && count < 1),
    hasPlanFeatures("post_3_job_listings").then((has) => has && count < 3),
    hasPlanFeatures("post_15_job_listings").then((has) => has && count < 15),
  ]);

  return !canPost.some(Boolean);
}

async function getPublishedJobListingcounts(orgId: string) {
  "use cache";
  cacheTag(getJobListingsOrganizationTag(orgId));

  const [res] = await db
    .select({ count: count() })
    .from(JobListingTable)
    .where(
      and(
        eq(JobListingTable.organizationId, orgId),
        eq(JobListingTable.status, "published"),
      ),
    );

  return res?.count ?? 0;
}

export async function hasReachedMaxFeaturedJoblistings() {
  const { orgId } = await getCurrenOrganization({ allData: false });
  if (!orgId) return true;

  const count = await getFeaturedJobListingcounts(orgId);

  const canFeature = await Promise.all([
    hasPlanFeatures("1_featured_job_listing").then((has) => has && count < 1),
    hasPlanFeatures("unlimited_featured_job_listings").then((has) => has),
  ]);

  return !canFeature.some(Boolean);
}

async function getFeaturedJobListingcounts(orgId: string) {
  "use cache";
  cacheTag(getJobListingsOrganizationTag(orgId));

  const [res] = await db
    .select({ count: count() })
    .from(JobListingTable)
    .where(
      and(
        eq(JobListingTable.organizationId, orgId),
        eq(JobListingTable.isFeatured, true),
      ),
    );

  return res?.count ?? 0;
}
