import { getUserById } from '@/actions/auth-actions';
import { getMainPhotoByUserId } from '@/actions/photo-actions';
import { Card } from '@/components/ui/card';
import UserSidebar from '@/components/user/user-sidebar';
import React from 'react';

export default async function layout({
  params,
  children,
}: {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
}) {
  const { id } = await params;
  const user = await getUserById(id);
  const image = await getMainPhotoByUserId(id);
  if (!user) {
    return null;
  }
  const basePath = `/users/${user.id}`;

  const navLinks = [
    { name: 'Profile', href: `${basePath}` },
    { name: 'Photos', href: `${basePath}/photos` },
    { name: 'Chat', href: `${basePath}/chat` },
  ];
  return (
    <div className='grid grid-cols-12 h-[80vh] gap-4'>
      <div className='col-span-3 h-full  shadow-2xl shadow-gray-400'>
        <UserSidebar navLinks={navLinks} user={user} image={image?.url || '/images/user.png'}/>
      </div>
      <Card className='col-span-9 h-[80vh] p-0  shadow-2xl shadow-gray-400'>
        {children}
      </Card>
    </div>
  );
}
