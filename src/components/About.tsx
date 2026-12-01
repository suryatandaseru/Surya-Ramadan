import { useState } from 'react';
import { PenTool } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="tentang" className="bg-[#F4F6FA] py-16 text-[#081529] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#081529]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-[#1B3A6B]">01 · Tentang Saya</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#081529] sm:text-4xl [text-wrap:balance]">
              Merangkai pesan publik dan eksperimen artistik dalam satu tarikan napas.
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-600 whitespace-nowrap shrink-0">
            Jakarta Timur · UNJ
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Spread */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sketchbook Documentary Frame */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#081529]/15 bg-white">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#E6ECF5]">
                {!imgError ? (
                  <img
                    src={PROFILE.drawingImage}
                    alt="Buku sketsa tinta dan pena milik Surya Ramadan"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#081529]">
                    <PenTool className="mb-2 h-7 w-7 text-[#1B3A6B]" aria-hidden="true" />
                    <p className="font-display text-base font-semibold">Buku Sketsa Tinta</p>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-[#081529]/10 px-4 py-3 text-xs text-slate-600">
                <span>Arsip Sketsa Ruang & Panggung</span>
                <span className="font-mono tabular-nums">Tinta & Kertas</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Biography */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p className="font-medium text-[#081529]">
                Saya Surya Ramadan, mahasiswa program studi Humas dan Komunikasi Digital di Universitas Negeri Jakarta (UNJ).
              </p>
              <p>
                Di bangku kuliah, saya mempelajari bagaimana strategi komunikasi membentuk cara manusia saling memahami di era digital. Namun di luar ruang kelas, saya menemukan bahwa pesan paling jujur sering kali lahir lewat medium yang lebih puitis: selembar sketsa tinta, lirik lagu yang ditulis larut malam, atau ruang gelap studio film dan panggung teater.
              </p>
              <p>
                Bagi saya, menggambar adalah cara melihat, menulis lagu adalah cara mendengar, dan menyutradarai film maupun teater adalah cara menyatukan keduanya menjadi pengalaman yang hidup bersama penonton.
              </p>
            </div>

            {/* Clean unboxed typographic metadata strip (no pill boxes, no left accent bars) */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#081529]/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs text-slate-500">Pendidikan</p>
                <p className="font-display mt-1.5 text-base font-semibold text-[#081529]">
                  Humas & Komunikasi Digital
                </p>
                <p className="mt-0.5 text-sm text-slate-600">Universitas Negeri Jakarta</p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-500">Disiplin Utama</p>
                <p className="font-display mt-1.5 text-base font-semibold text-[#081529]">
                  Film, Lagu & Gambar
                </p>
                <p className="mt-0.5 text-sm text-slate-600">Naratif & Eksperimental</p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-500">Ruang Berkarya</p>
                <p className="font-display mt-1.5 text-base font-semibold text-[#081529]">
                  Layar & Panggung
                </p>
                <p className="mt-0.5 text-sm text-slate-600">Jakarta, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
