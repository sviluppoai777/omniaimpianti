'use client';

import { useEffect, useState, useRef } from 'react';
import { Shield, Users, Clock, Award } from 'lucide-react';
import { STATS } from '@/lib/constants';

const pillars = [
  {
    icon: Shield,
    title: 'Completezza',
    description: 'Tutti i servizi in un\'unica soluzione. Non dovrai coordinare più fornitori.',
  },
  {
    icon: Award,
    title: 'Serietà',
    description: 'Certificazioni ufficiali, partner affidabili, garanzie estese su tutti i lavori.',
  },
  {
    icon: Users,
    title: 'Trasparenza',
    description: 'Preventivi chiari e dettagliati. Nessun costo nascosto, massima comunicazione.',
  },
  {
    icon: Clock,
    title: 'Puntualità',
    description: 'Rispetto dei tempi concordati. Timeline dettagliata per ogni fase del progetto.',
  },
];

function Counter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={counterRef} className="text-center">
      <div className="text-5xl md:text-6xl font-display font-bold text-omnia-orange mb-2">
        {prefix}
        {count}
        {suffix}
      </div>
    </div>
  );
}

export default function WhyOmnia() {
  return (
    <section className="section-container bg-white">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-omnia-dark mb-4">
          Perché scegliere <span className="text-gradient">OMNIA</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          La scelta giusta per chi cerca un partner affidabile e completo
        </p>
      </div>

      {/* Pillars */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="text-center space-y-4 p-6 rounded-xl hover:bg-omnia-light transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-omnia-orange to-omnia-red">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display font-bold text-omnia-dark">
                {pillar.title}
              </h3>
              <p className="text-gray-600">{pillar.description}</p>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-br from-omnia-orange via-omnia-red to-omnia-blue rounded-2xl p-12 text-white">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <Counter end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <p className="text-xl font-semibold text-center mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-16 text-center">
        <p className="text-gray-600 mb-6">Certificazioni e Partnership</p>
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          {/* Placeholder for certification badges */}
          {['ISO 9001', 'SOA', 'FER', 'Confindustria'].map((cert) => (
            <div
              key={cert}
              className="px-6 py-3 bg-gray-100 rounded-lg font-semibold text-gray-700"
            >
              {cert}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
