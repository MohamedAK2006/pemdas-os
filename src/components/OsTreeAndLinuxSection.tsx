import { GitBranch, Layers } from 'lucide-react';
import { useState } from 'react';
import { LINUX_CONCEPTS, OS_TREE_NODES, OsTreeNode } from '../data/pemdasData';

export default function OsTreeAndLinuxSection() {
  const [selectedId, setSelectedId] = useState<string>('pemdas');

  const selectedNode: OsTreeNode =
    OS_TREE_NODES.find((node) => node.id === selectedId) ?? OS_TREE_NODES[OS_TREE_NODES.length - 1];

  const handleSelectNode = (nodeId: string) => {
    setSelectedId(nodeId);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const detailEl = document.getElementById('os-node-detail');
      detailEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const renderNodeButton = (id: string, badgeHint?: string) => {
    const node = OS_TREE_NODES.find((n) => n.id === id);
    if (!node) return null;

    const isSelected = selectedId === node.id;
    const isPemdas = node.id === 'pemdas';
    const isUbuntu = node.id === 'ubuntu';

    return (
      <button
        type="button"
        onClick={() => handleSelectNode(node.id)}
        className={`min-h-[48px] w-full rounded-xl border px-3 py-2.5 text-right transition-colors sm:px-3.5 ${
          isPemdas
            ? isSelected
              ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm'
              : 'border-emerald-700 bg-emerald-50 text-emerald-950 hover:bg-emerald-100'
            : isSelected
              ? 'border-emerald-700 bg-[#F1F9F4] text-[#0F1D16]'
              : isUbuntu
                ? 'border-emerald-700/40 bg-white text-[#0F1D16] hover:border-emerald-700'
                : 'border-emerald-950/12 bg-white text-[#0F1D16] hover:border-emerald-700/40'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold tracking-tight" dir="ltr">
            {node.name}
          </span>
          <span
            className={`font-mono text-[11px] tabular-nums ${
              isPemdas && isSelected ? 'text-emerald-100' : 'text-[#475B50]'
            }`}
            dir="ltr"
          >
            {node.year}
          </span>
        </div>
        <p
          className={`mt-1 text-xs ${
            isPemdas && isSelected ? 'text-emerald-50' : 'text-[#475B50]'
          }`}
        >
          {badgeHint ?? node.arabicName}
        </p>
      </button>
    );
  };

  return (
    <section id="os-tree" className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Part 1: OS Family Tree */}
        <div className="mb-8 grid gap-4 sm:mb-12 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold text-emerald-800">
              خريطة أنظمة التشغيل وموضع نظامنا
            </p>
            <h2 className="text-balance text-2xl font-bold text-[#0F1D16] sm:text-4xl">
              شجرة أنظمة التشغيل: أين يقف <span className="font-mono text-emerald-700">PEMDAS OS</span>؟
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#475B50]">
              اضغط على أي نظام في الشجرة لاستعراض جذوره التاريخية وعلاقته ببناء PEMDAS OS. يظهر المسار الأخضر تسلسل النسب المباشر من UNIX إلى نواة Linux ثم Ubuntu وصولاً إلى نظامنا.
            </p>
          </div>
        </div>

        <div className="mb-14 grid gap-6 sm:mb-20 sm:gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Family Tree Diagram */}
          <div className="rounded-2xl border border-emerald-950/12 bg-[#F7FBF8] p-4 sm:p-7 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between border-b border-emerald-950/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <GitBranch className="h-4 w-4" />
                <span>التسلسل التاريخي والمعماري</span>
              </div>
              <span className="text-xs text-[#475B50]">اختر عقدة للشرح</span>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Root Level: UNIX & Windows NT */}
              <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                <div>{renderNodeButton('unix')}</div>
                <div>{renderNodeButton('windows')}</div>
              </div>

              {/* Level 2 from UNIX: BSD/macOS & Linux Kernel */}
              <div className="relative pr-3 sm:pr-6">
                <div
                  className="absolute top-0 bottom-4 right-1 w-px bg-emerald-700/30 sm:right-1.5"
                  aria-hidden="true"
                />
                <p className="mb-2 text-[11px] font-medium text-[#475B50]">
                  الفروع المنبثقة من فلسفة يونكس
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <div>{renderNodeButton('bsd')}</div>
                  <div>{renderNodeButton('linux', 'نواة لينكس — القلب المشترك')}</div>
                </div>
              </div>

              {/* Level 3 from Linux Kernel: Red Hat, Arch, Debian */}
              <div className="relative pr-5 sm:pr-12">
                <div
                  className="absolute top-0 bottom-4 right-3 w-px bg-emerald-700/40 sm:right-7.5"
                  aria-hidden="true"
                />
                <p className="mb-2 text-[11px] font-medium text-[#475B50]">
                  العائلات الكبرى المبنية على نواة Linux
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
                  <div>{renderNodeButton('redhat')}</div>
                  <div>{renderNodeButton('arch')}</div>
                  <div>{renderNodeButton('debian', 'Debian — الجذر المستقر')}</div>
                </div>
              </div>

              {/* Level 4 from Debian -> Ubuntu */}
              <div className="relative pr-7 sm:pr-16">
                <div
                  className="absolute top-0 bottom-4 right-5 w-px bg-emerald-700/60 sm:right-11.5"
                  aria-hidden="true"
                />
                <p className="mb-2 text-[11px] font-semibold text-emerald-800">
                  التوزيعة المختارة كأساس لنظامنا
                </p>
                <div className="max-w-sm">
                  {renderNodeButton('ubuntu', 'Ubuntu — القاعدة المباشرة لنظامنا')}
                </div>
              </div>

              {/* Level 5 from Ubuntu -> PEMDAS OS */}
              <div className="relative pr-9 sm:pr-20">
                <div
                  className="absolute top-0 bottom-4 right-7 w-0.5 bg-emerald-700 sm:right-15.5"
                  aria-hidden="true"
                />
                <p className="mb-2 text-[11px] font-bold text-emerald-800">
                  نظامنا المبتكر
                </p>
                <div className="max-w-md">
                  {renderNodeButton('pemdas', 'PEMDAS OS 1.0 — الواجهة العربية وجدولة الأولويات')}
                </div>
              </div>
            </div>
          </div>

          {/* Selected Node Detail Card */}
          <aside
            id="os-node-detail"
            className="rounded-2xl border border-emerald-950/15 bg-white p-5 sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between border-b border-emerald-950/10 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-800" dir="ltr">
                  {selectedNode.name} · {selectedNode.year}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0F1D16]">
                  {selectedNode.arabicName}
                </h3>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <p className="mb-1 text-xs font-semibold text-emerald-800">الدور في الشجرة</p>
                <p className="text-sm font-medium text-[#0F1D16]">{selectedNode.role}</p>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold text-[#475B50]">نبذة مبسطة</p>
                <p className="text-sm leading-relaxed text-[#475B50]">
                  {selectedNode.explanation}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-700/20 bg-[#F7FBF8] p-4">
                <p className="mb-1.5 text-xs font-bold text-emerald-800">
                  علاقته بنظام PEMDAS OS
                </p>
                <p className="text-sm leading-relaxed text-[#0F1D16]">
                  {selectedNode.connectionToPemdas}
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Part 2: Linux Explained Lightly */}
        <div className="border-t border-emerald-950/10 pt-16">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-2 text-xs font-semibold text-emerald-800">
                مدخل مبسط للمبتدئين
              </p>
              <h2 className="text-balance text-2xl font-bold text-[#0F1D16] sm:text-3xl">
                لينكس على خفيف: كيف يعمل نظامنا من الداخل؟
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#475B50]">
                فهم العلاقة بين الهاردوير والنواة وتوزيعة Ubuntu يساعدك على إدراك القوة الحقيقية التي يقف عليها PEMDAS OS.
              </p>
            </div>
          </div>

          <div className="mb-10 grid gap-6 lg:grid-cols-3">
            {LINUX_CONCEPTS.map((concept) => (
              <article
                key={concept.index}
                className="flex flex-col justify-between rounded-2xl border border-emerald-950/12 bg-[#F7FBF8] p-6"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-800 tabular-nums">
                    {concept.index}.
                  </span>
                  <h3 className="mt-2 mb-1 text-lg font-bold text-[#0F1D16]">
                    {concept.title}
                  </h3>
                  <p className="mb-4 text-xs font-semibold text-emerald-700">
                    {concept.subtitle}
                  </p>
                  <p className="mb-4 rounded-xl border border-emerald-950/10 bg-white p-3.5 text-xs font-medium leading-relaxed text-[#0F1D16]">
                    {concept.analogy}
                  </p>
                  <p className="text-sm leading-relaxed text-[#475B50]">
                    {concept.details}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 4-Layer Architecture Stack Strip */}
          <div className="rounded-2xl border border-emerald-950/12 bg-white p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2 text-sm font-bold text-[#0F1D16]">
              <Layers className="h-4 w-4 text-emerald-700" />
              <span>طبقات المعمارية من العتاد إلى الشاشة</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-emerald-700 bg-emerald-700 p-4 text-white">
                <p className="font-mono text-[11px] text-emerald-100">Layer 04</p>
                <p className="mt-1 text-sm font-bold">واجهة PEMDAS العربية</p>
                <p className="mt-1 text-xs text-emerald-50">
                  سطح المكتب RTL، المتصفح، مدير المهام، والطرفية (محمد صلاح و محمد علاء خلف).
                </p>
              </div>
              <div className="rounded-xl border border-emerald-700/30 bg-[#F1F9F4] p-4 text-[#0F1D16]">
                <p className="font-mono text-[11px] text-emerald-800">Layer 03</p>
                <p className="mt-1 text-sm font-bold">مجدول PEMDAS وجسر التعريفات</p>
                <p className="mt-1 text-xs text-[#475B50]">
                  أولوية الأقواس والأسس وجسر الربط بين الواجهة والعتاد (محمد علاء أحمد).
                </p>
              </div>
              <div className="rounded-xl border border-emerald-950/12 bg-[#F7FBF8] p-4 text-[#0F1D16]">
                <p className="font-mono text-[11px] text-[#475B50]">Layer 02</p>
                <p className="mt-1 text-sm font-bold">قاعدة توزيعة Ubuntu</p>
                <p className="mt-1 text-xs text-[#475B50]">
                  إدارة الحزم، المكتبات النظامية، وبنية ملف الإقلاع ISO المستقرة.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-950/12 bg-[#F7FBF8] p-4 text-[#0F1D16]">
                <p className="font-mono text-[11px] text-[#475B50]">Layer 01</p>
                <p className="mt-1 text-sm font-bold">نواة Linux والعتاد الصلب</p>
                <p className="mt-1 text-xs text-[#475B50]">
                  إدارة المعالج، الذاكرة العشوائية، التخزين، وكروت الشبكة والعرض.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
