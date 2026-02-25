"use server";

import { prisma } from "@/prisma/prisma";
import { auth } from "@/auth";
import { profileUserSchema, ProfileUserSchema } from "@/lib/schemas/profile-user-schema";

export async function updateProfile(data: ProfileUserSchema) {
  const session = await auth();
  if (!session?.user) {
    return null;
  }
  try {
    const validated = profileUserSchema.safeParse(data);
    if (!validated.success) {
      return {
        status: "error",
        error: validated.error.issues,
      };
    }
    const { gender, dateOfBirth, city, country, description } = validated.data;
    const user = await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        profile: {
          create: {
            gender,
            dateOfBirth,
            city,
            country,
            description,
          },
        },
      },
    });
    return {
      status: "success",
      data: user,
    };
  } catch (error) {
    console.log(error);
    return {
      status: "error",
      error: "Something went wrong while updating the member profile",
    };
  }
}


export async function getProfileByUserId(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id
      },
      include: {
        profile: true,
      },
    });
    return user?.profile;
  } catch (error) {
    console.log(error);
  }
}