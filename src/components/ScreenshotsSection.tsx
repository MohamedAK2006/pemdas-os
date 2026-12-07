import { ArrowUpLeft, Check, Monitor, X } from 'lucide-react';
import { useState } from 'react';
import {
  ScreenshotCategory,
  SYSTEM_SCREENSHOTS,
  SystemScreenshot,
} from '../data/pemdasData';

interface ScreenshotsSectionProps {
  onWatchTimestamp: (timestamp: number) => void;
}

const FILTER_OPTIONS: { id: ScreenshotCategory; label: string }[] = [
  { id: 'all', label: 'جميع اللقطات (10)' },
  { id: 'interface', label: 'الواجهة والتخصيص' },
  { id: 'system', label: 'إدارة النظام والطرفية' },
  { id: 'apps', label: 'التطبيقات المدمجة' },
];

function ResilientScreenshot({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-900 to-emerald-950 p-6 text-center text-white">
        <Monitor className="mb-2 h-8 w-8 text-emerald-300" />
        <p className="text-sm font-semibold">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function ScreenshotsSection({
  onWatchTimestamp,
}: ScreenshotsSectionProps) {
  const [filter, setFilter] = useState<ScreenshotCategory>('all');
  const [activeShot, setActiveShot] = useState<SystemScreenshot | null>(null);

  const visibleShots =
    filter === 'all'
      ? SYSTEM_SCREENSHOTS
      : SYSTEM_SCREENSHOTS.filter((s) => s.category === filter);

  return (
    <section id="screenshots" className="border-b border-emerald-950/10 bg-[#F7FBF8] py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold text-emerald-800">
              لقطات حقيقية من عرض النظام
            </p>
            <h2 className="text-balance text-2xl font-bold text-[#0F1D16] sm:text-4xl">
              جولة تفصيلية داخل <span className="text-emerald-700">PEMDAS OS</span>
            </h2>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-emerald-950/10 bg-white p-1.5 sm:flex-wrap sm:overflow-visible"
            role="tablist"
            aria-label="تصنيف لقطات النظام"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={filter === option.id}
                onClick={() => setFilter(option.id)}
                className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  filter === option.id
                    ? 'bg-emerald-700 text-white'
                    : 'text-[#475B50] hover:text-[#0F1D16]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Screenshots Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleShots.map((shot, idx) => (
            <article
              key={shot.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-emerald-950/12 bg-white transition-colors hover:border-emerald-700/40 ${
                idx === 0 && filter === 'all' ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveShot(shot)}
                className={`relative block overflow-hidden bg-[#082417] text-right focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                  idx === 0 && filter === 'all' ? 'lg:col-span-7 lg:h-full' : 'aspect-video w-full'
                }`}
              >
                <ResilientScreenshot
                  src={shot.imagePath}
                  alt={shot.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div
                className={`flex flex-col justify-between p-6 ${
                  idx === 0 && filter === 'all' ? 'lg:col-span-5 lg:p-8' : ''
                }`}
              >
                <div>
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-[#475B50]">
                    <span className="text-emerald-800">{shot.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums" dir="ltr">
                      {shot.formattedTime}
                    </span>
                  </div>

                  <h3 className="mb-2.5 text-xl font-bold text-[#0F1D16]">
                    {shot.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-[#475B50]">
                    {shot.summary}
                  </p>

                  <ul className="mb-6 space-y-2">
                    {shot.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2 text-xs text-[#0F1D16]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-950/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveShot(shot)}
                    className="whitespace-nowrap shrink-0 text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    تكبير اللقطة والشرح
                  </button>
                  <button
                    type="button"
                    onClick={() => onWatchTimestamp(shot.timestamp)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-emerald-950/15 bg-[#F7FBF8] px-3 py-1.5 text-xs font-semibold text-[#0F1D16] transition-colors hover:border-emerald-700 hover:text-emerald-800"
                  >
                    <span>شاهد في الفيديو</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Screenshot Detail Modal */}
      {activeShot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2.5 backdrop-blur-xs sm:p-4"
          onClick={() => setActiveShot(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-shot-title"
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-emerald-950/15 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-emerald-950/10 px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-emerald-800">
                  {activeShot.categoryLabel} · {activeShot.formattedTime}
                </p>
                <h3 id="modal-shot-title" className="truncate text-base font-bold text-[#0F1D16] sm:text-lg">
                  {activeShot.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-950/15 text-[#0F1D16] hover:bg-emerald-50"
                aria-label="إغلاق النافذة"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-[#082417]">
              <ResilientScreenshot
                src={activeShot.imagePath}
                alt={activeShot.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-4 sm:p-6">
              <p className="mb-4 text-sm leading-relaxed text-[#475B50]">
                {activeShot.summary}
              </p>
              <div className="mb-6 grid gap-2 sm:grid-cols-3">
                {activeShot.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-start gap-2 rounded-xl border border-emerald-950/10 bg-[#F7FBF8] p-3 text-xs text-[#0F1D16]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end sm:gap-3">
                <button
                  type="button"
                  onClick={() => setActiveShot(null)}
                  className="min-h-[44px] rounded-lg border border-emerald-950/15 px-4 py-2 text-xs font-semibold text-[#475B50] hover:text-[#0F1D16]"
                >
                  إغلاق
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const ts = activeShot.timestamp;
                    setActiveShot(null);
                    onWatchTimestamp(ts);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <span>انتقل لهذه اللحظة في الفيديو</span>
                  <ArrowUpLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
