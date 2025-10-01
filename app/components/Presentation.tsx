'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { SlidesData } from '../types/slides';
import PresentationSelector from './PresentationSelector';
import './presentation.css';

interface PresentationProps {
  initialData: SlidesData;
  slug?: string;
}

export default function Presentation({ initialData }: PresentationProps) {
  const pathname = usePathname();
  const [slidesData, setSlidesData] = useState<SlidesData>(initialData);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timer, setTimer] = useState('00:00');
  const [showJsonEditor, setShowJsonEditor] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState('');
  const [showToolModal, setShowToolModal] = useState(false);
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const isNavigatingRef = useRef(false);

  const totalSlides = slidesData.slides.length;

  useEffect(() => {
    if (initialData) {
      document.title = initialData.presentation.title;
    }
  }, [initialData]);

  // Atualizar URL quando o slide mudar
  useEffect(() => {
    if (isNavigatingRef.current) {
      isNavigatingRef.current = false;
      return;
    }

    const hash = `#slide-${currentSlide + 1}`;
    if (window.location.hash !== hash) {
      window.history.pushState({ slide: currentSlide }, '', `${pathname}${hash}`);
    }
  }, [currentSlide, pathname]);

  // Detectar navegação do navegador (back/forward)
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash;
      const match = hash.match(/#slide-(\d+)/);

      if (match) {
        const slideNumber = parseInt(match[1]) - 1;
        if (slideNumber >= 0 && slideNumber < totalSlides) {
          isNavigatingRef.current = true;
          setCurrentSlide(slideNumber);
          scrollToSlide(slideNumber);
        }
      } else {
        isNavigatingRef.current = true;
        setCurrentSlide(0);
        scrollToSlide(0);
      }
    };

    window.addEventListener('popstate', handlePopState);

    // Verificar hash inicial
    const hash = window.location.hash;
    const match = hash.match(/#slide-(\d+)/);
    if (match) {
      const slideNumber = parseInt(match[1]) - 1;
      if (slideNumber >= 0 && slideNumber < totalSlides) {
        setCurrentSlide(slideNumber);
        setTimeout(() => scrollToSlide(slideNumber), 100);
      }
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, [totalSlides]);

  useEffect(() => {
    if (startTime) {
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        setTimer(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [startTime]);

  const startPresentation = () => {
    setStartTime(Date.now());
  };

  const scrollToSlide = (index: number) => {
    const slides = document.querySelectorAll('.slide');
    if (slides[index]) {
      slides[index].scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Atualizar visibilidade do ícone do canivete
    const updateSwissKnifeVisibility = () => {
      const swissKnifeIcon = document.querySelector('.swiss-knife-icon') as HTMLElement;
      const slide = slidesData.slides[currentSlide];

      if (swissKnifeIcon) {
        // Mostrar ícone se: slide é content E tem modal
        if (slide && slide.type === 'content' && slide.modal) {
          swissKnifeIcon.classList.add('visible');
        } else {
          swissKnifeIcon.classList.remove('visible');
        }
      }
    };

    // Executar imediatamente e após delay
    updateSwissKnifeVisibility();
    const timeout = setTimeout(updateSwissKnifeVisibility, 100);

    return () => clearTimeout(timeout);
  }, [currentSlide, slidesData, startTime]);

  useEffect(() => {
    // Bloquear scroll do mouse e touchpad
    const preventScroll = (e: Event) => {
      e.preventDefault();
    };

    const slideContainer = document.querySelector('.slide-container');
    if (slideContainer) {
      slideContainer.addEventListener('wheel', preventScroll, { passive: false });
      slideContainer.addEventListener('touchmove', preventScroll, { passive: false });
    }

    return () => {
      if (slideContainer) {
        slideContainer.removeEventListener('wheel', preventScroll);
        slideContainer.removeEventListener('touchmove', preventScroll);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!startTime) return;

      // Proteção contra extensões do Safari
      try {
        // Compatibilidade Safari: usar e.key e e.code
        const key = e.key;
        const code = e.code;

        // Próximo slide
        if (key === 'ArrowDown' || key === 'ArrowRight' || key === ' ' || code === 'Space') {
          e.preventDefault();
          e.stopPropagation();
          if (currentSlide < totalSlides - 1) {
            setCurrentSlide(currentSlide + 1);
            scrollToSlide(currentSlide + 1);
          }
          return;
        }

        // Slide anterior
        if (key === 'ArrowUp' || key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
            scrollToSlide(currentSlide - 1);
          }
          return;
        }

        // Primeiro slide
        if (key === 'Home') {
          e.preventDefault();
          e.stopPropagation();
          setCurrentSlide(0);
          scrollToSlide(0);
          return;
        }

        // Último slide
        if (key === 'End') {
          e.preventDefault();
          e.stopPropagation();
          setCurrentSlide(totalSlides - 1);
          scrollToSlide(totalSlides - 1);
          return;
        }

        // Fechar modais
        if (key === 'Escape') {
          e.stopPropagation();
          if (showToolModal) setShowToolModal(false);
          if (showJsonEditor) setShowJsonEditor(false);
          return;
        }
      } catch (error) {
        // Ignora erros de extensões do Safari
        console.warn('Keyboard event error (likely Safari extension):', error);
      }
    };

    // Usar capture true para pegar o evento antes das extensões
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [currentSlide, totalSlides, startTime, showToolModal, showJsonEditor]);

  const openJsonEditor = () => {
    setJsonText(JSON.stringify(slidesData, null, 2));
    setShowJsonEditor(true);
    setJsonError('');
  };

  const saveJson = () => {
    try {
      const newData = JSON.parse(jsonText);
      if (!newData.presentation || !newData.slides || !Array.isArray(newData.slides)) {
        throw new Error('JSON inválido: deve conter "presentation" e "slides" array');
      }
      setSlidesData(newData);
      document.title = newData.presentation.title;
      setCurrentSlide(0);
      setStartTime(null);
      scrollToSlide(0);
      setShowJsonEditor(false);
    } catch (error) {
      setJsonError(`Erro ao processar JSON: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    }
  };

  const downloadJson = () => {
    try {
      const jsonToDownload = JSON.parse(jsonText);
      const blob = new Blob([JSON.stringify(jsonToDownload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'slides.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setJsonError(`Erro ao processar JSON: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    }
  };

  return (
    <>
      {/* Presentation Selector */}
      <PresentationSelector currentSlide={currentSlide} />

      {/* Controls */}
      <div className={`presentation-controls ${startTime ? 'active' : ''}`}>
        <div className="timer">{timer}</div>
        <div className="slide-counter">
          Slide <span>{currentSlide + 1}</span> / <span>{totalSlides}</span>
        </div>
      </div>

      {/* Slide Container */}
      <div className="slide-container" ref={slideContainerRef}>
        {slidesData.slides.map((slide, index) => (
          <div key={index} className={`slide ${slide.type === 'cover' ? 'slide-cover' : ''} ${slide.type === 'closing' ? 'slide-end' : ''}`} data-slide={index}>

            {/* Cover Slide */}
            {slide.type === 'cover' && (
              <>
                <div className="slide-content">
                  <h1 className="cover-title">{slide.title}</h1>
                  <div className="cover-subtitle">{slide.subtitle}</div>
                  <p style={{color: '#39ff14', fontSize: '1.5rem', margin: '20px 0'}}>{slide.hook}</p>
                  <p style={{color: '#ffffff', fontSize: '1.3rem', marginBottom: '40px'}}>{slide.author}</p>
                  {!startTime && (
                    <div className="play-button" onClick={startPresentation}>
                      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  )}
                </div>
                {startTime && (
                  <div className="scroll-indicator active">
                    <div className="scroll-indicator-text">Use ↓ ou espaço</div>
                    <div className="scroll-indicator-arrow">
                      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Content Slide */}
            {slide.type === 'content' && (
              <>
                {slide.backgroundImage && (
                  <div className="slide-background" style={{backgroundImage: `linear-gradient(rgba(13,17,23,0.4), rgba(30,58,95,0.4)), url('${slide.backgroundImage}')`}}></div>
                )}

                {slide.badges && slide.badges.length > 0 && (
                  <div className="tech-stack">
                    {slide.badges.map((badge, i) => (
                      <span key={i} className={`tech-badge ${badge.class}`}>{badge.text}</span>
                    ))}
                  </div>
                )}

                {slide.insightBox && (
                  <div className="insight-box">
                    <h3>{slide.insightBox.title}</h3>
                    {slide.insightBox.items && slide.insightBox.items.map((item, i) => (
                      <div key={i} className="insight-item">{item}</div>
                    ))}
                    {slide.insightBox.text && (
                      <div className="insight-text">{slide.insightBox.text}</div>
                    )}
                  </div>
                )}

                <div className="slide-content">
                  <h1>
                    {slide.yearRange && (
                      <span className="year-badge year-range">
                        {slide.yearRange.start}<span className="year-divider">→</span>{slide.yearRange.end}
                      </span>
                    )}
                    {slide.year && !slide.yearRange && (
                      <span className="year-badge">{slide.year}</span>
                    )}
                    {' '}{slide.title}
                  </h1>

                  {slide.subtitle && <h2>{slide.subtitle}</h2>}

                  {slide.bullets && slide.bullets.length > 0 && (
                    <ul className="bullet-list">
                      {slide.bullets.map((bullet, i) => (
                        <li key={i} style={{'--i': i + 1} as React.CSSProperties}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {slide.text && <div className="slide-text">{slide.text}</div>}
                </div>

                {slide.hook && <div className="tech-hook">&quot;{slide.hook}&quot;</div>}
              </>
            )}

            {/* Tools Summary Slide */}
            {slide.type === 'tools-summary' && (
              <>
                {slide.backgroundImage && (
                  <div className="slide-background" style={{backgroundImage: `linear-gradient(rgba(13,17,23,0.7), rgba(30,58,95,0.7)), url('${slide.backgroundImage}')`}}></div>
                )}

                <div className="slide-content">
                  <h1><span className="year-badge">{slide.year}</span> {slide.title}</h1>
                  <h2>{slide.subtitle}</h2>
                  <div className="tools-summary">
                    <div className="tools-grid">
                      {slide.tools.map((tool, i) => (
                        <div key={i} className={`tool-badge ${tool.class}`}>{tool.text}</div>
                      ))}
                    </div>
                  </div>
                </div>

                {slide.hook && <div className="tech-hook">&quot;{slide.hook}&quot;</div>}
              </>
            )}

            {/* Closing Slide */}
            {slide.type === 'closing' && (
              <>
                <div className="slide-content">
                  <h1>{slide.title}</h1>
                  <h2>{slide.subtitle}</h2>
                  <div className="canivete-visual"></div>
                  {slide.bullets && slide.bullets.length > 0 && (
                    <ul className="bullet-list">
                      {slide.bullets.map((bullet, i) => (
                        <li key={i} style={{'--i': i + 1} as React.CSSProperties}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
                {slide.hook && <div className="tech-hook">&quot;{slide.hook}&quot;</div>}
              </>
            )}

            {/* Q&A Slide */}
            {slide.type === 'qna' && (
              <>
                <div className="slide-background" style={{background: 'linear-gradient(135deg, #0d1117 0%, #1e3a5f 100%)'}}></div>
                <div className="slide-content">
                  <h1>{slide.title}</h1>
                  <h2>{slide.subtitle}</h2>
                  <div style={{fontSize: '6rem', margin: '40px 0'}}>{slide.icon}</div>

                  {slide.bullets && slide.bullets.length > 0 && (
                    <ul className="bullet-list">
                      {slide.bullets.map((bullet, i) => (
                        <li key={i} style={{'--i': i + 1} as React.CSSProperties}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {slide.contacts && (
                    <div style={{marginTop: '60px', paddingTop: '30px', borderTop: '2px solid rgba(57, 255, 20, 0.3)'}}>
                      <h3 style={{color: '#39ff14', marginBottom: '20px'}}>Conecte-se</h3>
                      <div style={{display: 'flex', justifyContent: 'center', gap: '40px', alignItems: 'center', flexWrap: 'wrap'}}>
                        {slide.contacts.email && (
                          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                            <span style={{fontSize: '1.5rem'}}>📧</span>
                            <a href={`mailto:${slide.contacts.email}`} style={{color: '#00ff00', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '1.2rem'}}>{slide.contacts.email}</a>
                          </div>
                        )}
                        {slide.contacts.github && (
                          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                            <span style={{fontSize: '1.5rem'}}>🐙</span>
                            <a href={`https://${slide.contacts.github}`} target="_blank" rel="noopener noreferrer" style={{color: '#00ff00', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '1.2rem'}}>{slide.contacts.github}</a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

          </div>
        ))}
      </div>

      {/* Swiss Knife Icon (Tool Modal Trigger) */}
      <div className="swiss-knife-icon" onClick={() => {
        const slide = slidesData.slides[currentSlide];
        if (slide && slide.type === 'content' && slide.modal) {
          setShowToolModal(true);
        }
      }}></div>

      {/* Tool Modal */}
      {showToolModal && slidesData.slides[currentSlide] && slidesData.slides[currentSlide].type === 'content' && slidesData.slides[currentSlide].modal && (
        <div className="tool-modal active" onClick={(e) => e.target === e.currentTarget && setShowToolModal(false)}>
          <div className={`tool-modal-content ${slidesData.slides[currentSlide].modal.image ? 'has-image' : ''}`}>
            <button className="tool-modal-close" onClick={() => setShowToolModal(false)}>&times;</button>
            <div className="tool-modal-icon">{slidesData.slides[currentSlide].modal.icon}</div>
            <div className="tool-modal-title">{slidesData.slides[currentSlide].modal.title}</div>

            {slidesData.slides[currentSlide].modal.description && (
              <div className="tool-modal-description">{slidesData.slides[currentSlide].modal.description}</div>
            )}

            {slidesData.slides[currentSlide].modal.bullets && slidesData.slides[currentSlide].modal.bullets.length > 0 && (
              <ul className="tool-modal-bullets">
                {slidesData.slides[currentSlide].modal.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}

            {slidesData.slides[currentSlide].modal.image && (
              <div>
                <Image
                  className="tool-modal-image"
                  src={slidesData.slides[currentSlide].modal.image}
                  alt={slidesData.slides[currentSlide].modal.title}
                  width={800}
                  height={600}
                  unoptimized
                />
                {slidesData.slides[currentSlide].modal.imageCaption && (
                  <div className="tool-modal-image-caption">{slidesData.slides[currentSlide].modal.imageCaption}</div>
                )}
              </div>
            )}

            <div className="tool-modal-badge">{slidesData.slides[currentSlide].modal.badge}</div>
          </div>
        </div>
      )}

      {/* JSON Editor Trigger */}
      <div className="json-editor-trigger"></div>
      <div className="json-editor-icon" onClick={openJsonEditor}></div>

      {/* JSON Editor Modal */}
      {showJsonEditor && (
        <div className="json-editor-modal active" onClick={(e) => e.target === e.currentTarget && setShowJsonEditor(false)}>
          <div className="json-editor-content">
            <div className="json-editor-header">
              <div className="json-editor-title">📝 Editor JSON</div>
              <button className="json-editor-close" onClick={() => setShowJsonEditor(false)}>&times;</button>
            </div>
            <textarea
              className="json-editor-textarea"
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              spellCheck={false}
            />
            {jsonError && <div className="json-editor-error visible">{jsonError}</div>}
            <div className="json-editor-actions">
              <button className="json-editor-button cancel" onClick={() => setShowJsonEditor(false)}>Cancelar</button>
              <button className="json-editor-button download" onClick={downloadJson}>📥 Download</button>
              <button className="json-editor-button save" onClick={saveJson}>💾 Salvar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
