import { JobListingItems, searchParams } from "./_shared/JobListingItems";

export default function HomePage({
  searchParams,
}: {
  searchParams: searchParams;
}) {
  return (
    <div className="m-4">
      <JobListingItems searchParams={searchParams} />
    </div>
  );
}
