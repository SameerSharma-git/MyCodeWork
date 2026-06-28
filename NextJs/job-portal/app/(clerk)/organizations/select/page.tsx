import { OrganizationList } from "@clerk/nextjs";
import { Suspense } from "react";

type Props = {
  searchParams: Promise<{ redirect?: string }>;
};

export default async function OrganizationsSelectPage(props: Props) {
  return (
    <Suspense>
      <SuspendedPage {...props} />
    </Suspense>
  );
}

async function SuspendedPage({ searchParams }: Props) {
  const { redirect } = await searchParams;
  const redirectUrl = redirect ?? "/employer";

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <OrganizationList
        hidePersonal
        skipInvitationScreen
        afterSelectOrganizationUrl={redirectUrl}
        afterCreateOrganizationUrl={redirectUrl}
      />
    </div>
  );
}
