import { getProfileByUserId } from '@/actions/profile-actions';
import { CardDescription } from '@/components/ui/card';

const MemberDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const profile = await getProfileByUserId(id);
  return (
    <div className='h-[80vh]'>
      <div className='px-4 py-3  text-lg font-semibold text-purple-500  border-b border-gray-300'>
        Profile
      </div>
      <CardDescription className='p-5 leading-8 text-gray-600'>
        {profile?.description || 'No description'}
      </CardDescription>
    </div>
  );
};

export default MemberDetailPage;
