import { boolean, integer, pgTable, primaryKey, varchar } from "drizzle-orm/pg-core";
import { UserTable } from "./user";
import { OrganizationTable } from "./organizations";
import { createdAt, updatedAt } from "../schemaHelpers";
import { relations } from "drizzle-orm";

export const organizationUserSettingsTable = pgTable(
    "organization_user_settings", {
        userId: varchar()
            .references(() => UserTable.id)
            .notNull(),
        organizationId: varchar()
            .references(() => OrganizationTable.id)
            .notNull(),
        newApplicationEmailNotifications: boolean().notNull().default(false),
        minimumRating: integer(),
        createdAt,
        updatedAt
    },
    table => [primaryKey({columns: [table.userId, table.organizationId]})]
)

export const organizationUserSettingsRelations = relations(
    organizationUserSettingsTable,
    ({one}) =>({
        user: one(UserTable, {
            fields: [organizationUserSettingsTable.userId],
            references: [UserTable.id]
        }),
        organization: one(OrganizationTable, {
            fields: [organizationUserSettingsTable.organizationId],
            references: [OrganizationTable.id]
        })
    })
)