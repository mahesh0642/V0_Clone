"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

export async function onBoardUser() {
  const { userId } = await auth();
  if (!userId) {
    // eslint-disable-next-line no-console
    console.info("onBoardUser: no userId from auth()");
    return;
  }

  const clerkUser = await currentUser();

  if (!clerkUser) {
    // eslint-disable-next-line no-console
    console.info("onBoardUser: currentUser() returned null for userId", userId);
    return;
  }

    const email =
        clerkUser.primaryEmailAddress?.emailAddress ??
        clerkUser.emailAddresses[0]?.emailAddress ??
        null;

    const name =
        clerkUser.fullName ??
        ([clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || null);

    try {
      const result = await prisma.user.upsert({
        where: {
            clerkId: userId,
        },
        create: {
            clerkId: userId,
            email,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName,
            name,
            imageUrl: clerkUser.imageUrl,
        },
        update: {
            email,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName,
            name,
            imageUrl: clerkUser.imageUrl,
        }
    })
      // eslint-disable-next-line no-console
      console.info("onBoardUser: upserted user", { id: result.id, clerkId: result.clerkId, email: result.email });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("onBoardUser: prisma upsert error", err);
    }
}

export const getCurrentUser = async () => {
    try {
      const user = await currentUser();
  
      if (!user) {
        return null;
      }
  
      const dbUser = await prisma.user.findUnique({
        where: {
          clerkId: user.id,
        },
        select: {
          id: true,
          email: true,
          name: true,
          imageUrl: true,
          clerkId: true,
        },
      });
  
      return dbUser;
    } catch (error) {
      console.error("❌ Error fetching current user:", error);
      return null;
    }
  };
  