
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Stars, WandSparkles } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { cn } from '@/lib/utils';
import { useMousePosition } from '@/hooks/use-mouse-position';
import { GlowingButton } from '../glowing-button';

const roboticText = `Input your AI-generated text here. For example: "The aforementioned study indicates a significant correlation between variables, necessitating further investigation to ascertain causality."`;
const humanizedText = `So, this study? It's basically saying there's a link between these things. But, we still need to dig deeper to see if one actually causes the other.`;

const GridBackground = () => {
    const { x, y } = useMousePosition();
    const [size, setSize] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (ref.current) {
            setSize(ref.current.offsetWidth);
        }
        const handleResize = () => {
             if (ref.current) {
                setSize(ref.current.offsetWidth);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);

    }, []);

    const
        maskedImage = `radial-gradient(circle at ${x}px ${y}px, black 25px, transparent 15%)`,
        maskedImage2 = `radial-gradient(circle at ${x}px ${y}px, black 50px, transparent 45%)`,
        maskedImage3 = `radial-gradient(circle at ${x}px ${y}px, black 100px, transparent 55%)`;

    return (
        <div ref={ref} className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
             <div className="absolute inset-0 z-[-1] bg-grid-white/10 [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]"></div>
            <div
                className="absolute inset-0 h-full w-full bg-background bg-grid-white/10"
                style={{
                    WebkitMaskImage: maskedImage3,
                    maskImage: maskedImage3,
                }}
            ></div>
             <div
                className="absolute inset-0 h-full w-full bg-background bg-grid-white/20"
                style={{
                    WebkitMaskImage: maskedImage2,
                    maskImage: maskedImage2,
                }}
            ></div>

            <div
                className="absolute inset-0 h-full w-full bg-background bg-grid-accent/70"
                style={{
                    WebkitMaskImage: maskedImage,
                    maskImage: maskedImage,
                }}
            ></div>
        </div>
    );
};


export default function Hero() {

  return (
    <section 
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-40 pb-20 text-center"
    >
        <GridBackground />
        
        <div className="relative z-10 flex flex-col items-center">
             <Button variant="outline" size="sm" className="rounded-full bg-black/30 border-white/10 backdrop-blur-sm text-sm text-white/80 hover:text-white hover:bg-black/50 animate-fade-in-up">
                <Stars className="h-4 w-4 mr-2 text-accent" />
                New: Our AI integration just landed
            </Button>
            
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter
                animate-fade-in-up mt-6 animate-glow-text
                bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
                style={{ animationDelay: '0.1s' }}
            >
                AI Intelligence. Human Soul.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/70 animate-fade-in-up z-10" style={{ animationDelay: '0.2s' }}>
                Transform robotic AI text into authentic, engaging content that connects with your audience.
            </p>

            <div className="mt-8 z-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <GlowingButton>
                    Start Humanizing Now <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </GlowingButton>
            </div>
        </div>
        
        <div className="relative w-full max-w-4xl mt-20 animate-fade-in-up z-10" style={{ animationDelay: '0.4s' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-32 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.2)_0%,transparent_70%)] pointer-events-none" />
            <div className="group rounded-2xl border border-white/10 bg-black/30 shadow-2xl backdrop-blur-md">
                <div className="p-1.5 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-1.5 pl-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80 group-hover:bg-red-500 transition-colors"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80 group-hover:bg-yellow-500 transition-colors"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80 group-hover:bg-green-500 transition-colors"></div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
                    <Textarea
                        placeholder="Your robotic text..."
                        defaultValue={roboticText}
                        className="h-full min-h-[180px] w-full resize-none border-0 bg-zinc-950/80 p-4 font-code text-sm text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-bl-xl"
                    />
                    <div className="relative h-full min-h-[180px] w-full overflow-y-auto rounded-br-xl bg-zinc-950/50 p-4 font-body text-left text-sm text-white/90">
                         <div className="absolute top-2 right-2 flex items-center gap-2 text-accent/80">
                            <WandSparkles className="h-5 w-5" />
                            <span className="font-bold text-sm">Humanized</span>
                         </div>
                        <p className="whitespace-pre-wrap">
                            {humanizedText}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
