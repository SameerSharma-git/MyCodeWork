import { db } from "@/drizzle/db";
import { UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { revalidateUserCache } from "./cache/usersCacheHelpers";

export const insertUser = async (user: typeof UserTable.$inferInsert) => {
  await db.insert(UserTable).values(user).onConflictDoNothing();
  revalidateUserCache(user.id);
};

export const updatetUser = async (user: typeof UserTable.$inferInsert) => {
  await db.update(UserTable).set(user).where(eq(UserTable.id, user.id));
  revalidateUserCache(user.id);
};

export async function deleteUser(id: string | undefined) {
  if (id == undefined) return null;

  await db.delete(UserTable).where(eq(UserTable.id, id));
  revalidateUserCache(id);
}
