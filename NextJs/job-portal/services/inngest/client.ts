// src/inngest/client.ts
import type { DeletedObjectJSON, OrganizationJSON, UserJSON } from "@clerk/nextjs/server";
import { Inngest } from "inngest";

type clerkWebHookData<T> = {
  data: {
    data: T,
    raw: string,
    headers: Record<string, string>,
  },
  [key: string]: any;
};

export type Events = {
  "webhook/user.created": clerkWebHookData<UserJSON>;
  "webhook/user.updated": clerkWebHookData<UserJSON>;
  "webhook/user.deleted": clerkWebHookData<DeletedObjectJSON>;
  "webhook/organization.created": clerkWebHookData<OrganizationJSON>;
  "webhook/organization.updated": clerkWebHookData<OrganizationJSON>;
  "webhook/organization.deleted": clerkWebHookData<DeletedObjectJSON>;
};

export const inngest = new Inngest({
  id: "job-board-sam",
});
