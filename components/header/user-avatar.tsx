'use client';
import { Photo } from '@/app/generated/prisma/client';
import { Avatar, AvatarImage } from '@/components/ui/avatar';

export function UserAvatar({ photo }: { photo: string }) {
  return (
    <Avatar>
      <AvatarImage
        src={photo}
        width={40}
        height={40}
        alt='user-image'
        className='rounded-full'
      />
    </Avatar>
  );
}
