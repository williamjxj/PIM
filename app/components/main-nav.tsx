'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const routes = [
  { path: '/', label: 'Home' },
  { path: '/r2-gallery', label: 'Gallery' },
  { path: '/translator', label: 'Translator' },
  { path: '/social', label: 'Social Hub' },
  { path: '/calendar', label: 'Calendar' },
  { path: '/finance', label: 'Finance' },
  { path: '/news', label: 'News' },
  { path: '/media', label: 'Media' },
  { path: '/map', label: 'Address Map' },
  { path: '/supabase', label: 'Supabase' },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center space-x-4 lg:space-x-6">
      {routes.map((route) => (
        <Link
          key={route.path}
          href={route.path}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            pathname === route.path
              ? 'text-foreground'
              : 'text-muted-foreground'
          )}
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
}