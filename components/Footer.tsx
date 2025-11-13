import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, SERVICES } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-omnia-dark text-white">
      {/* Main Footer */}
      <div className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-display font-bold mb-2">
                <span className="text-omnia-orange">OMNIA</span> IMPIANTI
              </h3>
              <p className="text-gray-400">
                Il tuo partner di fiducia per tutti i tipi di impianti.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center space-x-3 text-gray-300 hover:text-omnia-orange transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center space-x-3 text-gray-300 hover:text-omnia-orange transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>
                  {COMPANY_INFO.address.street}<br />
                  {COMPANY_INFO.address.zip} {COMPANY_INFO.address.city}
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Servizi</h4>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/servizi/${service.slug}`}
                    className="text-gray-300 hover:text-omnia-orange transition-colors"
                  >
                    {service.icon} {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Link Rapidi</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-omnia-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/preventivo"
                  className="text-gray-300 hover:text-omnia-orange transition-colors"
                >
                  Preventivo Gratuito
                </Link>
              </li>
              <li>
                <Link
                  href="/area-clienti"
                  className="text-gray-300 hover:text-omnia-orange transition-colors"
                >
                  Area Clienti
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Seguici</h4>
            <p className="text-gray-300 mb-4">
              Rimani aggiornato su novità, offerte e consigli per i tuoi impianti.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4 mb-6">
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-omnia-orange transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-omnia-orange transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-omnia-orange transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Newsletter Form */}
            <form className="space-y-2">
              <input
                type="email"
                placeholder="La tua email"
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-omnia-orange"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-omnia-orange hover:bg-orange-600 rounded-lg font-semibold transition-colors"
              >
                Iscriviti
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} OMNIA IMPIANTI. Tutti i diritti riservati. P.IVA: 12345678901
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-omnia-orange transition-colors">
                Privacy Policy
              </Link>
              <Link href="/termini" className="text-gray-400 hover:text-omnia-orange transition-colors">
                Termini e Condizioni
              </Link>
              <Link href="/cookie" className="text-gray-400 hover:text-omnia-orange transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
