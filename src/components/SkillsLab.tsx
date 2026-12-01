import { useEffect, useState } from 'react';
import { Clapperboard, Grid, Music, PenTool, Play, Square } from 'lucide-react';
import { SKILLS, SkillDiscipline } from '../data/portfolioData';
import { acousticPlayer } from '../utils/audioPreview';

export function SkillsLab() {
  const [activeId, setActiveId] = useState<SkillDiscipline['id']>('menyutradarai-film');
  const [aspectMode, setAspectMode] = useState<'16:9' | '2.39:1'>('16:9');
  const [showSketchGrid, setShowSketchGrid] = useState<boolean>(true);
  const [playingTrack, setPlayingTrack] = useState<string | null>(acousticPlayer.getPlayingTrack());
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    acousticPlayer.subscribe((track) => {
      setPlayingTrack(track);
    });
  }, []);

  const activeSkill = SKILLS.find((s) => s.id === activeId) ?? SKILLS[0];

  const renderSkillIcon = (id: SkillDiscipline['id']) => {
    if (id === 'menyutradarai-film') return <Clapperboard className="h-4 w-4" aria-hidden="true" />;
    if (id === 'menulis-lagu') return <Music className="h-4 w-4" aria-hidden="true" />;
    return <PenTool className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <section id="keahlian" className="bg-[#0A1931] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-[#D99B26]">02 · Keahlian</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Tiga Medium Utama dalam Laboratorium Kreatif.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-300">
            Pilih setiap disiplin di bawah ini untuk melihat pendekatan proses serta mencoba eksperimen interaktifnya.
          </p>
        </div>

        {/* Interactive Discipline Selector Tabs */}
        <div
          role="tablist"
          aria-label="Daftar keahlian Surya Ramadan"
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {SKILLS.map((skill) => {
            const isActive = skill.id === activeId;
            return (
              <button
                key={skill.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(skill.id)}
                className={`flex min-h-[56px] items-center justify-between rounded-lg border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
                  isActive
                    ? 'border-[#D99B26] bg-[#12294D] text-white'
                    : 'border-white/15 bg-[#081427] text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#D99B26]">
                    {skill.index}
                  </span>
                  <span className="font-display text-base font-semibold whitespace-nowrap">
                    {skill.title}
                  </span>
                </div>
                <span className={isActive ? 'text-[#D99B26]' : 'text-slate-400'}>
                  {renderSkillIcon(skill.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Discipline Experimental Stage */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-xl border border-white/15 bg-[#071324] p-5 sm:p-8 lg:grid-cols-12">
          {/* Left: Media + Interactive Experiment Controls */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/15 bg-[#0E2240]">
              {!imgErrors[activeSkill.id] ? (
                <img
                  src={activeSkill.image}
                  alt={activeSkill.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, [activeSkill.id]: true }))}
                  className="h-full w-full object-cover transition-transform duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  {renderSkillIcon(activeSkill.id)}
                  <p className="font-display mt-2 text-lg font-semibold">{activeSkill.title}</p>
                </div>
              )}

              {/* Experimental Overlay 1: Cinema Letterbox for Menyutradarai Film */}
              {activeSkill.id === 'menyutradarai-film' && (
                <>
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 bg-black transition-all duration-300 ${
                      aspectMode === '2.39:1' ? 'h-[14%]' : 'h-0'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 bg-black transition-all duration-300 ${
                      aspectMode === '2.39:1' ? 'h-[14%]' : 'h-0'
                    }`}
                  />
                  <div className="pointer-events-none absolute top-3 left-3 bg-[#081529]/85 px-2.5 py-1 font-mono text-[11px] tabular-nums text-slate-200">
                    Rasio {aspectMode} · 24 fps
                  </div>
                </>
              )}

              {/* Experimental Overlay 2: Perspective Construction Grid for Menggambar */}
              {activeSkill.id === 'menggambar' && showSketchGrid && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(217,155,38,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(217,155,38,0.28)_1px,transparent_1px)] bg-[size:48px_48px]"
                >
                  <div className="absolute inset-0 border border-[#D99B26]/35" />
                  <div className="absolute top-1/2 inset-x-0 border-t border-dashed border-[#D99B26]/55" />
                  <div className="absolute left-1/2 inset-y-0 border-l border-dashed border-[#D99B26]/55" />
                </div>
              )}
            </div>

            {/* Interactive Controls specific to active skill */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              {activeSkill.id === 'menyutradarai-film' && (
                <>
                  <span className="font-mono text-xs text-slate-300">
                    Simulasi Rasio Bingkai:
                  </span>
                  <div className="flex items-center gap-1 rounded-md bg-[#0D213F] p-1">
                    {(['16:9', '2.39:1'] as const).map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => setAspectMode(ratio)}
                        className={`min-h-[36px] rounded px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap ${
                          aspectMode === ratio
                            ? 'bg-[#D99B26] font-semibold text-[#081529]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {activeSkill.id === 'menulis-lagu' && (
                <>
                  <span className="font-mono text-xs text-slate-300">
                    Progresi Akor: Dmaj7 · Bm7 · Gmaj7 · A
                  </span>
                  <button
                    type="button"
                    onClick={() => acousticPlayer.toggle('biru-dongker')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#D99B26] px-4 py-2 text-xs font-semibold text-[#081529] transition-colors hover:bg-[#e5aa36] whitespace-nowrap"
                  >
                    {playingTrack === 'biru-dongker' ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Hentikan Akor</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Putar Sketsa Akor</span>
                      </>
                    )}
                  </button>
                </>
              )}

              {activeSkill.id === 'menggambar' && (
                <>
                  <span className="font-mono text-xs text-slate-300">
                    Alat Bantu Perspektif:
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSketchGrid((prev) => !prev)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      showSketchGrid
                        ? 'border-[#D99B26] bg-[#D99B26] text-[#081529]'
                        : 'border-white/20 bg-transparent text-slate-200 hover:border-white/40'
                    }`}
                  >
                    <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{showSketchGrid ? 'Sembunyikan Kisi Perspektif' : 'Tampilkan Kisi Perspektif'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right: Editorial Process Notes */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-[#D99B26]">
                Disiplin {activeSkill.index}
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                {activeSkill.title}
              </h3>
              <p className="mt-2 text-base font-medium text-slate-200">
                {activeSkill.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeSkill.description}
              </p>

              {/* Methods list as clean editorial grid (zero pills) */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-xs text-slate-400">Fokus Pengerjaan</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeSkill.methods.map((method, i) => (
                    <div
                      key={method}
                      className="flex items-center gap-2.5 border-b border-white/10 pb-2 text-sm text-slate-200"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#D99B26]">
                        0{i + 1}
                      </span>
                      <span>{method}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-white/10 bg-[#0B1E3B] p-4">
              <p className="font-mono text-xs text-slate-400">Catatan Eksperimen</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {activeSkill.experimentalNote}
              </p>
              <p className="mt-3 font-mono text-xs text-slate-400">
                Medium: <span className="text-slate-200">{activeSkill.tools}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
