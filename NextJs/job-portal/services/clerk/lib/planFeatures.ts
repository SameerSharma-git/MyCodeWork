import { auth } from "@clerk/nextjs/server";

type PlanFeatures =
  | "1_featured_job_listing"
  | "unlimited_featured_job_listings"
  | "post_1_job_listing"
  | "post_3_job_listings"
  | "post_15_job_listings"
  | "create_job_listing"
  | "manage_applicant_workflow";

export async function hasPlanFeatures(feature: PlanFeatures) {
  const { has } = await auth();
  return has({ feature });
}
