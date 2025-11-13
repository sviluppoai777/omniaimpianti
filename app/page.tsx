import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ServicesOverview from '@/components/ServicesOverview';
import WhyOmnia from '@/components/WhyOmnia';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ServicesOverview />
      <WhyOmnia />
      <Testimonials />
      <Footer />
    </main>
  );
}
