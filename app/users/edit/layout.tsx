import { getUserById } from '@/actions/auth-actions';
import { auth } from '@/auth';
import { Card } from '@/components/ui/card';
import UserSidebar from '@/components/user/user-sidebar';

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const user = await getUserById(session!.user!.id as string);
  const basePath = `/users/edit`;
  const navLinks = [
    { name: 'Edit Profile', href: `${basePath}` },
    { name: 'Update Photos', href: `${basePath}/photos` },
  ];
  return (
    <div className='grid grid-cols-12 h-[80vh] gap-4'>
      <div className='col-span-3 h-full  shadow-2xl shadow-gray-400'>
        <UserSidebar navLinks={navLinks}  user={user! } image={session!.user!.image as string}/>
      </div>
      <Card className='col-span-9 h-[80vh] p-0  shadow-2xl shadow-gray-400 overflow-y-auto'>
        {children}
      </Card>
    </div>
  );
}
