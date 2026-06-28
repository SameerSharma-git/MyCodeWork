import { pgTable, varchar } from "drizzle-orm/pg-core";
import { createdAt, updatedAt } from "../schemaHelpers";
import { relations } from "drizzle-orm";
import { userNotificationSettingsTable } from "./userNotifcationSettings";
import { userResumeTable } from "./userResume";
import { organizationUserSettingsTable } from "./organizationUserSettings";

export const UserTable = pgTable("users", {
    id: varchar().primaryKey(),
    name: varchar().notNull(),
    imageUrl: varchar().notNull(),
    email: varchar().notNull().unique(),
    createdAt,
    updatedAt
})

export const userRelations = relations(UserTable,
    ({one, many}) => ({
        notificationSettings: one(userNotificationSettingsTable),
        resume: one(userResumeTable), 
        organizationUserSettings: many(organizationUserSettingsTable)
    })
)