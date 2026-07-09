import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const navLinks = [
    { label: "What you'll build", href: "#build" },
    { label: "Curriculum", href: "#curriculum" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md border-b border-border-custom">
      {/* Scroll-linked progress bar */}
      <motion.div 
        className="absolute bottom-[-1px] left-0 right-0 h-[3px] bg-gradient-to-r from-marigold to-marigold-deep origin-left z-50"
        style={{ scaleX }}
      />
      <div className="wrap flex items-center justify-between h-[70px]">
        {/* Logo */}
        <a 
          href="#top" 
          onClick={(e) => handleScroll(e, '#top')}
          className="font-display font-extrabold text-[1.32rem] no-underline flex items-center gap-2.5 text-ink group"
          aria-label="CodeInIndia home"
          id="nav-logo"
        >
          <span className="w-3 h-3 rounded-[3px] bg-gradient-to-br from-marigold to-marigold-deep transform rotate-45 transition-transform duration-300 group-hover:rotate-[135deg]"></span>
          <span>Code<em className="not-italic text-marigold-deep">In</em>India</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-[30px] items-center list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="no-underline font-medium text-[0.95rem] text-ink-soft hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          {/* Theme Toggle Desktop */}
          <li>
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full hover:bg-ink-soft/10 text-ink-soft hover:text-ink transition-colors cursor-pointer flex items-center justify-center border-none bg-transparent"
              aria-label={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
              type="button"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-marigold fill-marigold/10" />
              ) : (
                <Moon className="w-5 h-5 text-ink-soft" />
              )}
            </button>
          </li>
          <li>
            <a 
              href="#register"
              onClick={(e) => handleScroll(e, '#register')}
              className="btn btn-primary px-[22px] py-[11px] text-[0.92rem]"
            >
              Reserve my seat
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger Block & Theme Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-ink-soft/10 text-ink-soft hover:text-ink transition-colors cursor-pointer flex items-center justify-center border-none bg-transparent"
            aria-label={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
            type="button"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-marigold fill-marigold/10" />
            ) : (
              <Moon className="w-5 h-5 text-ink" />
            )}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="bg-none border-none p-2 cursor-pointer text-ink hover:text-marigold transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            id="hamburger-btn"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-paper border-b border-border-custom overflow-hidden"
          >
            <ul className="flex flex-col gap-5 px-6 py-6 list-none items-stretch text-center">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-border-custom/40 pb-3">
                  <a 
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="no-underline font-medium text-[1.05rem] text-ink-soft hover:text-ink block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a 
                  href="#register"
                  onClick={(e) => handleScroll(e, '#register')}
                  className="btn btn-primary w-full text-center"
                >
                  Reserve my seat — ₹199
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
