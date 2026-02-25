'use client';
import { toggleSelectMainPhoto } from '@/actions/photo-actions';
import { Photo } from '@/app/generated/prisma/client';
import { cn } from '@/lib/utils';
import { Loader, Loader2, Star } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

export default function starButton({ photo }: { photo: Photo }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { data: session, update } = useSession();
  const clickHandler = () => {
    startTransition(async () => {
      await toggleSelectMainPhoto(photo.id);
      const newSession = {
        ...session,
        user: { ...session!.user, image: photo.url },
      };
      await update(newSession);
      router.refresh();
      toast.success('Photo selected successfully!');
    });
  };
  return (
    <div className='absolute top-2 right-2'>
      {!isPending ? (
        <Star
          className={cn('size-5 cursor-pointer', {
            'fill-yellow-500': photo.isMain,
            'text-gray-500 fill-white': !photo.isMain,
          })}
          onClick={clickHandler}
        />
      ) : (
        <Loader2 className='size-5 animate-spin text-yellow-400' />
      )}
    </div>
  );
}
