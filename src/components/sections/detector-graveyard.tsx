"use client";

import { CheckCircle2 } from 'lucide-react';

const logos = [
  { name: 'Turnitin', id: 'turnitin' },
  { name: 'GPTZero', id: 'gptzero' },
  { name: 'Originality.ai', id: 'originality' },
  { name: 'Copyleaks', id: 'copyleaks' },
  { name: 'Sapling', id: 'sapling' },
  { name: 'Scribbr', id: 'scribbr' },
  { name: 'Grammarly', id: 'grammarly' },
  { name: 'ContentScale', id: 'contentscale' },
];

const LogoItem = ({ name }: { name: string }) => (
    <div className="group relative flex h-24 items-center justify-center px-12">
        <span className="font-headline text-3xl text-white/30 transition-all duration-300 group-hover:text-transparent group-hover:scale-90">
            {name}
        </span>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
            <CheckCircle2 className="h-8 w-8 text-green-400 animate-in fade-in zoom-in" />
            <span className="font-bold text-green-400 tracking-widest animate-in fade-in zoom-in delay-100">BYPASSED</span>
        </div>
    </div>
);

export default function DetectorGraveyard() {
  const allLogos = [...logos, ...logos, ...logos, ...logos]; // Duplicate for infinite scroll effect

  return (
    <section className="w-full py-16 md:py-24 bg-black/30 border-y border-white/5">
        <h2 className="text-center text-sm font-code text-white/40 tracking-widest mb-12">WORKS WITH ALL MAJOR AI DETECTORS</h2>
        <div className="w-full overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {allLogos.map((logo, index) => (
                    <LogoItem key={`${logo.id}-${index}`} name={logo.name} />
                ))}
            </div>
        </div>
    </section>
  );
}
