import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import ProblemStatement from '@/sections/ProblemStatement';
import Architecture from '@/sections/Architecture';
import DynamicStrip from '@/components/DynamicStrip';
import Features from '@/sections/Features';
import Components from '@/sections/Components';
import LiveDemo from '@/sections/LiveDemo';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-beige-50 text-beige-900 selection:bg-electric-blue selection:text-white">
      <Navbar />
      <Hero />
      <ProblemStatement />
      <Architecture />
      <DynamicStrip />
      <Features />
      <Components />
      <LiveDemo />
      <Footer />
    </main>
  );
}
