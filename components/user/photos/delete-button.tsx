'use client';
import { deletePhoto } from '@/actions/photo-actions';
import { Loader, Loader2, Trash2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

interface DeleteButtonProps {
  id: string;
  url: string;
}
export default function DeleteButton({ id, url }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition();
  const { data: session, update } = useSession();
  const router = useRouter();
  const clickHandler = () => {
    startTransition(async () => {
      try {
        await deletePhoto({ id, url });
        const newSession = {
          ...session,
          user: { ...session!.user, image: '/images/user.png' },
        };
        await update(newSession);
        router.refresh();
        toast.success('Photo deleted successfully!');
      } catch (error) {
        toast.error('Something went wrong while deleting the photo');
      }
    });
  };
  return (
    <div className='absolute top-9 right-2'>
      {!isPending ? (
        <Trash2
          className='size-5 text-white cursor-pointer fill-red-500'
          onClick={clickHandler}
        />
      ) : (
        <Loader className='size-5 animate-spin text-white' />
      )}
    </div>
  );
}
