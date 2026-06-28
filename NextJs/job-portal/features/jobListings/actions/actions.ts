"use server";

import z from "zod";
import { jobListingSchema } from "./schemas";
import { getCurrenOrganization } from "@/services/clerk/lib/getAuth";
import {
  deleteJobListing as deleteJobListingDb,
  getJobListing,
  insertJobListing,
  updateJobListing as updateJobListingDb,
} from "../db/jobListings";
import { redirect } from "next/navigation";
import { hasOrgUserPermission } from "@/services/clerk/lib/orgUserPermissions";
import { getNextJoblistingStatus } from "../lib/utils";
import {
  hasReachedMaxFeaturedJoblistings,
  hasReachedMaxPublishedJoblistings,
} from "@/services/clerk/lib/planFeatureHelpers";

export async function createJobListing(
  unsafeData: z.infer<typeof jobListingSchema>,
) {
  const { orgId } = await getCurrenOrganization({ allData: false });

  if (
    !orgId ||
    !(await hasOrgUserPermission(
      "org:job_listing_applications:job_listing_create",
    ))
  ) {
    return {
      error: true,
      message: "You don't have the permission to create a job listing.",
    };
  }

  const { success, data } = jobListingSchema.safeParse(unsafeData);

  if (!success) {
    return {
      error: true,
      message: "There was an error creating your job listing.",
    };
  }

  const jobListing = await insertJobListing({
    ...data,
    organizationId: orgId,
    status: "draft",
  });

  redirect(`/employer/job-listings/${jobListing.id}`);
}

export async function updateJobListing(
  id: string,
  unsafeData: z.infer<typeof jobListingSchema>,
) {
  const { orgId } = await getCurrenOrganization({ allData: false });

  if (
    !orgId ||
    !(await hasOrgUserPermission(
      "org:job_listing_applications:job_listing_update",
    ))
  ) {
    return {
      error: true,
      message: "You don't have the permission to update a job listing.",
    };
  }

  const { success, data } = jobListingSchema.safeParse(unsafeData);

  if (!success) {
    return {
      error: true,
      message: "There was an error creating your job listing.",
    };
  }

  const jobListing = await getJobListing(id, orgId);

  if (!jobListing) {
    return {
      error: true,
      message: "This job listing doesn't exists.",
    };
  }

  const updatedJobListing = await updateJobListingDb(id, data);

  redirect(`/employer/job-listings/${updatedJobListing.id}`);
}

export async function deleteJobListing(id: string) {
  const error = {
    error: true,
    message: "You don't have the permission to delete a job listing.",
  };
  const { orgId } = await getCurrenOrganization({ allData: false });

  if (
    !orgId ||
    !(await hasOrgUserPermission(
      "org:job_listing_applications:job_listing_delete",
    ))
  )
    return error;

  const jobListing = await getJobListing(id, orgId);

  if (!jobListing) return error;
  await deleteJobListingDb(id);

  redirect("/employer")
}

export async function toggleJobListingStatus(id: string) {
  const error = {
    error: true,
    message:
      "You don't have the permission to update this job listing's status.",
  };
  const { orgId } = await getCurrenOrganization({ allData: false });

  if (!orgId) return error;

  const jobListing = await getJobListing(id, orgId);
  if (!jobListing) {
    return error;
  }

  const newStatus = getNextJoblistingStatus(jobListing.status);
  if (
    !(await hasOrgUserPermission(
      "org:job_listing_applications:job_listing_update",
    )) ||
    (newStatus === "published" && (await hasReachedMaxPublishedJoblistings()))
  )
    return error;

  const updatedJobListing = await updateJobListingDb(id, {
    status: newStatus,
    isFeatured: newStatus === "published" ? undefined : false,
    postedAt:
      newStatus === "published" && jobListing.status === "draft"
        ? new Date()
        : undefined,
  });

  return updatedJobListing ? { error: false } : error;
}

export async function toggleJobListingFeatured(id: string) {
  const error = {
    error: true,
    message:
      "You don't have the permission to update this job listing's Featured status.",
  };
  const { orgId } = await getCurrenOrganization({ allData: false });

  if (!orgId) return error;

  const jobListing = await getJobListing(id, orgId);
  if (!jobListing) {
    return error;
  }

  const newFeaturedStatus = !jobListing.isFeatured;
  if (
    !(await hasOrgUserPermission(
      "org:job_listing_applications:job_listing_update",
    )) ||
    (newFeaturedStatus && (await hasReachedMaxFeaturedJoblistings()))
  )
    return error;

  const updatedJobListing = await updateJobListingDb(id, {
    isFeatured: newFeaturedStatus,
    postedAt: new Date(),
  });

  return updatedJobListing ? { error: false } : error;
}
