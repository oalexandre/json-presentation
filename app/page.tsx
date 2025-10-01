'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/slides');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0d1117]">
      <div className="text-[#39ff14] text-2xl font-mono">Redirecionando...</div>
    </div>
  );
}
