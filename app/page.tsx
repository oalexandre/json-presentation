'use client';

import { useEffect, useState } from 'react';
import { SlidesData } from './types/slides';
import Presentation from './components/Presentation';

export default function Home() {
  const [slidesData, setSlidesData] = useState<SlidesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/data/slides.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load slides');
        return res.json();
      })
      .then(data => {
        setSlidesData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0d1117]">
        <div className="text-[#39ff14] text-2xl font-mono">Carregando apresentação...</div>
      </div>
    );
  }

  if (error || !slidesData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0d1117]">
        <div className="text-red-500 text-2xl">Erro ao carregar apresentação</div>
      </div>
    );
  }

  return <Presentation initialData={slidesData} />;
}
