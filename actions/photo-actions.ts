'use server';

import { prisma } from '@/prisma/prisma';

export async function deletePhoto({ id, url }: { id: string; url: string }) {
  try {
    await fetch(`http://localhost:3000/api/uploadthing`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url,
      }),
    });
    const photo = await prisma.photo.delete({
      where: {
        id,
      },
    });
    return {
      status: 'success',
      data: photo,
    };
  } catch (error) {
    console.log(error);
    return {
      status: 'error',
      error: 'Something went wrong while deleting the photo',
    };
  }
}

export async function toggleSelectMainPhoto(id: string) {
  try {
    await prisma.photo.updateMany({
      data: {
        isMain: false,
      },
    });
    const photo = await prisma.photo.findUnique({
      where: {
        id,
      },
    });
    if (!photo) {
      return {
        status: 'error',
        error: 'Photo not found',
      };
    }

    await prisma.photo.update({
      where: {
        id,
      },
      data: {
        isMain: !photo.isMain,
      },
    });
    return {
      status: 'success',
      data: photo,
    };
  } catch (error) {
    console.log(error);
    return {
      status: 'error',
      error: 'Something went wrong while selecting the main photo',
    };
  }
}

export async function getPhotosByUserId(id: string) {
  try {
    const photos = await prisma.photo.findMany({
      where: {
        userId: id,
      },
      include: {
        user: true,
      },
    });
    return photos;
  } catch (error) {
    console.log(error);
  }
}

export async function getMainPhotoByUserId(id: string) {
  try {
    const photo = await prisma.photo.findFirst({
      where: {
        userId: id,
      },
    });
    if (!photo) {
      return null;
    }
    return photo;
  } catch (error) {
    console.log(error);
  }
}
