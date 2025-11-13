'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const colorClasses = {
  green: 'bg-gradient-to-br from-green-50 to-emerald-100 border-omnia-green text-omnia-green',
  orange: 'bg-gradient-to-br from-orange-50 to-amber-100 border-omnia-orange text-omnia-orange',
  red: 'bg-gradient-to-br from-red-50 to-rose-100 border-omnia-red text-omnia-red',
  blue: 'bg-gradient-to-br from-blue-50 to-sky-100 border-omnia-blue text-omnia-blue',
};

export default function ServicesOverview() {
  return (
    <section className="section-container bg-omnia-light">
      <div className="text-center mb-16">
        <h2 className="text-omnia-dark mb-4">
          I Nostri <span className="text-gradient">Servizi</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Soluzioni complete per ogni esigenza. Un unico partner per tutti i tuoi impianti.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.map((service, index) => (
          <Link
            key={service.id}
            href={`/servizi/${service.slug}`}
            className="group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div
              className={cn(
                'h-full rounded-2xl border-2 p-8 transition-all duration-300',
                'hover:shadow-2xl hover:-translate-y-2',
                colorClasses[service.color as keyof typeof colorClasses]
              )}
            >
              {/* Icon */}
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-display font-bold text-omnia-dark mb-3">
                {service.name}
              </h3>

              {/* Description */}
              <p className="text-gray-700 mb-6 line-clamp-3">{service.description}</p>

              {/* Features List */}
              <ul className="space-y-2 mb-6">
                {service.features.slice(0, 3).map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                    <span className="text-current mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="flex items-center space-x-2 font-semibold group-hover:translate-x-2 transition-transform">
                <span>Scopri di più</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-16">
        <Link href="/servizi" className="btn-primary inline-flex items-center space-x-2">
          <span>Esplora Tutti i Servizi</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
