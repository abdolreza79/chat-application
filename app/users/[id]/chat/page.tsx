import { getUserByUserId } from '@/actions/users-actions';
import { CardDescription } from '@/components/ui/card';
import { notFound } from 'next/navigation';

export default async function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await getUserByUserId(id);
  if (!member) {
    return null;
  }
  return (
    <div className='h-[80vh]'>
      <div className='px-4 py-3  text-lg font-semibold text-purple-500 border-b border-gray-300'>
        Chat
      </div>
      <CardDescription className='p-5 leading-8 text-gray-600'>
        Chat
      </CardDescription>
    </div>
  );
}
