import NavLinkMember from './nav-link-user';

export default function navLinksUser({
  navLinks,
}: {
  navLinks: Array<{ name: string; href: string }>;
}) {
  return (
    <div className='flex flex-col gap-3 mt-5 pl-8'>
      {navLinks.map(({ name, href }) => (
        <NavLinkMember key={href} name={name} href={href} />
      ))}
    </div>
  );
}
