import { fetchLikedUsers } from '@/actions/like-actions';
import MemberCard from '../user/user-card';

export default async function TabContentList({
  type,
}: {
  type: 'source' | 'target' | 'mutual';
}) {
  const users = await fetchLikedUsers(type);
  if (!users.length) {
    return (
      <section className='text-3xl font-semibold text-gray-500'>
        No members found
      </section>
    );
  }
  return (
    <div className='flex items-center gap-4 flex-wrap p-3'>
      {users.map((user) => {
        return <MemberCard key={user.id} user={user} />;
      })}
    </div>
  );
}
