import { HashLink } from 'react-router-hash-link';
import Logo from '../assets/Innoctix_Branding_300.png';
import { ReactElement, useState } from 'react';

interface NavProps {
  theme: 'light' | 'dark' | '';
  setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark' | ''>>;
}

export default function Nav({ theme, setTheme }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const themes: { [key in 'light' | 'dark' | '']: ReactElement } = {
    dark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    ),
    light: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    ),
    '': (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    ),
  };

  return (
    <header className="fixed top-0 left-0 w-full h-20 bg-cardBg/80 backdrop-blur-md border-b border-borderColor z-50 transition-colors">
      <div className="view-container flex items-center justify-between px-6 h-full">
        {/* Brand Logo */}
        <HashLink to="/#home" className="flex items-center gap-3">
          <img src={Logo} alt="Innoctix" className="h-10 sm:h-12 object-contain" />
        </HashLink>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-mutedText">
          <HashLink to="/#home" className="hover:text-primary transition">Home</HashLink>
          <HashLink to="/#products" className="hover:text-primary transition flex items-center gap-1.5">
            <span>Products</span>
            <span className="rounded-full bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 border border-primary/20">2</span>
          </HashLink>
          <HashLink to="/#why-innoctix" className="hover:text-primary transition">Architecture</HashLink>
          <HashLink to="/#contact" className="hover:text-primary transition">Contact Sales</HashLink>
        </nav>

        {/* Right CTA & Theme Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-borderColor bg-cardBg text-mutedText hover:text-textColor hover:bg-textColor/5 transition cursor-pointer"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {themes[theme]}
          </button>

          <HashLink
            to="/#contact"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-xs font-semibold text-white shadow hover:opacity-90 transition"
          >
            Request Demo
          </HashLink>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-borderColor bg-cardBg text-textColor cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="md:hidden border-b border-borderColor bg-cardBg px-6 py-5 space-y-4 shadow-xl animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-3 text-sm font-semibold text-textColor">
            <HashLink to="/#home" onClick={() => setMenuOpen(false)} className="hover:text-primary transition py-1">Home</HashLink>
            <HashLink to="/#products" onClick={() => setMenuOpen(false)} className="hover:text-primary transition py-1 flex items-center justify-between">
              <span>Products</span>
              <span className="rounded-full bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5">2</span>
            </HashLink>
            <HashLink to="/#why-innoctix" onClick={() => setMenuOpen(false)} className="hover:text-primary transition py-1">Architecture</HashLink>
            <HashLink to="/#contact" onClick={() => setMenuOpen(false)} className="hover:text-primary transition py-1">Contact Sales</HashLink>
          </nav>
        </div>
      )}
    </header>
  );
}
