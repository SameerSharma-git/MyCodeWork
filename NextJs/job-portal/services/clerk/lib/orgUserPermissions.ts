import { auth } from "@clerk/nextjs/server";

type OrgPermissions =
  | "org:job_listing_applications:job_listing_create"
  | "org:job_listing_applications:job_listing_delete"
  | "org:job_listing_applications:job_listing_update"
  | "org:job_listing_applications:job_listing_change_status"
  | "org:job_listing_applications:applicant_change_rating"
  | "org:job_listing_applications:applicant_change_stage";

export async function hasOrgUserPermission(permission: OrgPermissions) {
  const { has } = await auth();

  return has({ permission });
}
