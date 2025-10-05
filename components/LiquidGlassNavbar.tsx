// components/LiquidGlassNavbar.tsx
import React, { useState, useEffect } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";

const LiquidGlassNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = storedTheme || systemTheme;
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    console.log('Toggle clicked, current theme:', theme);
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    console.log('New theme set:', newTheme);
  };

  const navItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Project", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/20 dark:bg-black/20 backdrop-blur-lg border-b border-gray-200/30 dark:border-gray-800/30 shadow-lg"
          : "bg-white/5 dark:bg-black/5 backdrop-blur-sm"
      }`}
    >
      {/* Liquid Glass Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-gray-50/20 to-white/30 dark:from-black/30 dark:via-gray-900/20 dark:to-black/30 backdrop-blur-sm"></div>

      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#"
              className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-500 dark:from-blue-400 dark:to-purple-600 bg-clip-text text-transparent drop-shadow-sm"
            >
              Ahmad Rizal
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative px-3 py-2 text-sm font-medium text-white/90 dark:text-gray-200 hover:text-white dark:hover:text-gray-100 transition-all duration-300 group drop-shadow-sm"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 dark:from-blue-500 dark:to-purple-700 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="relative px-6 py-2.5 text-sm font-medium text-white/90 dark:text-gray-200 bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-full transition-all duration-300 hover:bg-white/20 dark:hover:bg-black/20 hover:shadow-lg hover:shadow-white/20 dark:hover:shadow-black/20 border border-white/20 dark:border-black/20">
              Get Started
              <div className="absolute inset-0 rounded-full bg-white/20 dark:bg-black/20 blur-sm opacity-50 -z-10"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white/90 dark:text-gray-200 hover:text-white dark:hover:text-gray-100 hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white/50 dark:focus:ring-gray-800/50 transition-all duration-300"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-md text-white/90 dark:text-gray-200 hover:text-white dark:hover:text-gray-100 hover:bg-white/10 dark:hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white/50 dark:focus:ring-gray-800/50 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <MoonIcon className="h-5 w-5" />
            ) : (
              <SunIcon className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/5 dark:bg-black/5 backdrop-blur-md rounded-lg mt-2 border border-white/10 dark:border-black/10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-base font-medium text-white/90 dark:text-gray-200 hover:text-white dark:hover:text-gray-100 hover:bg-white/10 dark:hover:bg-black/10 rounded-md transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button className="w-full mt-2 px-4 py-2 text-sm font-medium text-white/90 dark:text-gray-200 bg-white/10 dark:bg-black/10 backdrop-blur-sm rounded-full transition-all duration-300 hover:bg-white/20 dark:hover:bg-black/20 border border-white/20 dark:border-black/20">
              Get Started
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default LiquidGlassNavbar;
