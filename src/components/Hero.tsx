import { useState } from 'react';
import { ArrowDownRight, Film } from 'lucide-react';
import { PROFILE, WorkCategory } from '../data/portfolioData';

interface HeroProps {
  onSelectWorkCategory: (category: WorkCategory) => void;
}

const INDEX_DISCIPLINES: {
  num: string;
  title: string;
  note: string;
  targetId: string;
  filter?: WorkCategory;
}[] = [
  {
    num: '01',
    title: 'Film Pendek',
    note: 'Penyutradaraan & Naskah',
    targetId: 'karya',
    filter: 'film',
  },
  {
    num: '02',
    title: 'Menulis Lagu',
    note: 'Lirik & Komposisi Akustik',
    targetId: 'karya',
    filter: 'lagu',
  },
  {
    num: '03',
    title: 'Menggambar',
    note: 'Sketsa Tinta & Storyboard',
    targetId: 'keahlian',
  },
  {
    num: '04',
    title: 'Pentas Teater',
    note: 'Ruang Panggung & Cahaya',
    targetId: 'karya',
    filter: 'teater',
  },
];

export function Hero({ onSelectWorkCategory }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const handleIndexClick = (targetId: string, filter?: WorkCategory) => {
    if (filter) {
      onSelectWorkCategory(filter);
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="pembuka"
      className="relative overflow-hidden bg-[#081529] text-white"
    >
      {/* Subtle experimental architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16 lg:pb-12">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="font-mono text-xs tracking-wide text-slate-300">
                Humas dan Komunikasi Digital <span aria-hidden="true">·</span> Universitas Negeri Jakarta
              </p>

              <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.65rem,6vw,4.5rem)] leading-[0.98] font-bold tracking-tight text-white [text-wrap:balance]">
                Surya Ramadan
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed font-medium text-slate-200 sm:text-xl">
                Menulis lagu, menggambar sketsa, dan menyutradarai film serta pentas teater—menjelajahi cara baru bercerita di persimpangan komunikasi digital dan seni.
              </p>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                Halo, saya Surya. Sebagai mahasiswa Humas dan Komunikasi Digital UNJ, saya terbiasa merancang narasi yang akrab dengan publik sekaligus eksperimental dalam bentuk visual, bunyi, dan panggung.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2 sm:mt-10">
              <a
                href="#karya"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D99B26] px-6 py-3 text-sm font-semibold text-[#081529] transition-colors duration-150 hover:bg-[#e5aa36] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Jelajahi Karya</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#tentang"
                className="inline-flex min-h-[44px] items-center rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-white/45 hover:bg-white/5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
              >
                Tentang Saya
              </a>
            </div>
          </div>

          {/* Right Column: Editorial portrait frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/15 bg-[#0E2240] lg:h-full lg:min-h-[440px]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitImage}
                  alt="Potret editorial Surya Ramadan mengenakan jaket biru dongker dengan buku sketsa di tangan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F264A] to-[#071224] p-6 text-center">
                  <Film className="mb-3 h-8 w-8 text-[#D99B26]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">Surya Ramadan</p>
                  <p className="mt-1 text-xs text-slate-300">Humas & Komunikasi Digital UNJ</p>
                </div>
              )}

              {/* Measured bottom gradient scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061020]/90 via-[#061020]/40 to-transparent p-5 pt-16">
                <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-3">
                  <p className="text-xs font-medium text-slate-200">
                    Potret Studio · Jakarta
                  </p>
                  <p className="font-mono text-xs tabular-nums text-slate-300">
                    06°11&apos;S · 106°52&apos;E
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column editorial index strip below split */}
        <div className="mt-10 grid grid-cols-2 border-t border-b border-white/15 lg:grid-cols-4">
          {INDEX_DISCIPLINES.map((item, idx) => (
            <button
              key={item.num}
              type="button"
              onClick={() => handleIndexClick(item.targetId, item.filter)}
              className={`group flex min-h-[76px] flex-col justify-between p-4 text-left transition-colors duration-150 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D99B26] ${
                idx % 2 === 0 ? 'border-r border-white/15' : 'lg:border-r lg:border-white/15'
              } ${idx < 2 ? 'border-b border-white/15 lg:border-b-0' : ''} ${
                idx === 3 ? 'lg:border-r-0' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-[#D99B26]">{item.num}</span>
                <span className="text-xs text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white">
                  →
                </span>
              </div>
              <div className="mt-2">
                <p className="font-display text-sm font-semibold text-white sm:text-base">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">{item.note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Marquee Section Divider */}
      <div className="overflow-hidden border-t border-white/10 bg-[#050E1C] py-3">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs tracking-wide text-slate-300">
          <span>Menyutradarai Film</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Menulis Lagu</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Menggambar</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Pentas Teater</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Humas & Komunikasi Digital UNJ</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Menyutradarai Film</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Menulis Lagu</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Menggambar</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Pentas Teater</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
          <span>Humas & Komunikasi Digital UNJ</span>
          <span aria-hidden="true" className="text-[#D99B26]">·</span>
        </div>
      </div>
    </section>
  );
}
