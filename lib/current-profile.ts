import { auth } from "@clerk/nextjs/server";
import { db } from "../lib/db";

export const currentProfile = async () => {
  const { userId } = await auth();

  if (!userId) return null;
  console.log("User ID:", userId);
  const profile = await db.profile.findUnique({
    where: { userId: userId },
  });

  return profile;
};
