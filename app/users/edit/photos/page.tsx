import { getAuthUserId } from '@/actions/auth-actions';
import {
  getUserByUserId,
  getUserPhotosByUserId,
} from '@/actions/users-actions';
import { CardDescription } from '@/components/ui/card';
import DeleteButton from '@/components/user/photos/delete-button';
import StarButton from '@/components/user/photos/star-button';
import UploadImage from '@/components/user/photos/upload-image';
import Image from 'next/image';

export default async function UpdatePhotosMemberPage() {
  const id = await getAuthUserId();
  const user = await getUserByUserId(id);
  if (!user) {
    return null;
  }
  const photos = await getUserPhotosByUserId(id);
  return (
    <div className='h-[80vh]'>
      <div className='px-4 py-3  text-lg font-semibold text-purple-500  border-b border-gray-300'>
        UpdatePhotos
      </div>
      <CardDescription className='p-5 leading-8 text-gray-600'>
        <div className='flex items-center justify-start gap-3'>
          <UploadImage />
        </div>
        <div className='flex items-center  gap-3'>
          {photos
            ?.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
            ?.sort((a, b) => (b.isMain ? 1 : 0) - (a.isMain ? 1 : 0))
            .map((photo) => (
              <div key={photo.id} className='relative'>
                <Image
                  src={photo.url || '/images/user.png'}
                  alt={'member photo'}
                  width={150}
                  height={150}
                  className='object-cover rounded-md aspect-square'
                />
                <StarButton photo={photo} />
                <DeleteButton url={photo.url} id={photo.id} />
              </div>
            ))}
        </div>
      </CardDescription>
    </div>
  );
}
