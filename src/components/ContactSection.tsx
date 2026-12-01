import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderTopic, setSenderTopic] = useState('Kolaborasi Film / Teater');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portofolio] ${senderTopic} — ${senderName || 'Pengunjung'}`);
    const body = encodeURIComponent(
      `Halo Surya,\n\n${message || 'Saya ingin berdiskusi mengenai kolaborasi kreatif.'}\n\nSalam,\n${senderName || '-'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <footer id="kontak" className="bg-[#071426] pt-16 pb-12 text-white sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 lg:grid-cols-12">
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#D99B26]">04 · Kontak & Kolaborasi</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Mari Berbincang tentang Proyek, Lagu, atau Panggung Berikutnya.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              Terbuka untuk kolaborasi film pendek, penulisan lagu, ilustrasi sketsa, pementasan teater, maupun diskusi seputar komunikasi digital dan kehumasan.
            </p>

            {/* Contact Links List */}
            <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
              {/* Email Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-mono text-xs text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-base font-semibold text-white transition-colors hover:text-[#D99B26]"
                  >
                    <Mail className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/20 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/45 hover:bg-white/5 whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Instagram Row */}
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between gap-4 py-4 transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400">Instagram</p>
                  <p className="mt-1 text-base font-semibold text-white group-hover:text-[#D99B26]">
                    @{PROFILE.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
              </a>

              {/* LinkedIn Row */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between gap-4 py-4 transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400">LinkedIn</p>
                  <p className="mt-1 text-base font-semibold text-white group-hover:text-[#D99B26]">
                    {PROFILE.linkedinLabel}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Quick Direct Message Composer (Mailto) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-white/15 bg-[#0B1E3B] p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Kirim Catatan Cepat
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Pesan akan dibuka di aplikasi email Anda menuju {PROFILE.email}.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="sender-name" className="block text-xs font-medium text-slate-300">
                    Nama Anda
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Contoh: Raka Pratama"
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#071426] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D99B26] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="sender-topic" className="block text-xs font-medium text-slate-300">
                    Topik Diskusi
                  </label>
                  <select
                    id="sender-topic"
                    value={senderTopic}
                    onChange={(e) => setSenderTopic(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-white/15 bg-[#071426] px-3.5 py-2.5 text-sm text-white focus:border-[#D99B26] focus:outline-none"
                  >
                    <option value="Kolaborasi Film / Teater">Kolaborasi Film / Teater</option>
                    <option value="Penulisan Lagu / Musik">Penulisan Lagu / Musik</option>
                    <option value="Ilustrasi / Menggambar">Ilustrasi / Menggambar</option>
                    <option value="Proyek Humas & Komunikasi Digital">Proyek Humas & Komunikasi Digital</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sender-message" className="block text-xs font-medium text-slate-300">
                    Pesan Singkat
                  </label>
                  <textarea
                    id="sender-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan singkat gagasan atau proyek yang ingin kita kerjakan bersama..."
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#071426] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D99B26] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D99B26] px-6 py-2.5 text-sm font-semibold text-[#081529] transition-colors hover:bg-[#e5aa36] whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Buka di Email</span>
                  </button>

                  {sentNotice && (
                    <span className="text-xs font-medium text-[#D99B26]">
                      Membuka draf email...
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 Surya Ramadan — Humas dan Komunikasi Digital, Universitas Negeri Jakarta.</p>
          <a
            href="#pembuka"
            className="font-mono text-slate-300 transition-colors hover:text-white whitespace-nowrap"
          >
            Kembali ke Atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
