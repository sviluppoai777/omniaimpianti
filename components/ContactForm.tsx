'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Send } from 'lucide-react';
import { SERVICES } from '@/lib/constants';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Nome richiesto'),
  email: z.string().email('Email non valida'),
  phone: z.string().min(10, 'Numero di telefono valido richiesto'),
  service: z.enum(['fotovoltaico', 'elettrico', 'termico', 'idrico', 'altro'] as const),
  message: z.string().min(10, 'Descrivi brevemente la tua richiesta (min. 10 caratteri)'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // TODO: Implement Firebase/email submission
    console.log('Contact form data:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-display font-bold mb-6">
        Invia un <span className="text-omnia-orange">Messaggio</span>
      </h2>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-800">Messaggio inviato con successo!</p>
            <p className="text-sm text-green-700">Ti risponderemo al più presto.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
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
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className="input-field"
            placeholder="mario.rossi@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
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
            <option value="altro">Altro</option>
          </select>
          {errors.service && (
            <p className="mt-1 text-sm text-red-600">{errors.service.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Messaggio *
          </label>
          <textarea
            {...register('message')}
            id="message"
            rows={5}
            className="input-field resize-none"
            placeholder="Descrivi la tua richiesta..."
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <span>{isSubmitting ? 'Invio in corso...' : 'Invia Messaggio'}</span>
          <Send className="w-5 h-5" />
        </button>

        <p className="text-xs text-gray-500 text-center">
          Rispondiamo entro 24 ore. I tuoi dati sono protetti secondo la nostra{' '}
          <a href="/privacy" className="text-omnia-orange hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </div>
  );
}
