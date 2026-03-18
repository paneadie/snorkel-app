'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: '/',            label: 'Nearby',     icon: '📍' },
    { href: '/favourites',  label: 'Favourites', icon: '❤️' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-sky-100 bg-white">
      <div className="mx-auto flex max-w-lg">
        {links.map(({ href, label, icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                active ? 'text-sky-600' : 'text-slate-400'
              }`}
            >
              <span className="text-xl leading-none">{icon}</span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
