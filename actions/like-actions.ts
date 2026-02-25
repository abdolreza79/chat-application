'use server';

import { prisma } from '@/prisma/prisma';
import { getAuthUserId } from './auth-actions';
import { revalidatePath } from 'next/cache';

export async function toggleLike(targetUserId: string) {
  const id = await getAuthUserId();
  try {
    const existingLike = await prisma.like.findUnique({
      where: {
        sourceUserId_targetUserId: {
          sourceUserId: id,
          targetUserId,
        },
      },
    });
    if (existingLike) {
      await prisma.like.delete({
        where: {
          sourceUserId_targetUserId: {
            sourceUserId: id,
            targetUserId,
          },
        },
      });
    } else {
      await prisma.like.create({
        data: {
          sourceUserId: id,
          targetUserId,
        },
      });
    }
  } catch (error) {
    console.log(error);
  }
  revalidatePath('/members');
}

export async function fetchLikedUsers(type: 'source' | 'target' | 'mutual') {
  try {
    const id = await getAuthUserId();
    switch (type) {
      case 'source':
        return fetchSourceLikes(id);
      case 'target':
        return fetchTargetLikes(id);
      case 'mutual':
        return fetchMutualLikes(id);
      default:
        return [];
    }
  } catch (error) {
    console.log(error);
    throw new Error(
      error instanceof Error
        ? error.message
        : 'An error occurred while fetching liked members',
    );
  }
}


export async function fetchSourceLikes(userId: string) {
  const sourceLikes = await prisma.like.findMany({
    where: {
      sourceUserId: userId,
    },
    select: {
      targetUser:true,
    },
  });

  return sourceLikes.map((like) => like.targetUser);
}


export async function fetchTargetLikes(userId: string) {
  const sourceLikes = await prisma.like.findMany({
    where: {
      targetUserId: userId,
    },
    select: {
      sourceUser: true,
    },
  });

  return sourceLikes.map((like) => like.sourceUser);
}


export async function fetchMutualLikes(userId: string) {
  const sourceLikes = await prisma.like.findMany({
    where: {
      sourceUserId: userId,
    },
    select: {
      targetUserId: true,
    },
  });
  const sourceLikedIds = sourceLikes.map((like) => like.targetUserId);
  const mutualLikes = await prisma.like.findMany({
    where: {
      AND: [
        {
          targetUserId: userId,
          sourceUserId: {
            in: sourceLikedIds,
          },
        },
      ],
    },
    select: {
      sourceUser: true,
    },
  });
  return mutualLikes.map((like) => like.sourceUser);
}
