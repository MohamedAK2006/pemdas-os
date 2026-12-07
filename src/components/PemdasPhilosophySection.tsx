import { useState } from 'react';
import { INITIAL_PROCESSES, PEMDAS_TIERS, SimulatedProcess } from '../data/pemdasData';

type WorkloadPreset = 'terminal-focus' | 'browser-focus' | 'heavy-background';

const WORKLOAD_PRESETS: { id: WorkloadPreset; label: string; summary: string }[] = [
  {
    id: 'terminal-focus',
    label: 'كتابة أوامر في الطرفية',
    summary: 'الطرفية داخل الأقواس (أولوية قصوى)، وجسر التعريفات في طبقة الأسس، والشبكة والفهرسة في الخلفية.',
  },
  {
    id: 'browser-focus',
    label: 'التصفح النشط بالمتصفح',
    summary: 'يرتقي متصفح PEMDAS فوراً إلى طبقة الأقواس، وتلحق به خيوط العرض والشبكة في طبقة الأسس.',
  },
  {
    id: 'heavy-background',
    label: 'ضغط فهرسة في الخلفية',
    summary: 'حتى عند نشاط فهرسة الملفات، يقيّدها المجدول في الطبقة الثالثة كي لا تتأخر استجابة نافذة المستخدم.',
  },
];

