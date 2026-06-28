import { db } from "@/drizzle/db";
import { OrganizationTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { revalidateOrganizationCache } from "./cache/organizationCacheHelpers";

export const insertOrganization = async (
  organization: typeof OrganizationTable.$inferInsert,
) => {
  await db.insert(OrganizationTable).values(organization).onConflictDoNothing();
  revalidateOrganizationCache(organization.id);
};

export const updatetOrganization = async (
  organization: typeof OrganizationTable.$inferInsert,
) => {
  await db
    .update(OrganizationTable)
    .set(organization)
    .where(eq(OrganizationTable.id, organization.id));
  revalidateOrganizationCache(organization.id);
};

export async function deleteOrganization(id: string | undefined) {
  if (id == undefined) return null;

  await db.delete(OrganizationTable).where(eq(OrganizationTable.id, id));

  revalidateOrganizationCache(id);
}
