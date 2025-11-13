import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SERVICES } from '@/lib/constants';
import { CheckCircle, ArrowRight, Phone } from 'lucide-react';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    return {
      title: 'Servizio non trovato',
    };
  }

  return {
    title: `${service.name} | OMNIA IMPIANTI`,
    description: service.description,
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const colorMap = {
    green: { bg: 'from-green-500 to-emerald-600', text: 'text-green-600' },
    orange: { bg: 'from-orange-500 to-amber-600', text: 'text-orange-600' },
    red: { bg: 'from-red-500 to-rose-600', text: 'text-red-600' },
    blue: { bg: 'from-blue-500 to-sky-600', text: 'text-blue-600' },
  };

  const colors = colorMap[service.color as keyof typeof colorMap];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero */}
        <section className={`bg-gradient-to-br ${colors.bg} text-white py-20`}>
          <div className="section-container">
            <div className="max-w-4xl">
              <div className="text-6xl mb-6">{service.icon}</div>
              <h1 className="font-display font-bold mb-6">{service.name}</h1>
              <p className="text-2xl opacity-90 mb-8">{service.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/preventivo" className="btn-primary bg-white text-omnia-orange hover:bg-omnia-light">
                  Richiedi Preventivo
                </Link>
                <a href="tel:+393331234567" className="btn-secondary border-white text-white hover:bg-white hover:text-omnia-orange">
                  <Phone className="w-5 h-5 mr-2" />
                  Chiamaci Ora
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section-container">
          <h2 className="text-center mb-12">
            Cosa include il servizio <span className={colors.text}>{service.name}</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, idx) => (
              <div key={idx} className="card flex items-start space-x-4">
                <CheckCircle className={`w-6 h-6 ${colors.text} flex-shrink-0 mt-1`} />
                <p className="text-gray-700">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="section-container bg-omnia-light">
          <h2 className="text-center mb-12">Come funziona</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Contatto', desc: 'Richiedi un preventivo online o telefonicamente' },
              { step: '02', title: 'Sopralluogo', desc: 'Visita gratuita per valutare le tue esigenze' },
              { step: '03', title: 'Preventivo', desc: 'Preventivo dettagliato entro 24 ore' },
              { step: '04', title: 'Realizzazione', desc: 'Installazione professionale con garanzia' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className={`text-5xl font-display font-bold ${colors.text} mb-4`}>
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">
                Perché scegliere OMNIA per{' '}
                <span className={colors.text}>{service.name}</span>
              </h2>
              <div className="space-y-4">
                {[
                  'Professionisti certificati e qualificati',
                  'Materiali di prima qualità',
                  'Garanzie estese su lavori e materiali',
                  'Assistenza post-vendita h24',
                  'Rispetto dei tempi concordati',
                  'Prezzi trasparenti, nessun costo nascosto',
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle className={`w-6 h-6 ${colors.text} flex-shrink-0 mt-1`} />
                    <p className="text-lg text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-200 rounded-2xl aspect-square flex items-center justify-center">
              <p className="text-gray-500 text-lg">Immagine servizio</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={`bg-gradient-to-br ${colors.bg} text-white py-16`}>
          <div className="section-container text-center">
            <h2 className="text-3xl font-display font-bold mb-4">
              Pronto a iniziare?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Richiedi un preventivo gratuito e senza impegno per {service.name}
            </p>
            <Link
              href="/preventivo"
              className="btn-primary bg-white text-omnia-orange hover:bg-omnia-light inline-flex items-center space-x-2"
            >
              <span>Richiedi Preventivo Gratuito</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
