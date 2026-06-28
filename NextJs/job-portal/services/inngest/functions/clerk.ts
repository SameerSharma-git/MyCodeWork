import { env } from "@/data/env/server";
import { inngest } from "../client";
import { Events } from "../client";
import { Webhook } from "svix";
import { NonRetriableError } from "inngest";
import { deleteUser, insertUser, updatetUser } from "@/features/users/db/users";
import { deleteUserNotificationSettings, insertUserNotificationSettings, updateUserNotificationSettings } from "@/features/users/db/userNotificationSettings";
import { deleteOrganization, insertOrganization, updatetOrganization } from "@/features/organizations/db/organizations";

function verifyWebhooks({
  raw,
  headers,
}: {
  raw: string;
  headers: Record<string, string>;
}) {
  return new Webhook(env.CLERK_WEBHOOK_SECRET).verify(raw, headers);
}

// User Webhooks:-

export const clerkCreateUser = inngest.createFunction(
  {
    id: "clerk/create-db-user",
    name: "Clerk - Create User",
    triggers: [{ event: "webhook/user.created" },],
  },
  async ({
    event,
    step,
  }: {
    event: Events["webhook/user.created"];
    step: any;
  }) => {
    console.log("Clerk-Create-User function is called");

    // await step.run("verify-webhook", async () => {
    //   try {
    //     const raw = event.data.raw
    //     const headers = event.data.headers

    //     const svixHeaders = {
    //       "svix-id": headers["svix-id"] || headers["Svix-Id"],
    //       "svix-timestamp":
    //         headers["svix-timestamp"] || headers["Svix-Timestamp"],
    //       "svix-signature":
    //         headers["svix-signature"] || headers["Svix-Signature"],
    //     };

    //     console.log(raw, svixHeaders)

    //     verifyWebhooks({ raw, headers: svixHeaders });
    //   } catch (e) {
    //     console.log("aN ERROR occured: ", e)
    //     throw new NonRetriableError("Invalid Webhook");
    //   }
    // });

    const userId = await step.run("create-user", async () => {
      const userData = event.data.data;
      const email = userData.email_addresses.find(
        (email) => email.id === userData.primary_email_address_id,
      );

      if (!email) {
        throw new NonRetriableError("No primary email address found!");
      }

      await insertUser({
        id: userData.id,
        name: `${userData.first_name} ${userData.last_name}`,
        email: email.email_address,
        imageUrl: userData.image_url,
        createdAt: new Date(userData.created_at),
        updatedAt: new Date(userData.updated_at),
      });

      return userData.id;
    });

    await step.run("create-user-notification-settings", async () => {
      await insertUserNotificationSettings({ userId });
    });
  },
);

export const clerkUpdateUser = inngest.createFunction(
  {
    id: "clerk/update-db-user",
    name: "Clerk - Update User",
    triggers: [{ event: "webhook/user.updated" },],
  },
  async ({
    event,
    step,
  }: {
    event: Events["webhook/user.updated"];
    step: any;
  }) => {
    console.log("Clerk-Update-User function is called");

    // await step.run("verify-webhook", async () => {
    //   try {
    //     const raw = event.data.raw
    //     const headers = event.data.headers

    //     const svixHeaders = {
    //       "svix-id": headers["svix-id"] || headers["Svix-Id"],
    //       "svix-timestamp":
    //         headers["svix-timestamp"] || headers["Svix-Timestamp"],
    //       "svix-signature":
    //         headers["svix-signature"] || headers["Svix-Signature"],
    //     };

    //     console.log(raw, svixHeaders)

    //     verifyWebhooks({ raw, headers: svixHeaders });
    //   } catch (e) {
    //     console.log("aN ERROR occured: ", e)
    //     throw new NonRetriableError("Invalid Webhook");
    //   }
    // });

    const userId = await step.run("update-user", async () => {
      const userData = event.data.data;
      const email = userData.email_addresses.find(
        (email) => email.id === userData.primary_email_address_id,
      );

      if (!email) {
        throw new NonRetriableError("No primary email address found!");
      }

      await updatetUser({
        id: userData.id,
        name: `${userData.first_name} ${userData.last_name}`,
        email: email.email_address,
        imageUrl: userData.image_url,
        createdAt: new Date(userData.created_at),
        updatedAt: new Date(userData.updated_at),
      });

      return userData.id;
    });

    await step.run("update-user-notification-settings", async () => {
      await updateUserNotificationSettings({ userId });
    });
  },
);

