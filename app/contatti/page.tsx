import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contatti | OMNIA IMPIANTI',
  description: 'Contattaci per preventivi, informazioni e assistenza. Siamo a tua disposizione.',
};

export default function ContattiPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero */}
        <section className="bg-gradient-to-br from-omnia-dark via-gray-800 to-omnia-dark text-white py-20">
          <div className="section-container text-center">
            <h1 className="font-display font-bold mb-6">Contattaci</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Siamo qui per rispondere a tutte le tue domande e fornirti il miglior servizio
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-display font-bold mb-6">
                  Informazioni di <span className="text-omnia-orange">Contatto</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-omnia-orange/10 rounded-lg">
                      <Phone className="w-6 h-6 text-omnia-orange" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Telefono</h3>
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
                        className="text-gray-600 hover:text-omnia-orange transition-colors"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-omnia-orange/10 rounded-lg">
                      <Mail className="w-6 h-6 text-omnia-orange" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-gray-600 hover:text-omnia-orange transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-omnia-orange/10 rounded-lg">
                      <MapPin className="w-6 h-6 text-omnia-orange" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Indirizzo</h3>
                      <p className="text-gray-600">
                        {COMPANY_INFO.address.street}<br />
                        {COMPANY_INFO.address.zip} {COMPANY_INFO.address.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-omnia-orange/10 rounded-lg">
                      <Clock className="w-6 h-6 text-omnia-orange" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Orari</h3>
                      <p className="text-gray-600">
                        Lun - Ven: 08:00 - 18:00<br />
                        Sab: 09:00 - 13:00<br />
                        Emergenze: 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center">
                <p className="text-gray-500">Google Maps Placeholder</p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
