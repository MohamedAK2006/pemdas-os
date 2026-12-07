export default function Footer() {
  return (
    <footer className="border-t border-emerald-950/10 bg-[#F7FBF8] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-base font-bold text-[#0F1D16]">PEMDAS OS</p>
          <p className="mt-1 text-xs text-[#475B50]">
            مشروع مادة نظم التشغيل · جامعة أسيوط الأهلية · تحت إشراف المهندس أحمد عبدالرحمن
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#475B50]" aria-label="روابط التذييل">
          <a href="#hero-video" className="hover:text-emerald-800">
            العرض المرئي
          </a>
          <a href="#team" className="hover:text-emerald-800">
            فريق العمل
          </a>
          <a href="#pemdas-rule" className="hover:text-emerald-800">
            فلسفة PEMDAS
          </a>
          <a href="#screenshots" className="hover:text-emerald-800">
            لقطات النظام
          </a>
          <a href="#os-tree" className="hover:text-emerald-800">
            شجرة لينكس
          </a>
        </nav>
      </div>
    </footer>
  );
}
