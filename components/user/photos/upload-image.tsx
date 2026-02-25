'use client';

import { addPhotoAction, getUserPhotosByUserId } from '@/actions/users-actions';
import { UploadButton } from '@/lib/uploadthing';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

export default function UploadImage() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [_, startTransition] = useTransition();
  return (
    <UploadButton
      className=' ml-auto ut-button:bg-purple-500 ring-0 ring-offset-0'
      endpoint='imageUploader'
      onClientUploadComplete={(res) => {
        startTransition(async () => {
          const photos = await getUserPhotosByUserId(
            session!.user!.id as string,
          );

          await addPhotoAction(res[0].ufsUrl);
          const newSession = {
            ...session,
            user: { ...session!.user, image: res[0].ufsUrl },
          };
          await update(newSession);

          router.refresh();
        });
        toast.success('Uploaded Image successfully!');
      }}
      onUploadError={(error: Error) => {
        // Do something with the error.
        toast.error(error.message);
      }}
    />
  );
}
