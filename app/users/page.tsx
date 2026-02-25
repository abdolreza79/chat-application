import { getUsers } from '@/actions/users-actions';
import UserCard from '@/components/user/user-card';

const UsersPage = async () => {
  const users = await getUsers();

  if (!users) {
    return (
      <section className='text-3xl font-semibold text-gray-500'>
        No users found
      </section>
    );
  }
  if (users.length === 0) {
    return (
      <section className='text-3xl font-semibold text-gray-500'>
        No users
      </section>
    );
  }
  return (
    <section className='flex items-center flex-wrap gap-8'>
      {users.map((user) => {
        return (
          <div key={user.id}>
            <UserCard user={user} />
          </div>
        );
      })}
    </section>
  );
};

export default UsersPage;
