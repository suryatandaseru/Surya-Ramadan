import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, Square } from 'lucide-react';
import { WORKS, WorkCategory, WorkItem } from '../data/portfolioData';
import { acousticPlayer } from '../utils/audioPreview';

interface WorksGalleryProps {
  activeCategory: WorkCategory;
  onCategoryChange: (category: WorkCategory) => void;
  onSelectWork: (work: WorkItem) => void;
}

const FILTER_OPTIONS: { id: WorkCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Karya' },
  { id: 'film', label: 'Film Pendek' },
  { id: 'lagu', label: 'Lagu' },
  { id: 'teater', label: 'Pentas Teater' },
];

function EditorialMotif({ variant, title }: { variant?: WorkItem['motifVariant']; title: string }) {
  if (variant === 'cinema-slate') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#081529] p-6 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"
        />
        <div className="relative flex items-center justify-between border-b border-white/15 pb-3 font-mono text-xs text-slate-300">
          <span>ROLL 02 · TAKE 04</span>
          <span className="tabular-nums text-[#D99B26]">00:09:12:04</span>
        </div>
        <div className="relative my-auto py-4">
          <div className="mx-auto flex h-24 w-40 items-center justify-center border border-white/30">
            <div className="h-14 w-28 border border-dashed border-[#D99B26]/70" />
          </div>
          <p className="mt-3 text-center font-mono text-[11px] tracking-wider text-slate-300">
            EKSPERIMEN ESAI VISUAL
          </p>
        </div>
        <div className="relative border-t border-white/15 pt-3 font-mono text-[11px] text-slate-400">
          {title}
        </div>
      </div>
    );
  }

  if (variant === 'vinyl-wave') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#0B1E3B] p-6 text-white">
        <div className="flex items-center justify-between font-mono text-xs text-slate-300">
          <span>SIDE A · 68 BPM</span>
          <span className="text-[#D99B26]">AM9 — FMAJ7</span>
        </div>
        <div className="my-auto flex items-end justify-center gap-1.5 py-6" aria-hidden="true">
          {[28, 48, 36, 68, 52, 82, 44, 74, 56, 38, 62, 32, 46, 26].map((height, idx) => (
            <span
              key={idx}
              style={{ height: `${height}px` }}
              className={`w-1.5 rounded-full ${idx % 3 === 0 ? 'bg-[#D99B26]' : 'bg-white/60'}`}
            />
          ))}
        </div>
        <div className="border-t border-white/15 pt-3 font-mono text-[11px] text-slate-300">
          Catatan Akustik Kamar · {title}
        </div>
      </div>
    );
  }

  // stage-blueprint
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#071324] p-6 text-white">
      <div className="flex items-center justify-between font-mono text-xs text-slate-300">
        <span>DENAH PANGGUNG</span>
        <span className="text-[#D99B26]">SKALA 1:50</span>
      </div>
      <div className="relative my-auto flex items-center justify-center py-4" aria-hidden="true">
        <svg viewBox="0 0 220 120" className="h-28 w-full max-w-[220px] stroke-white/60" fill="none">
          <rect x="20" y="14" width="180" height="92" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="110" cy="56" r="28" stroke="#D99B26" strokeWidth="1.2" />
          <line x1="110" y1="14" x2="110" y2="106" strokeWidth="0.75" strokeOpacity="0.4" />
          <line x1="20" y1="56" x2="200" y2="56" strokeWidth="0.75" strokeOpacity="0.4" />
          <rect x="102" y="48" width="16" height="16" stroke="white" strokeWidth="1.2" />
        </svg>
      </div>
      <div className="border-t border-white/15 pt-3 font-mono text-[11px] text-slate-300">
        Ruang Proyeksi & Monolog · {title}
      </div>
    </div>
  );
}

export function WorksGallery({
  activeCategory,
  onCategoryChange,
  onSelectWork,
}: WorksGalleryProps) {
  const [playingTrack, setPlayingTrack] = useState<string | null>(acousticPlayer.getPlayingTrack());
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    acousticPlayer.subscribe((track) => {
      setPlayingTrack(track);
    });
  }, []);

  const filteredWorks =
    activeCategory === 'semua'
      ? WORKS
      : WORKS.filter((item) => item.category === activeCategory);

  return (
    <section id="karya" className="bg-[#F4F6FA] py-16 text-[#081529] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#081529]/15 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-[#1B3A6B]">03 · Karya Pilihan</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#081529] sm:text-4xl [text-wrap:balance]">
              Film Pendek, Lagu, dan Pentas Teater.
            </h2>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="group"
            aria-label="Filter kategori karya"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E4E9F2] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onCategoryChange(option.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081529] ${
                    isSelected
                      ? 'bg-[#081529] text-white'
                      : 'text-slate-700 hover:text-[#081529]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Works Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {filteredWorks.map((work) => {
            const isWide = activeCategory === 'semua' && work.featured;
            const colSpanClass = isWide ? 'lg:col-span-6' : 'lg:col-span-4';
            const isPlaying = work.audioTrackId && playingTrack === work.audioTrackId;

            return (
              <article
                key={work.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-[#081529]/15 bg-white transition-colors duration-150 hover:border-[#081529]/45 ${colSpanClass}`}
              >
                <div>
                  {/* Visual Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectWork(work)}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#081529] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D99B26]"
                    aria-label={`Lihat detail karya ${work.title}`}
                  >
                    {work.image && !imgErrors[work.id] ? (
                      <img
                        src={work.image}
                        alt={work.imageAlt ?? work.title}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((prev) => ({ ...prev, [work.id]: true }))}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <EditorialMotif variant={work.motifVariant} title={work.title} />
                    )}
                  </button>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    {/* Clean unboxed metadata kicker (zero pill boxes) */}
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600">
                      <span className="tabular-nums font-medium text-[#1B3A6B]">{work.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{work.year}</span>
                    </div>

                    <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[#081529] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onSelectWork(work)}
                        className="text-left transition-colors hover:text-[#1B3A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081529]"
                      >
                        {work.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {work.role} <span aria-hidden="true">·</span> {work.durationOrFormat}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {work.summary}
                    </p>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#081529]/10 px-5 py-3.5 sm:px-6">
                  {work.audioTrackId ? (
                    <button
                      type="button"
                      onClick={() => acousticPlayer.toggle(work.audioTrackId!)}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isPlaying
                          ? 'bg-[#D99B26] text-[#081529]'
                          : 'bg-[#081529] text-white hover:bg-[#142D54]'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          <span>Hentikan Nada</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          <span>Dengar Akor</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="font-mono text-xs text-slate-500">
                      Arsip {work.categoryLabel}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectWork(work)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#081529] transition-colors hover:text-[#1B3A6B] whitespace-nowrap shrink-0"
                  >
                    <span>Detail Karya</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
