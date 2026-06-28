import { Card, CardContent } from "@/components/ui/card"
import { JobListingForm } from "@/features/jobListings/components/JobListingForm"
import { getJobListing } from "@/features/jobListings/db/jobListings"
import { getCurrenOrganization } from "@/services/clerk/lib/getAuth"
import { notFound } from "next/navigation"
import { Suspense } from "react"

type Props = {
    params: Promise<{ jobListingId: string }>
}

export default function EditJobListingPage(props: Props) {
    return (
        <div className="max-w-5xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-2 tracking-tight">Edit Job Listing</h1>
            <Card>
                <CardContent>
                    <Suspense>
                        <SuspendedPage {...props} />
                    </Suspense>
                </CardContent>
            </Card>
        </div>
    )
}

async function SuspendedPage({ params }: Props) {
    const { jobListingId } = await params
    const { orgId } = await getCurrenOrganization({ allData: false })

    if (!orgId || !jobListingId) return null

    const jobListing = await getJobListing(jobListingId, orgId)

    if (!jobListing) return notFound()

    return (
        <JobListingForm jobListing={jobListing} />
    )
}