import { useEffect, useState } from 'react';
import { Play, Square, X } from 'lucide-react';
import { WorkItem } from '../data/portfolioData';
import { acousticPlayer } from '../utils/audioPreview';

interface WorkModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function WorkModal({ work, onClose }: WorkModalProps) {
  const [playingTrack, setPlayingTrack] = useState<string | null>(acousticPlayer.getPlayingTrack());

  useEffect(() => {
    acousticPlayer.subscribe((track) => {
      setPlayingTrack(track);
    });
  }, []);

  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  const isPlaying = work.audioTrackId && playingTrack === work.audioTrackId;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-work-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040C18]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#0A1931] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0A1931]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <span className="tabular-nums text-[#D99B26]">{work.index}</span>
            <span aria-hidden="true">·</span>
            <span>{work.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{work.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail karya"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-white/15 px-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span>Tutup</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Media Visual */}
        {work.image && (
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#071324]">
            <img
              src={work.image}
              alt={work.imageAlt ?? work.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-5 sm:p-8">
          <h3 id="modal-work-title" className="font-display text-2xl font-bold text-white sm:text-3xl">
            {work.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#D99B26]">
            {work.role} <span aria-hidden="true">·</span> {work.durationOrFormat}
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-200">
            {work.summary}
          </p>

          <div className="mt-6 rounded-lg border border-white/10 bg-[#071324] p-4 sm:p-5">
            <p className="font-mono text-xs text-slate-400">Catatan Proses Kreatif</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              {work.directorNote}
            </p>
          </div>

          {/* Lyrics excerpt + audio control if song */}
          {work.lyricsExcerpt && (
            <div className="mt-6 rounded-lg border border-white/10 bg-[#0D213F] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-[#D99B26]">Penggalan Lirik</p>
                {work.audioTrackId && (
                  <button
                    type="button"
                    onClick={() => acousticPlayer.toggle(work.audioTrackId!)}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                      isPlaying
                        ? 'bg-[#D99B26] text-[#081529]'
                        : 'bg-white text-[#081529] hover:bg-[#D99B26]'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Hentikan Pratinjau Akor</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Putar Pratinjau Akor</span>
                      </>
                    )}
                  </button>
                )}
              </div>
              <blockquote className="mt-4 space-y-1.5 text-sm italic leading-relaxed text-slate-200 sm:text-base">
                {work.lyricsExcerpt.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </blockquote>
            </div>
          )}

          {/* Credits Table */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
            {work.credits.map((credit) => (
              <div key={credit.label}>
                <p className="font-mono text-xs text-slate-400">{credit.label}</p>
                <p className="mt-1 text-sm font-medium text-slate-100">{credit.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
