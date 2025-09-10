'use client';
import Link from 'next/link';
import { DarkModeToggle } from './DarkModeToggle';

export default function Navbar(){ return (
  <div className="flex items-center justify-between p-4 border-b">
    <div className="flex items-center gap-3">
      <Link href="/"><strong>toolsforcareer.com</strong></Link>
    </div>
    <div className="flex items-center gap-3">
      <Link href="/login" className="px-2">Login</Link>
      <Link href="/signup" className="px-2">Signup</Link>
      <DarkModeToggle />
    </div>
  </div>
); }
