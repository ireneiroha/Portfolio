import { Menu, SunMedium, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  console.log('📱 Navbar.jsx rendering');
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-300/10 bg-[#05070adf] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a href="#hero" className="text-[1.15rem] font-semibold tracking-tight text-amber-300 sm:text-[1.35rem]">
          Ezinne Iroha Kalu
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-xl text-zinc-100 transition hover:text-lime-300">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/20 bg-white/5 text-amber-200 transition hover:border-lime-400/30 hover:text-lime-300"
            aria-label="Theme toggle"
          >
            <SunMedium size={21} />
          </button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="rounded-2xl px-3 py-3 text-zinc-100 transition hover:bg-white/5 hover:text-lime-300" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
