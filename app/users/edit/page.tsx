import { getAuthUserId } from '@/actions/auth-actions';
import { getProfileByUserId } from '@/actions/profile-actions';
import { CardDescription } from '@/components/ui/card';
import EditProfileForm from '@/components/user/edit-profile-form';

const EditProfilePage = async () => {
  const id = await getAuthUserId();
  const profile = await getProfileByUserId(id);
  return (
    <div className='h-[80vh]'>
      <div className='px-4 py-3  text-lg font-semibold text-purple-500 border-b border-gray-300'>
        Edit Profile
      </div>
      <CardDescription className='p-5'>
        {profile ? <EditProfileForm profile={profile} /> : <EditProfileForm />}
      </CardDescription>
    </div>
  );
};

export default EditProfilePage;
