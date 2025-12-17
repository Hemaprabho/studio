import Navbar from '@/components/layout/navbar';
import Hero from '@/components/sections/hero';
import DetectorGraveyard from '@/components/sections/detector-graveyard';
import BentoGrid from '@/components/sections/bento-grid';
import HumanitySlider from '@/components/sections/humanity-slider';
import Pricing from '@/components/sections/pricing';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background antialiased">
      <div className="absolute inset-0 -z-10 h-full w-full bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DetectorGraveyard />
        <BentoGrid />
        <HumanitySlider />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
