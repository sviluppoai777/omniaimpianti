'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marco Bianchi',
    location: 'Milano',
    service: 'fotovoltaico',
    rating: 5,
    text: 'Professionali e competenti. Hanno realizzato il mio impianto fotovoltaico in tempi record e il risparmio in bolletta è già visibile. Consigliatissimi!',
    date: new Date('2024-03-15'),
  },
  {
    id: '2',
    name: 'Laura Conti',
    location: 'Roma',
    service: 'elettrico',
    rating: 5,
    text: 'Finalmente un\'azienda seria! Mi hanno seguito in ogni fase della riqualificazione elettrica del condominio. Preventivo dettagliato e nessuna sorpresa.',
    date: new Date('2024-02-20'),
  },
  {
    id: '3',
    name: 'Giuseppe Ferrara',
    location: 'Torino',
    service: 'termico',
    rating: 5,
    text: 'Pompa di calore installata perfettamente. Il team è stato disponibile per ogni domanda e il sistema di riscaldamento è efficientissimo. Top!',
    date: new Date('2024-01-10'),
  },
  {
    id: '4',
    name: 'Alessia Moretti',
    location: 'Firenze',
    service: 'idrico',
    rating: 5,
    text: 'Hanno risolto un problema idrico complesso con professionalità. Lavoro pulito, veloce e a regola d\'arte. Li chiamerò sicuramente per i prossimi lavori.',
    date: new Date('2024-04-05'),
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="section-container bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="text-center mb-16">
        <h2 className="text-white mb-4">
          Cosa dicono i nostri <span className="text-omnia-orange">clienti</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          La soddisfazione dei clienti è il nostro miglior biglietto da visita
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Testimonial Card */}
        <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-12">
          <Quote className="absolute top-6 left-6 w-12 h-12 text-omnia-orange/20" />

          <div className="relative z-10">
            {/* Rating */}
            <div className="flex justify-center mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-omnia-yellow fill-omnia-yellow" />
              ))}
            </div>

            {/* Text */}
            <blockquote className="text-xl md:text-2xl text-center text-white mb-8 leading-relaxed">
              &ldquo;{current.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="text-center">
              <p className="font-display font-bold text-lg text-omnia-orange">
                {current.name}
              </p>
              <p className="text-gray-400">{current.location}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center space-x-4 mt-8">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-omnia-orange w-8'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
