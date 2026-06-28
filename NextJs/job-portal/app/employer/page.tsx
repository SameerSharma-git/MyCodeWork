import { db } from "@/drizzle/db";
import { JobListingTable } from "@/drizzle/schema";
import { getJobListingsOrganizationTag } from "@/features/jobListings/db/cache/jobListingsCacheHelpers";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default function EmployerHomePage() {
    return <Suspense><SuspendedLayout /></Suspense>
}

async function SuspendedLayout() {
    const { orgId } = await auth()

    if (!orgId) return null

    const recentJobListing = await getMostRecentJobListing(orgId)

    if (!recentJobListing) {
        redirect("/employer/job-listings/new")
    } else {
        redirect(`/employer/job-listings/${recentJobListing.id}`)
    }
}

async function getMostRecentJobListing(organizationId: string) {
    "use cache"

    cacheTag(getJobListingsOrganizationTag(organizationId))

    return db.query.JobListingTable.findFirst({
        where: eq(JobListingTable.organizationId, organizationId),
        orderBy: desc(JobListingTable.createdAt),
        columns: { id: true },
    })
}