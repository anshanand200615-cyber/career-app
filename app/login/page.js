'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { setAuth } from '../../lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const handleLogin = () => { setAuth(true); router.push('/'); };
  return (
    <div className="max-w-sm mx-auto mt-20 space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 w-full" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="border p-2 w-full" />
      <button onClick={handleLogin} className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
    </div>
  );
}
