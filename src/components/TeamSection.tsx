import { Check, Cpu, Disc, Layers, Maximize2, Terminal, X } from 'lucide-react';
import { useState } from 'react';
import { TEAM_MEMBERS, TeamMember } from '../data/pemdasData';

const ISO_SCREENSHOT_PATH = '/assets/aistudio/image_13edcdd2.png';

function MemberPortrait({ member, size = 'md' }: { member: TeamMember; size?: 'lg' | 'md' }) {
  const [hasError, setHasError] = useState(false);

  const initials = member.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('.');

  const dimensionClasses =
    size === 'lg'
      ? 'h-20 w-20 sm:h-28 sm:w-28 rounded-2xl'
      : 'h-16 w-16 sm:h-20 sm:w-20 rounded-xl';

  if (!member.avatar || hasError) {
    return (
      <div
        className={`${dimensionClasses} flex shrink-0 flex-col items-center justify-center border border-emerald-700/20 bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-800`}
        aria-label={member.name}
      >
        <Cpu className="mb-1 h-5 w-5 text-emerald-700" />
        <span className="text-xs font-bold">{initials}</span>
      </div>
    );
  }

  return (
    <div
      className={`${dimensionClasses} shrink-0 overflow-hidden border border-emerald-950/12 bg-emerald-600`}
    >
      <img
        src={member.avatar}
        alt={member.name}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export default function TeamSection() {
  const leadMember = TEAM_MEMBERS[0];
  const coreEngineers = TEAM_MEMBERS.slice(1);
  const [isoZoomOpen, setIsoZoomOpen] = useState(false);
  const [isoImgError, setIsoImgError] = useState(false);

  return (
    <section id="team" className="border-b border-emerald-950/10 bg-[#F7FBF8] py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold text-emerald-800">
              فريق التطوير والهندسة
            </p>
            <h2 className="text-balance text-2xl font-bold text-[#0F1D16] sm:text-4xl">
              العقول التي بنت <span className="text-emerald-700">PEMDAS OS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475B50]">
            توزيع هندسي متكامل يمتد من نواة Linux وبناء حزمة الـ ISO، مروراً بجسر التعريفات، وصولاً إلى واجهة المستخدم العربية.
          </p>
        </div>

        {/* Featured Team Leader Card (Asymmetric Bento Layout) */}
        <article className="mb-6 rounded-2xl border border-emerald-950/12 bg-white p-5 sm:p-8">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-5 flex items-start gap-4 sm:mb-6 sm:items-center">
                <MemberPortrait member={leadMember} size="lg" />
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-emerald-800">
                    <span className="font-mono font-semibold tabular-nums">{leadMember.index}.</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadMember.domainLabel}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F1D16] sm:text-3xl">
                    {leadMember.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-700 sm:text-sm">
                    {leadMember.roleTitle}
                  </p>
                </div>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-[#475B50] sm:mb-6 sm:text-base">
                {leadMember.summary}
              </p>

              <ul className="space-y-2.5">
                {leadMember.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F1D16]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Domain Blueprint Visual: Terminal, ISO & Configurations */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-xl border border-emerald-950/15 bg-[#082417] p-4 text-white sm:p-5">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs text-emerald-300">
                    pemdas-build · iso-pipeline
                  </span>
                  <Terminal className="h-4 w-4 text-emerald-400" />
                </div>
                <div
                  className="space-y-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-emerald-100/90 sm:text-xs"
                  dir="ltr"
                >
                  <p className="whitespace-nowrap">
                    <span className="text-emerald-400">$</span> ./build-iso --base ubuntu-lts
                  </p>
                  <p className="whitespace-nowrap text-emerald-200/75">
                    [ok] Applying pemdas.sys configurations
                  </p>
                  <p className="whitespace-nowrap text-emerald-200/75">
                    [ok] Mounting Arabic PEMDAS Terminal
                  </p>
                  <p className="whitespace-nowrap text-emerald-200/75">
                    [ok] Linking core scheduler implementations
                  </p>
                  <p className="whitespace-nowrap text-emerald-300">
                    &gt; Output: pemdas-os.iso (6.04 GB)
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/10 pt-3 font-mono text-[11px] text-emerald-300/90">
                  {leadMember.stackKeywords.map((kw, idx) => (
                    <span key={kw}>
                      {kw}
                      {idx < leadMember.stackKeywords.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Two Core Engineers Split */}
        <div className="mb-6 grid gap-6 md:grid-cols-2">
          {coreEngineers.map((member, idx) => (
            <article
              key={member.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-emerald-950/12 bg-white p-5 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3.5 sm:items-center sm:gap-4">
                    <MemberPortrait member={member} size="md" />
                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-emerald-800">
                        <span className="font-mono font-semibold tabular-nums">{member.index}.</span>
                        <span aria-hidden="true">·</span>
                        <span>{member.domainLabel}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0F1D16] sm:text-2xl">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-emerald-700 sm:text-sm">
                        {member.roleTitle}
                      </p>
                    </div>
                  </div>
                  {idx === 0 ? (
                    <Cpu className="mt-1 hidden h-5 w-5 shrink-0 text-emerald-700 sm:block" />
                  ) : (
                    <Layers className="mt-1 hidden h-5 w-5 shrink-0 text-emerald-700 sm:block" />
                  )}
                </div>

                <p className="mb-5 text-sm leading-relaxed text-[#475B50] sm:mb-6">
                  {member.summary}
                </p>

                <ul className="mb-6 space-y-2">
                  {member.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F1D16]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean architectural footer line without pills */}
              <div className="border-t border-emerald-950/10 pt-4 font-mono text-xs text-[#475B50]" dir="ltr">
                {member.stackKeywords.join(' · ')}
              </div>
            </article>
          ))}
        </div>

        {/* Final ISO Artifact Proof Card */}
        <article className="rounded-2xl border border-emerald-950/12 bg-white p-5 sm:p-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <Disc className="h-4 w-4 shrink-0" />
                <span>مخرج البناء النهائي للنظام</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#0F1D16] sm:text-2xl">
                صورة الإقلاع النهائية{' '}
                <span className="font-mono text-emerald-700" dir="ltr">
                  pemdas-os.iso
                </span>
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-[#475B50]">
                الحزمة النهائية القابلة للتثبيت والتشغيل المباشر التي تم تجميعها وبناؤها بقيادة محمد علاء خلف بعد دمج نواة Linux وتوزيعة Ubuntu، جسر التعريفات، والواجهة العربية الكاملة.
              </p>

              <dl className="grid grid-cols-2 gap-4 border-t border-emerald-950/10 pt-4 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[#475B50]">اسم الملف</dt>
                  <dd className="mt-1 font-mono text-xs font-bold text-[#0F1D16] sm:text-sm" dir="ltr">
                    pemdas-os.iso
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#475B50]">الحجم الإجمالي</dt>
                  <dd className="mt-1 font-mono text-xs font-bold text-emerald-800 tabular-nums sm:text-sm" dir="ltr">
                    6.04 GB
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-[#475B50]">الحجم بالبايت</dt>
                  <dd className="mt-1 font-mono text-xs font-semibold text-[#0F1D16] tabular-nums" dir="ltr">
                    6,489,374,720 bytes
                  </dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-5">
              <button
                type="button"
                onClick={() => setIsoZoomOpen(true)}
                className="group relative mx-auto block w-full max-w-[340px] overflow-hidden rounded-xl border border-emerald-950/15 bg-[#F7FBF8] p-2 text-right transition-colors hover:border-emerald-700/50 focus-visible:outline-2 focus-visible:outline-emerald-700"
                aria-label="تكبير صورة خصائص ملف pemdas-os.iso"
              >
                {isoImgError ? (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-lg bg-emerald-950 p-6 text-center text-white">
                    <Disc className="mb-2 h-8 w-8 text-emerald-300" />
                    <p className="font-mono text-xs font-bold">pemdas-os.iso · 6.04 GB</p>
                  </div>
                ) : (
                  <img
                    src={ISO_SCREENSHOT_PATH}
                    alt="خصائص ملف الإيزو النهائي pemdas-os.iso بحجم 6.04 جيجابايت"
                    referrerPolicy="no-referrer"
                    onError={() => setIsoImgError(true)}
                    className="mx-auto max-h-[300px] w-auto rounded-lg object-contain"
                  />
                )}
                <div className="mt-2 flex items-center justify-between px-1 text-xs font-medium text-[#475B50] group-hover:text-emerald-800">
                  <span>خصائص ملف الإيزو الفعلي</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <span>تكبير</span>
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* ISO Screenshot Modal */}
      {isoZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-4"
          onClick={() => setIsoZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="iso-modal-title"
        >
          <div
            className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-emerald-950/15 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-emerald-950/10 px-4 py-3 sm:px-5 sm:py-4">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-800" dir="ltr">
                  pemdas-os.iso · 6.04 GB
                </p>
                <h3 id="iso-modal-title" className="text-base font-bold text-[#0F1D16]">
                  ملف الإقلاع النهائي للنظام
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsoZoomOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-950/15 text-[#0F1D16] hover:bg-emerald-50"
                aria-label="إغلاق نافذة صورة الإيزو"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#F7FBF8] p-4">
              {!isoImgError && (
                <img
                  src={ISO_SCREENSHOT_PATH}
                  alt="خصائص ملف الإيزو النهائي pemdas-os.iso"
                  referrerPolicy="no-referrer"
                  className="mx-auto w-full rounded-lg border border-emerald-950/10 object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
