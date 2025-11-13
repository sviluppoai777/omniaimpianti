'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white shadow-lg py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-display font-bold">
              <span className="text-omnia-orange">OMNIA</span>
              <span className={cn(
                'transition-colors',
                isScrolled ? 'text-omnia-dark' : 'text-white'
              )}>
                {' '}IMPIANTI
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-medium transition-colors hover:text-omnia-orange',
                  isScrolled ? 'text-omnia-dark' : 'text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all',
                isScrolled
                  ? 'text-omnia-orange hover:bg-omnia-light'
                  : 'text-white hover:bg-white/10'
              )}
            >
              <Phone className="w-4 h-4" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <Link href="/preventivo" className="btn-primary">
              Preventivo Gratuito
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors',
              isScrolled ? 'text-omnia-dark' : 'text-white'
            )}
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-4 py-4 bg-white rounded-lg shadow-xl">
            <nav className="flex flex-col space-y-4 px-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-omnia-dark font-medium hover:text-omnia-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
                  className="flex items-center space-x-2 text-omnia-orange font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <Link
                  href="/preventivo"
                  className="block btn-primary text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Preventivo Gratuito
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Fixed Mobile CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white shadow-lg p-4">
        <Link href="/preventivo" className="block btn-primary text-center w-full">
          Preventivo Gratuito
        </Link>
      </div>
    </header>
  );
}
