type Cachetag = 
| "users"
| "organizations"
| "jobListings"
| "userNotificationSettings"
| "userResumes"
| "jobListingApplications"
| "organizationUserSettings"

export function getGlobalTag(tag: Cachetag) {
    return `global:${tag}` as const
}

export function getIdTag(tag: Cachetag, id: string) {
    return `id:${id}-${tag}` as const
}

export function getJobListingTag(tag: Cachetag, jobListingId: string) {
    return `jobListing:${jobListingId}-${tag}` as const
}

export function getOrganizationTag(tag: Cachetag, organizationId: string) {
    return `organization:${organizationId}-${tag}` as const
}