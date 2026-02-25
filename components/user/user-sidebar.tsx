import { User } from '@/app/generated/prisma/client';
import Link from 'next/link';
import { Suspense } from 'react';
import { Card, CardFooter, CardHeader } from '../ui/card';
import LoadingComponent from '../loading-component';
import { Button } from '../ui/button';
import NavLinksUser from './nav-links-user';
import NavProfileHeader from './nav-profile-header';


export default async function UserSidebar({
  navLinks,
  user,
  image,
}: {
  user:User
  navLinks: Array<{ name: string; href: string }>;
  image: string;
}) {

  return (
    <Card className='h-[80vh]'>
      <CardHeader className='flex flex-col gap-3 items-center justify-between'>
        <Suspense fallback={<LoadingComponent />}>
          <NavProfileHeader  user={user as User} image={image} />
        </Suspense>
      </CardHeader>
      <div className='h-0.5 w-3/4 border border-purple-500 mx-auto bg-gray-300 my-3'></div>
      <CardFooter className='flex flex-col justify-between items-start h-full px-2'>
        <NavLinksUser  navLinks={navLinks} />
        <Button
          asChild
          className='block w-full text-center border-2 text-purple-500 border-purple-500 bg-white'
        >
          <Link href={'/users'} className='text-lg font-semibold'>
            Go back
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
