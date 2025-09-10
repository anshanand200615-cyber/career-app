'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const links = [
    ['/','Dashboard'],
    ['/tools/resume','Resume'],
    ['/tools/cover-letter','Cover Letter'],
    ['/tools/linkedin','LinkedIn'],
    ['/tools/summarizer','Summarizer'],
    ['/tools/pdf-to-text','PDF→Text'],
    ['/tools/email','Email'],
  ];
  return (
    <aside className="w-64 bg-gray-50 dark:bg-gray-800 p-4 border-r">
      <nav className="space-y-2">
        {links.map(([href,label])=> (
          <Link key={href} href={href} className={`block px-3 py-2 rounded ${pathname===href ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