export const clerkDeleteUser = inngest.createFunction(
  {
    id: "clerk/delete-db-user",
    name: "Clerk - Delete User",
    triggers: [{ event: "webhook/user.deleted" },],
  },
  async ({
    event,
    step,
  }: {
    event: Events["webhook/user.deleted"];
    step: any;
  }) => {
    console.log("Clerk-Delete-User function is called");

    // await step.run("verify-webhook", async () => {
    //   try {
    //     const raw = event.data.raw
    //     const headers = event.data.headers

    //     const svixHeaders = {
    //       "svix-id": headers["svix-id"] || headers["Svix-Id"],
    //       "svix-timestamp":
    //         headers["svix-timestamp"] || headers["Svix-Timestamp"],
    //       "svix-signature":
    //         headers["svix-signature"] || headers["Svix-Signature"],
    //     };

    //     console.log(raw, svixHeaders)

    //     verifyWebhooks({ raw, headers: svixHeaders });
    //   } catch (e) {
    //     console.log("aN ERROR occured: ", e)
    //     throw new NonRetriableError("Invalid Webhook");
    //   }
    // });

    console.log(event.data.data)

    const userId = await step.run("delete-user", async () => {
      const id = event.data.data.id;

      await deleteUser(id);

      return id;
    });

    await step.run("delete-user-notification-settings", async () => {
      await deleteUserNotificationSettings(userId);
    });
  },
);

// Organization Webhooks:-

export const clerkCreateOrganization = inngest.createFunction(
  {
    id: "clerk/create-db-organization",
    name: "Clerk - Create Organization",
    triggers: [{ event: "webhook/organization.created" },],
  },
  async ({
    event,
    step,
  }: {
    event: Events["webhook/organization.created"];
    step: any;
  }) => {
    console.log("Clerk-Create-Organization function is called");

    // await step.run("verify-webhook", async () => {
    //   try {
    //     const raw = event.data.raw
    //     const headers = event.data.headers

    //     const svixHeaders = {
    //       "svix-id": headers["svix-id"] || headers["Svix-Id"],
    //       "svix-timestamp":
    //         headers["svix-timestamp"] || headers["Svix-Timestamp"],
    //       "svix-signature":
    //         headers["svix-signature"] || headers["Svix-Signature"],
    //     };

    //     console.log(raw, svixHeaders)

    //     verifyWebhooks({ raw, headers: svixHeaders });
    //   } catch (e) {
    //     console.log("aN ERROR occured: ", e)
    //     throw new NonRetriableError("Invalid Webhook");
    //   }
    // });

    await step.run("create-organization", async () => {
      const orgData = event.data.data;

      await insertOrganization({
        id: orgData.id,
        name: orgData.name,
        imageUrl: orgData.image_url,
        createdAt: new Date(orgData.created_at),
        updatedAt: new Date(orgData.updated_at),
      });
    });
  },
);

export const clerkUpdateOrganization = inngest.createFunction(
  {
    id: "clerk/update-db-organization",
    name: "Clerk - Update Organization",
    triggers: [{ event: "webhook/organization.updated" },],
  },
  async ({
    event,
    step,
  }: {
    event: Events["webhook/organization.updated"];
    step: any;
  }) => {
    console.log("Clerk-Update-Organization function is called");

    // await step.run("verify-webhook", async () => {
    //   try {
    //     const raw = event.data.raw
    //     const headers = event.data.headers

    //     const svixHeaders = {
    //       "svix-id": headers["svix-id"] || headers["Svix-Id"],
    //       "svix-timestamp":
    //         headers["svix-timestamp"] || headers["Svix-Timestamp"],
    //       "svix-signature":
    //         headers["svix-signature"] || headers["Svix-Signature"],
    //     };

    //     console.log(raw, svixHeaders)

    //     verifyWebhooks({ raw, headers: svixHeaders });
    //   } catch (e) {
    //     console.log("aN ERROR occured: ", e)
    //     throw new NonRetriableError("Invalid Webhook");
    //   }
    // });

    await step.run("update-organization", async () => {
      const orgData = event.data.data;

      await updatetOrganization({
        id: orgData.id,
        name: orgData.name,
        imageUrl: orgData.image_url,
        createdAt: new Date(orgData.created_at),
        updatedAt: new Date(orgData.updated_at),
      });
    });
  },
);

export const clerkDeleteOrganization = inngest.createFunction(
  {
    id: "clerk/delete-db-organization",
    name: "Clerk - Delete Organization",
    triggers: [{ event: "webhook/organization.deleted" },],
  },
  async ({
    event,
    step,
  }: {
    event: Events["webhook/organization.deleted"];
    step: any;
  }) => {
    console.log("Clerk-Delete-Organization function is called");

    // await step.run("verify-webhook", async () => {
    //   try {
    //     const raw = event.data.raw
    //     const headers = event.data.headers

    //     const svixHeaders = {
    //       "svix-id": headers["svix-id"] || headers["Svix-Id"],
    //       "svix-timestamp":
    //         headers["svix-timestamp"] || headers["Svix-Timestamp"],
    //       "svix-signature":
    //         headers["svix-signature"] || headers["Svix-Signature"],
    //     };

    //     console.log(raw, svixHeaders)

    //     verifyWebhooks({ raw, headers: svixHeaders });
    //   } catch (e) {
    //     console.log("aN ERROR occured: ", e)
    //     throw new NonRetriableError("Invalid Webhook");
    //   }
    // });

    await step.run("delete-organization", async () => {
      const orgId = event.data.data.id;

      await deleteOrganization(orgId);
    });
  },
);