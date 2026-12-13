'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavBar() {
  let heading;
  const pathName = usePathname();
  switch (pathName) {
    case '/':
      heading = `hi i'm abhishek.`;
      break;
    case '/opensource':
      heading = `opensource contributions list`;
      break;
    case '/projects':
      heading = `stuffs i built`;
      break;
    case '/resume':
      heading = 'resume.';
      break;
    default:
      heading = 'not found.';
  }
  return (
    <nav
      aria-label="Main navigation"
      className="site-nav flex flex-col justify-between items-start gap-8 pb-8 sm:py-6 py-12 mt-2 max-w-[500px]"
    >
      <ul className="flex gap-x-4 flex-wrap">
        {[
          { href: '/', label: 'home' },
          { href: '/opensource', label: 'os contributions' },
          { href: '/projects', label: 'stuffs, i built' },
          { href: '/resume', label: 'resume' },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathName === href ? 'page' : undefined}
              className="text-xl tracking-tighter font-medium text-[#0199FF] underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      {pathName !== '/resume' && (
        <h1 className="font-bold sm:text-3xl text-5xl tracking-tighter ">
          {heading}
        </h1>
      )}
    </nav>
  );
}
