import { db } from "@/drizzle/db";
import { userNotificationSettingsTable } from "@/drizzle/schema";
import { revalidateUserNotificationSettingsCache } from "./cache/userNotificationSettingsCacheHelpers";
import { eq } from "drizzle-orm";

export async function insertUserNotificationSettings(
  settings: typeof userNotificationSettingsTable.$inferInsert,
) {
  await db
    .insert(userNotificationSettingsTable)
    .values(settings)
    .onConflictDoNothing();
  revalidateUserNotificationSettingsCache(settings.userId);
}

export const updateUserNotificationSettings = async (
  settings: typeof userNotificationSettingsTable.$inferInsert,
) => {
  await db.update(userNotificationSettingsTable).set(settings).where(eq(userNotificationSettingsTable.userId, settings.userId));
  revalidateUserNotificationSettingsCache(settings.userId);
};

export async function deleteUserNotificationSettings(userId: string) {
  await db
    .delete(userNotificationSettingsTable)
    .where(eq(userNotificationSettingsTable.userId, userId));
  revalidateUserNotificationSettingsCache(userId);
}
