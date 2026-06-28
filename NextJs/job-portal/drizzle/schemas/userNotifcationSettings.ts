import { boolean, pgTable, varchar } from "drizzle-orm/pg-core";
import { UserTable } from "./user";
import { createdAt, updatedAt } from "../schemaHelpers";
import { relations } from "drizzle-orm";

export const userNotificationSettingsTable = pgTable(
  "user_notifications_settings",
  {
    userId: varchar()
      .references(() => UserTable.id, {
        onDelete: "cascade",
      })
      .primaryKey(),
    newJobEmailNotifications: boolean().notNull().default(false),
    aiPrompt: varchar(),
    createdAt,
    updatedAt,
  },
);

export const userNotificationSettingsRelations = relations(
  userNotificationSettingsTable,
  ({ one }) => ({
    user: one(UserTable, {
      fields: [userNotificationSettingsTable.userId],
      references: [UserTable.id],
    }),
  }),
);
