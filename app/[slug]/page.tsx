'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { SlidesData } from '../types/slides';
import Presentation from '../components/Presentation';

// Metadata dinâmica seria ideal, mas em Client Components usamos useEffect + document.title
// Para SSR/SSG, considerar Server Components no futuro

export default function PresentationPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [slidesData, setSlidesData] = useState<SlidesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Mapear slug para arquivo JSON
    const filename = slug === 'slides' ? 'slides.json' : `${slug}.json`;

    fetch(`/data/${filename}`)
      .then(res => {
        if (!res.ok) throw new Error(`Presentation not found: ${slug}`);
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
  }, [slug]);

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
        <div className="text-red-500 text-2xl">
          Apresentação não encontrada: {slug}
        </div>
      </div>
    );
  }

  return <Presentation initialData={slidesData} slug={slug} />;
}
