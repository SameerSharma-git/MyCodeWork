import { PricingTable as ClerkPricingTable } from "@clerk/nextjs";

export function PricingTable() {
  return (
    <div className="p-4 mt-4 w-full flex items-center justify-center">
      <ClerkPricingTable
        for="organization"
        newSubscriptionRedirectUrl="/employer/pricing"
      />
    </div>
  );
}
