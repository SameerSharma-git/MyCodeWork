import { db } from "@/drizzle/db";
import { JobListingTable } from "@/drizzle/schema";
import {
  getJobListingsIdTag,
  revalidateJobListingsCache,
} from "./cache/jobListingsCacheHelpers";
import { and, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";


export const insertJobListing = async (
  jobListing: typeof JobListingTable.$inferInsert,
) => {
  const [newListing] = await db
    .insert(JobListingTable)
    .values(jobListing)
    .onConflictDoNothing()
    .returning({
      id: JobListingTable.id,
      organizationId: JobListingTable.organizationId,
    });

  revalidateJobListingsCache(newListing);

  return newListing;
};

export const updateJobListing = async (
  id: string,
  jobListing: Partial<typeof JobListingTable.$inferInsert>,
) => {
  const [updatedListing] = await db
    .update(JobListingTable)
    .set(jobListing)
    .where(eq(JobListingTable.id, id))
    .returning({
      id: JobListingTable.id,
      organizationId: JobListingTable.organizationId,
    });

  revalidateJobListingsCache(updatedListing);

  return updatedListing;
};

export async function getJobListing(
  jobListingId: string,
  organizationId: string,
) {
  "use cache";
  cacheTag(getJobListingsIdTag(jobListingId));

  if (!jobListingId || !organizationId) return null;

  return await db.query.JobListingTable.findFirst({
    where: and(
      eq(JobListingTable.id, jobListingId),
      eq(JobListingTable.organizationId, organizationId),
    ),
  });
}

export const deleteJobListing = async (
  id: string,
) => {
  const [deletedListing] = await db
    .delete(JobListingTable)
    .where(eq(JobListingTable.id, id))
    .returning({
      id: JobListingTable.id,
      organizationId: JobListingTable.organizationId,
    });

  revalidateJobListingsCache(deletedListing);

  return deletedListing;
};