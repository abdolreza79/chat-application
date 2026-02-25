import { getMainPhotoByUserId } from '@/actions/photo-actions';
import { getProfileByUserId } from '@/actions/profile-actions';
import { getUserPhotosByUserId } from '@/actions/users-actions';
import { Profile, User } from '@/app/generated/prisma/client';
import { auth } from '@/auth';
import { calculateAge } from '@/lib/utils';
import Image from 'next/image';

export default async function NavProfileHeader({user,image}:{user:User;image:string}) {
  const session = await auth();
  const profile = await getProfileByUserId(user.id );
  const mainPhoto = await getMainPhotoByUserId(user.id);

  return (
    <>
      <div className='w-44 h-44 rounded-full overflow-hidden mx-auto'>
        <Image
          src={image || '/images/user.png'}
          alt='user-image'
          width={110}
          height={0}
          className='w-full object-cover h-full'
        />
      </div>
      <span className='text-lg font-semibold'>
        <span>{user?.name}</span>
        {profile && <span> , {calculateAge(profile.dateOfBirth)}</span>}
      </span>
      {profile && (
        <span className='text-center text-sm italic'>
          {profile?.city},{profile?.country}
        </span>
      )}
    </>
  );
}
