import { auth, signOut } from '@/auth';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { UserAvatar } from './user-avatar';
import { getMainPhotoByUserId } from '@/actions/photo-actions';

const UserMenu = async () => {
  const session = await auth();
  if (!session?.user) {
    return null;
  }
//  const mainPhoto = await getMainPhotoByUserId(session.user.id as string);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className='size-10 rounded-full'>
        <Button className='rounded-full bg-white'>
          <UserAvatar photo={session.user.image || '/images/user.png'} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{session.user.name}</DropdownMenuLabel>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuItem>
          <Link href={`/users/edit`}>Edit Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem className='w-full'>
          <form
            action={async () => {
              'use server';
              await signOut({ redirectTo: '/' });
            }}
            className='flex-auto'
          >
            <Button className='bg-red-500 rounded-sm text-white h-7 w-full'>
              Sign out
            </Button>
          </form>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