export default function PemdasPhilosophySection() {
  const [selectedTier, setSelectedTier] = useState<string>('P');
  const [preset, setPreset] = useState<WorkloadPreset>('terminal-focus');

  const getProcessesForPreset = (): SimulatedProcess[] => {
    if (preset === 'browser-focus') {
      return INITIAL_PROCESSES.map((proc) => {
        if (proc.id === 'browser') {
          return { ...proc, tier: 'parentheses', cpuShare: 52 };
        }
        if (proc.id === 'terminal') {
          return { ...proc, tier: 'exponents', cpuShare: 18 };
        }
        if (proc.id === 'net-daemon') {
          return { ...proc, tier: 'exponents', cpuShare: 16 };
        }
        return proc;
      });
    }

    if (preset === 'heavy-background') {
      return INITIAL_PROCESSES.map((proc) => {
        if (proc.id === 'terminal') {
          return { ...proc, tier: 'parentheses', cpuShare: 54 };
        }
        if (proc.id === 'indexer') {
          return {
            ...proc,
            tier: 'background',
            cpuShare: 8,
            description: 'مقيّدة في طبقة الخلفية (M·D·A·S) حتى ينتهي المستخدم من نافذته النشطة',
          };
        }
        return proc;
      });
    }

    return INITIAL_PROCESSES;
  };

  const processes = getProcessesForPreset();

  const tierLabelMap: Record<SimulatedProcess['tier'], { code: string; name: string }> = {
    parentheses: { code: 'P', name: 'الأقواس — المستخدم النشط' },
    exponents: { code: 'E', name: 'الأسس — العمليات المرتبطة' },
    background: { code: 'M·D·A·S', name: 'العمليات المتبقية — النظام' },
  };

  return (
    <section id="pemdas-rule" className="border-b border-emerald-950/10 bg-white py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 grid gap-4 sm:mb-12 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold text-emerald-800">
              تسمية النظام وفلسفة الأولويات
            </p>
            <h2 className="text-balance text-2xl font-bold leading-snug text-[#0F1D16] sm:text-4xl">
              لماذا سُمي نظامنا <span className="font-mono text-emerald-700">PEMDAS</span>؟
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#475B50]">
              لأن <strong className="font-semibold text-[#0F1D16]">PEMDAS</strong> هي أهم قاعدة في أهم علم على الكوكب ألا وهو <strong className="font-semibold text-emerald-800">علم الرياضيات</strong>؛ إنها القاعدة الذهبية لترتيب العمليات الجبرية دون أي فوضى أو تعارض.
            </p>
          </div>
        </div>

        {/* Algebraic Formula Strip */}
        <div className="mb-10 rounded-2xl border border-emerald-950/12 bg-[#F7FBF8] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-1 text-xs font-semibold text-emerald-800">
                القاعدة الجبرية المطبّقة في نواة الجدولة
              </p>
              <p className="text-lg font-bold text-[#0F1D16] sm:text-xl">
                ما بداخل الأقواس أولاً ← ثم الأسس ← ثم بقية العمليات الحسابية
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-2 font-mono text-sm font-bold text-[#0F1D16]"
              dir="ltr"
            >
              <span className="rounded-lg border border-emerald-700 bg-emerald-700 px-3 py-1.5 text-white">
                ( P ) الأقواس
              </span>
              <span className="text-emerald-700">→</span>
              <span className="rounded-lg border border-emerald-700/30 bg-white px-3 py-1.5 text-emerald-900">
                Eˣ الأسس
              </span>
              <span className="text-emerald-700">→</span>
              <span className="rounded-lg border border-emerald-950/15 bg-white px-3 py-1.5 text-[#475B50]">
                × ÷ + − النظام
              </span>
            </div>
          </div>
        </div>

        {/* 3 Tiers Editorial Grid */}
        <div className="mb-12 grid gap-6 lg:grid-cols-3">
          {PEMDAS_TIERS.map((tier) => {
            const isSelected = selectedTier === tier.symbol;
            return (
              <button
                key={tier.symbol}
                type="button"
                onClick={() => setSelectedTier(tier.symbol)}
                className={`flex flex-col justify-between rounded-2xl border p-6 text-right transition-colors ${
                  isSelected
                    ? 'border-emerald-700 bg-[#F1F9F4]'
                    : 'border-emerald-950/12 bg-white hover:border-emerald-700/40'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-emerald-700" dir="ltr">
                      {tier.symbol}
                    </span>
                    <span className="text-xs font-medium text-[#475B50]">
                      {tier.priorityRank}
                    </span>
                  </div>

                  <h3 className="mb-1 text-xl font-bold text-[#0F1D16]">
                    {tier.arabicName} — {tier.osMappingTitle}
                  </h3>
                  <p className="mb-4 font-mono text-xs text-emerald-800" dir="ltr">
                    {tier.latinName} · {tier.cpuWeight}
                  </p>
                  <p className="mb-5 text-sm leading-relaxed text-[#475B50]">
                    {tier.osMappingDescription}
                  </p>
                </div>

                <div className="border-t border-emerald-950/10 pt-4">
                  <p className="mb-2 text-xs font-semibold text-[#0F1D16]">أمثلة في النظام:</p>
                  <p className="text-xs leading-relaxed text-[#475B50]">
                    {tier.examples.join(' · ')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive PEMDAS Priority Scheduler Simulator */}
        <div className="rounded-2xl border border-emerald-950/12 bg-[#F7FBF8] p-4 sm:p-8">
          <div className="mb-5 flex flex-col gap-4 border-b border-emerald-950/10 pb-5 sm:mb-6 sm:pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#0F1D16] sm:text-xl">
                محاكي ترتيب الأولويات التفاعلي
              </h3>
              <p className="mt-1 text-sm text-[#475B50]">
                اختر سيناريو استخدام لتشاهد كيف يعيد مجدول PEMDAS ترتيب العمليات الجارية وتوزيع المعالج.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-emerald-950/10 bg-white p-1.5">
              {WORKLOAD_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPreset(item.id)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    preset === item.id
                      ? 'bg-emerald-700 text-white'
                      : 'text-[#475B50] hover:text-[#0F1D16]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-5 text-sm font-medium text-emerald-900">
            {WORKLOAD_PRESETS.find((w) => w.id === preset)?.summary}
          </p>

          {/* Mobile Stacked Cards (Zero horizontal scrolling on phones) */}
          <div className="space-y-3 md:hidden">
            {processes
              .slice()
              .sort((a, b) => b.cpuShare - a.cpuShare)
              .map((proc) => {
                const tierInfo = tierLabelMap[proc.tier];
                return (
                  <div
                    key={proc.id}
                    className="rounded-xl border border-emerald-950/10 bg-white p-4"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-800">
                        {tierInfo.code} · {tierInfo.name}
                      </span>
                      <span className="font-mono text-xs text-[#475B50] tabular-nums" dir="ltr">
                        {proc.memoryMb} MB
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#0F1D16]">{proc.name}</p>
                    <p className="mt-1 text-xs text-[#475B50]">{proc.description}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-emerald-950/10">
                        <div
                          className={`h-full rounded-full transition-all duration-200 ${
                            proc.tier === 'parentheses'
                              ? 'bg-emerald-700'
                              : proc.tier === 'exponents'
                                ? 'bg-emerald-500'
                                : 'bg-slate-400'
                          }`}
                          style={{ width: `${Math.min(100, proc.cpuShare * 1.6)}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#0F1D16] tabular-nums" dir="ltr">
                        {proc.cpuShare}%
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Desktop & Tablet Table */}
          <div className="hidden overflow-x-auto rounded-xl border border-emerald-950/10 bg-white md:block">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-emerald-950/10 bg-[#F7FBF8] text-xs font-semibold text-[#475B50]">
                  <th className="px-4 py-3">طبقة PEMDAS</th>
                  <th className="px-4 py-3">العملية</th>
                  <th className="px-4 py-3">الدور الحالي</th>
                  <th className="px-4 py-3">الذاكرة</th>
                  <th className="px-4 py-3">حصة المعالج</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-950/10">
                {processes
                  .slice()
                  .sort((a, b) => b.cpuShare - a.cpuShare)
                  .map((proc) => {
                    const tierInfo = tierLabelMap[proc.tier];
                    return (
                      <tr key={proc.id} className="hover:bg-[#F7FBF8]">
                        <td className="px-4 py-3.5 font-mono text-xs font-bold text-emerald-800 whitespace-nowrap">
                          {tierInfo.code} · {tierInfo.name}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#0F1D16] whitespace-nowrap">
                          {proc.name}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#475B50]">
                          {proc.description}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#475B50] tabular-nums whitespace-nowrap" dir="ltr">
                          {proc.memoryMb} MB
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="h-2 w-24 overflow-hidden rounded-full bg-emerald-950/10">
                              <div
                                className={`h-full rounded-full transition-all duration-200 ${
                                  proc.tier === 'parentheses'
                                    ? 'bg-emerald-700'
                                    : proc.tier === 'exponents'
                                      ? 'bg-emerald-500'
                                      : 'bg-slate-400'
                                }`}
                                style={{ width: `${Math.min(100, proc.cpuShare * 1.6)}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs font-semibold text-[#0F1D16] tabular-nums" dir="ltr">
                              {proc.cpuShare}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
