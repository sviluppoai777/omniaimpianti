'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { SERVICES } from '@/lib/constants';

const heroFormSchema = z.object({
  name: z.string().min(2, 'Nome richiesto'),
  phone: z.string().min(10, 'Numero di telefono valido richiesto'),
  service: z.enum(['fotovoltaico', 'elettrico', 'termico', 'idrico'] as const),
});

type HeroFormData = z.infer<typeof heroFormSchema>;

export default function Hero() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HeroFormData>({
    resolver: zodResolver(heroFormSchema),
  });

  const onSubmit = async (data: HeroFormData) => {
    // TODO: Implement Firebase lead submission
    console.log('Form data:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-omnia-dark/90 via-omnia-dark/70 to-transparent z-10" />
        {/* Placeholder for video - replace with actual video */}
        <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
      </div>

      {/* Content */}
      <div className="relative z-20 section-container w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="text-white space-y-6 animate-fade-in">
            <h1 className="font-display font-bold leading-tight">
              <span className="block text-white">OMNIA IMPIANTI</span>
              <span className="block text-omnia-orange mt-2">
                Tutto quello che serve
              </span>
              <span className="block text-white">per i tuoi impianti</span>
            </h1>

            <p className="text-xl text-gray-300 max-w-xl">
              Partner unico per <strong>fotovoltaico</strong>, <strong>elettrico</strong>,{' '}
              <strong>termico</strong> e <strong>idraulico</strong>. Dalla progettazione
              alla realizzazione, con garanzie estese e assistenza sempre disponibile.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-omnia-green" />
                <span>Preventivo in 24h</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-omnia-green" />
                <span>Interlocutore unico</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-omnia-green" />
                <span>Garanzie estese</span>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 animate-slide-up">
            <h2 className="text-2xl font-display font-bold text-omnia-dark mb-6">
              Richiedi il tuo preventivo gratuito
            </h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <CheckCircle className="w-16 h-16 text-omnia-green" />
                <h3 className="text-xl font-semibold text-omnia-dark">
                  Richiesta inviata!
                </h3>
                <p className="text-gray-600 text-center">
                  Ti contatteremo entro 24 ore per fornirti il preventivo dettagliato.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nome e Cognome *
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="input-field"
                    placeholder="Mario Rossi"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Telefono *
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    id="phone"
                    className="input-field"
                    placeholder="+39 333 123 4567"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
                    Servizio di interesse *
                  </label>
                  <select {...register('service')} id="service" className="input-field">
                    <option value="">Seleziona un servizio</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.icon} {service.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-sm text-red-600">{errors.service.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Invio in corso...' : 'Richiedi Preventivo'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Risposta garantita entro 24 ore. I tuoi dati sono protetti e non saranno
                  condivisi con terzi.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
