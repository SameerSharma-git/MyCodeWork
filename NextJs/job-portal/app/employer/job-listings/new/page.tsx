import { Card, CardContent } from "@/components/ui/card";
import { JobListingForm } from "@/features/jobListings/components/JobListingForm";

export default function NewJobListingsPage() {
    return (
        <div className="max-w-5xl mx-auto mt-5 p-4">
            <h1 className="text-2xl font-bold mb-2">New Job Listings</h1>
            <p className="text-muted-foreground text-sm leading-tight mb-6">This does not show job listings yet. It just stores the draft</p>
            <Card>
                <CardContent><JobListingForm /></CardContent>
            </Card>
        </div>
    )
}