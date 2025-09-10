'use client';
import { useState } from 'react';
import { generateWithOpenAI } from '../../../lib/openai';

export default function cover_letterPage() {
  const [input,setInput]=useState('');
  const [out,setOut]=useState('');
  const handle = async () => {
    const res = await generateWithOpenAI(input || 'Write a tailored cover letter');
    setOut(res);
  };
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-semibold mb-4">Cover Letter Generator</h2>
      <textarea className="w-full border p-2 mb-2" value={input} onChange={e=>setInput(e.target.value)} rows={6} />
      <div className="flex gap-2">
        <button onClick={handle} className="px-4 py-2 bg-blue-600 text-white rounded">Generate</button>
      </div>
      {out && <pre className="mt-4 bg-gray-100 dark:bg-gray-800 p-3 rounded">{out}</pre>}
    </div>
  );
}
