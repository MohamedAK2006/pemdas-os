import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onJumpToGallery: () => void;
}

const NAV_LINKS = [
  { href: '#hero-video', label: 'العرض المرئي' },
  { href: '#team', label: 'فريق العمل' },
  { href: '#pemdas-rule', label: 'فلسفة PEMDAS' },
  { href: '#screenshots', label: 'لقطات النظام' },
  { href: '#os-tree', label: 'شجرة لينكس' },
];

export default function Navbar({ onJumpToGallery }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 sm:py-4">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#hero-video"
          className="whitespace-nowrap shrink-0 font-mono text-base font-bold tracking-tight text-[#0F1D16] transition-colors hover:text-emerald-700 sm:text-lg"
        >
          PEMDAS OS
        </a>

        {/* Zone 2: 5 concise single-line links */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#475B50] underline-offset-8 transition-colors hover:text-emerald-700 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToGallery}
            className="hidden whitespace-nowrap shrink-0 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:inline-flex"
          >
            استعراض النظام
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-950/10 text-[#0F1D16] transition-colors hover:bg-emerald-50 md:hidden"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-emerald-950/10 bg-white px-4 py-4 sm:px-6 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="قائمة الجوال">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-sm font-medium text-[#0F1D16] hover:bg-emerald-50 hover:text-emerald-700"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToGallery();
              }}
              className="mt-2 w-full rounded-lg bg-emerald-700 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              استعراض النظام
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
