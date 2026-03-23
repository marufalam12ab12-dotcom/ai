import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = ['Features', 'Pricing', 'About', 'Contact'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a href="#home" className="flex items-center gap-2 text-lg font-semibold text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold">
            AI
          </span>
          <span>LaunchPad</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-6 text-sm text-slate-300">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="transition hover:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-slate-950 rounded"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#signin"
              className="text-sm font-medium text-slate-200 transition hover:text-white"
            >
              Sign in
            </a>
            <a
              href="#get-started"
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
            >
              Get started
            </a>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-white/10 p-2 text-slate-200 transition hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={toggleMenu}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-slate-950/95 transition-all duration-300 md:hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-4">
            <a
              href="#signin"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
              onClick={closeMenu}
            >
              Sign in
            </a>
            <a
              href="#get-started"
              className="rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
              onClick={closeMenu}
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
