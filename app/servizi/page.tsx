import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SERVICES } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'I Nostri Servizi | OMNIA IMPIANTI',
  description: 'Scopri tutti i servizi OMNIA: fotovoltaico, impianti elettrici, termici e idrosanitari. Soluzioni complete per casa, condominio e azienda.',
};

export default function ServiziPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero */}
        <section className="bg-gradient-to-br from-omnia-dark via-gray-800 to-omnia-dark text-white py-20">
          <div className="section-container text-center">
            <h1 className="font-display font-bold mb-6">
              Tutti i nostri <span className="text-omnia-orange">Servizi</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Soluzioni complete per ogni esigenza. Un unico partner per tutti i tuoi impianti.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-container">
          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/servizi/${service.slug}`}
                className="group card hover:border-2 hover:border-omnia-orange transition-all"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="text-5xl">{service.icon}</div>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-omnia-dark mb-2">
                      {service.name}
                    </h2>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-gray-700">
                      <span className="text-omnia-orange mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center space-x-2 text-omnia-orange font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Scopri di più</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-omnia-orange to-omnia-red text-white py-16">
          <div className="section-container text-center">
            <h2 className="text-3xl font-display font-bold mb-4">
              Hai bisogno di più servizi?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Risparmia combinando più servizi. Richiedi un preventivo integrato.
            </p>
            <Link href="/preventivo" className="btn-secondary bg-white text-omnia-orange hover:bg-omnia-light">
              Configura il tuo Preventivo
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
