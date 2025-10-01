'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface PresentationInfo {
  filename: string;
  name: string;
  date: string | null;
  location: string | null;
  title: string;
}

interface PresentationSelectorProps {
  currentSlide: number;
}

export default function PresentationSelector({ currentSlide }: PresentationSelectorProps) {
  const router = useRouter();
  const [presentations, setPresentations] = useState<PresentationInfo[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetch('/api/presentations')
      .then(res => res.json())
      .then(data => setPresentations(data))
      .catch(err => console.error('Error loading presentations:', err));
  }, []);

  // Só mostrar o menu na tela inicial (slide 0)
  const shouldShow = currentSlide === 0;

  const formatDate = (date: string | null) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  if (!shouldShow) return null;

  return (
    <div
      className="presentation-selector-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => {
        setIsVisible(false);
        setIsOpen(false);
      }}
    >
      <div className={`presentation-selector-trigger ${isVisible ? 'visible' : ''}`}>
        <button
          className="presentation-selector-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Selecionar apresentação"
        >
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="presentation-selector-menu">
          <div className="presentation-selector-header">
            <h3>Histórico de Apresentações</h3>
          </div>
          <div className="presentation-selector-list">
            {presentations.map((pres) => {
              // Converter filename para slug (remover .json)
              const slug = pres.filename.replace('.json', '');

              return (
                <button
                  key={pres.filename}
                  className="presentation-selector-item"
                  onClick={() => {
                    router.push(`/${slug}`);
                    setIsOpen(false);
                  }}
                >
                  <div className="presentation-item-name">{pres.name}</div>
                  {pres.date && (
                    <div className="presentation-item-date">{formatDate(pres.date)}</div>
                  )}
                  {pres.location && (
                    <div className="presentation-item-location">📍 {pres.location}</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
