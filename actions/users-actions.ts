'use server';

import { auth } from '@/auth';

import { Profile, User } from '@/app/generated/prisma/client';

import { prisma } from '@/prisma/prisma';
import { ActionResult } from '@/types';
import { getAuthUserId } from './auth-actions';
import {
  profileUserSchema,
  ProfileUserSchema,
} from '@/lib/schemas/profile-user-schema';

export async function getUsers() {
  const session = await auth();
  if (!session?.user) {
    return null;
  }
  try {
    return await prisma.user.findMany({
      where: {
        NOT: {
          id: session.user.id,
        },
      },
    });
  } catch (error) {
    console.log(error);
  }
}
export async function getUsersWithPhotosAndProfile() {
  const session = await auth();
  if (!session?.user) {
    return null;
  }
  try {
    return await prisma.user.findMany({
      where: {
        NOT: {
          id: session.user.id,
        },
      },
      include: {
        photos: true,
        profile: true,
      },
    });
  } catch (error) {
    console.log(error);
  }
}

export async function getUserByUserId(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        photos: {
          orderBy: {
            isMain: 'asc',
          },
        },
      },
    });
    return user;
  } catch (error) {
    console.log(error);
  }
}

export async function getUserPhotosByUserId(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        photos: true,
      },
    });
    if (!user) {
      return null;
    }
    return user.photos;
  } catch (error) {
    console.log(error);
  }
}

export async function userLikedByCurrentUser() {
  try {
    const id = await getAuthUserId();
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        sourceLikes: true,
      },
    });
    if (!user) {
      return null;
    }
    const targetsId = user?.sourceLikes.map((item) => item.targetUserId);
    return await prisma.user.findMany({
      where: {
        id: {
          in: targetsId,
        },
      },
    });
  } catch (error) {
    console.log(error);
  }
}

export async function updateUserProfile(
  data: ProfileUserSchema,
): Promise<ActionResult<User>> {
  const id = await getAuthUserId();
  try {
    const validated = profileUserSchema.safeParse(data);
    if (!validated.success) {
      return {
        status: 'error',
        error: validated.error.issues,
      };
    }
    const { gender, dateOfBirth, city, country, description } = validated.data;
    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        profile: {
          upsert: {
            create: {
              gender,
              dateOfBirth,
              city,
              country,
              description,
            },
            update: {
              gender,
              dateOfBirth,
              city,
              country,
              description,
            },
          },
        },
      },
    });
    return {
      status: 'success',
      data: user,
    };
  } catch (error) {
    console.log(error);
    return {
      status: 'error',
      error: 'Something went wrong while updating the member profile',
    };
  }
}

export async function addPhotoAction(
  url: string,
): Promise<ActionResult<string>> {
  try {
    const id = await getAuthUserId();
    await prisma.photo.updateMany({
      data: {
        isMain: false,
      },
    });
    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        photos: {
          create: {
            url,
            isMain: true,
          },
        },
      },
    });
    return {
      status: 'success',
      data: 'Photo added successfully!',
    };
  } catch (error) {
    console.log(error);
    return {
      status: 'error',
      error: 'Something went wrong while creating the photo',
    };
  }
}

export async function getUserWithProfile(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        profile: true,
      },
    });
    return user;
  } catch (error) {
    console.log(error);
  }
}
