import { fetchLikedUsers } from '@/actions/like-actions';
import { getPhotosByUserId } from '@/actions/photo-actions';
import { getProfileByUserId } from '@/actions/profile-actions';
import { User } from '@/app/generated/prisma/client';
import { Card } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import LikeButton from '../like-button';
import { calculateAge } from '@/lib/utils';

export default async function UserCard({ user }: { user: User }) {
  const sourceUsers = await fetchLikedUsers('source');
  const photos = await getPhotosByUserId(user.id);
  const profile = await getProfileByUserId(user.id);

  const isLiked = sourceUsers
    .map((sourceUser) => sourceUser.id)
    .includes(user.id);
  return (
    <Card className='relative py-0 gap-0  overflow-hidden'>
      <div className='relative overflow-hidden'>
        <Link href={`/users/${user.id}`}>
          <Image
            src={
              photos && photos.length > 0 ? photos[0].url : '/images/user.png'
            }
            alt='Event cover'
            width={180}
            height={180}
            className='w-full object-contain hover:scale-110 transition-transform duration-300 aspect-square'
          />
        </Link>
      </div>
      <LikeButton isLiked={isLiked ? true : false} targetUserId={user.id} />
      <div className='p-3 absolute bottom-0 left-0 right-0 from-black/80 bg-linear-to-t to-transparent w-full text-white flex flex-col items-start gap-1'>
        <span className='font-semibold text-white'>
          <span>{user.name}</span>
          {profile && <span>{`, ${calculateAge(profile.dateOfBirth)}`}</span>}
        </span>
        <span className='text-sm'>{profile && profile.city}</span>
      </div>
    </Card>
  );
}
