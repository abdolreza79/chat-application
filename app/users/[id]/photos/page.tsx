import LoadingComponent from '@/components/loading-component';
import UserPhoto from '@/components/user/user-photo';

import { Suspense } from 'react';

export default async function PhotosPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className='h-[80vh]'>
      <div className='px-4 py-3  text-lg font-semibold text-purple-500  border-b border-purple-300'>
        Photos
      </div>
      <Suspense fallback={<LoadingComponent />}>
        <UserPhoto id={id} />
      </Suspense>
    </div>
  );
}
