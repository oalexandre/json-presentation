'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error loading presentation:', error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0d1117]">
      <div className="text-center max-w-md px-4">
        <h2 className="text-red-500 text-3xl font-bold mb-4">
          Erro ao carregar apresentação
        </h2>
        <p className="text-gray-400 mb-6">
          {error.message || 'Algo deu errado ao carregar a apresentação.'}
        </p>
        <button
          onClick={reset}
          className="bg-[#39ff14] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#2de000] transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
