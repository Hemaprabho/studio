"use client";

import React from 'react';
import { Lock, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const BentoCard = ({ children, className, ...props }: React.ComponentProps<typeof Card>) => (
    <Card className={cn("bg-white/5 border-white/10 backdrop-blur-lg shadow-xl", className)} {...props}>
        {children}
    </Card>
);

const AnimatedWaveform = () => {
    const [time, setTime] = React.useState(0);

    React.useEffect(() => {
        let frameId: number;
        const animate = (timestamp: number) => {
            setTime(timestamp);
            frameId = requestAnimationFrame(animate);
        };
        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <div className="w-full h-40 flex justify-center items-center gap-1">
            {Array.from({ length: 50 }).map((_, i) => (
                <span
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-primary to-accent transition-all duration-300"
                    style={{
                        height: `${10 + 60 * Math.abs(Math.sin(i * 0.25 + time * 0.0015) * Math.cos(time * 0.0003))}px`
                    }}
                />
            ))}
        </div>
    );
};

const VoiceCloneBox = () => (
    <BentoCard className="col-span-1 md:col-span-2 row-span-2 flex flex-col justify-between p-6">
        <div>
            <h3 className="font-headline text-3xl">Voice Clone</h3>
            <p className="text-white/70 mt-2">The AI learns your unique writing style, making every piece of text unmistakably yours.</p>
        </div>
        <AnimatedWaveform />
    </BentoCard>
);

const SeoGuardBox = () => (
    <BentoCard className="col-span-1 md:col-span-2 relative overflow-hidden p-6">
         <h3 className="font-headline text-3xl">SEO Guard</h3>
        <p className="text-white/70 mt-2">Humanize your content without losing your keyword rankings. Your SEO is locked in.</p>
        <div className="absolute -bottom-4 -right-4 h-32 w-32 text-white/10">
            <Search className="h-full w-full"/>
        </div>
        <div className="absolute bottom-10 left-8">
            <div className="relative animate-float">
                <span className="flex items-center gap-2 rounded-full bg-accent/20 border border-accent/50 px-3 py-1 font-code text-accent text-sm">
                    <Lock className="h-3 w-3" />
                    AI writing
                </span>
            </div>
            <div className="relative animate-float" style={{ animationDelay: '0.5s', left: '4rem', top: '-2rem' }}>
                <span className="flex items-center gap-2 rounded-full bg-primary/20 border border-primary/50 px-3 py-1 font-code text-primary text-sm">
                    <Lock className="h-3 w-3" />
                    content creation
                </span>
            </div>
        </div>
    </BentoCard>
);

const BatchModeBox = () => (
    <BentoCard className="col-span-1 md:col-span-2 p-6">
         <h3 className="font-headline text-3xl">Batch Mode</h3>
         <p className="text-white/70 mt-2">Transform up to 50,000 words at once. Get weeks of work done in seconds.</p>
         <div className="group relative h-24 w-40 mx-auto mt-8">
             {[...Array(5)].map((_, i) => (
                 <div key={i} className={cn(
                     "absolute inset-0 rounded-lg bg-zinc-800 border border-zinc-700 transition-transform duration-300 ease-in-out",
                     "group-hover:rotate-[var(--rotate)] group-hover:translate-x-[var(--x)] group-hover:translate-y-[var(--y)]"
                 )} style={{
                     transform: `rotate(${i*-2}deg) translateX(${i*2}px) translateY(${i*2}px)`,
                     '--rotate': `${(i-2)*5}deg`,
                     '--x': `${(i-2)*10}px`,
                     '--y': `-${Math.abs(i-2)*5}px`,
                     zIndex: 5-i
                 }}>
                     <div className="p-2">
                         <div className="w-1/2 h-2 bg-zinc-700 rounded-full mb-2"></div>
                         <div className="w-full h-1.5 bg-zinc-600 rounded-full mb-1"></div>
                         <div className="w-full h-1.5 bg-zinc-600 rounded-full mb-1"></div>
                         <div className="w-3/4 h-1.5 bg-zinc-600 rounded-full"></div>
                     </div>
                </div>
             ))}
         </div>
    </BentoCard>
);

export default function BentoGrid() {
    return (
        <section className="py-24 px-4 md:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[18rem] gap-6">
                    <VoiceCloneBox />
                    <SeoGuardBox />
                    <BatchModeBox />
                </div>
            </div>
        </section>
    );
}
