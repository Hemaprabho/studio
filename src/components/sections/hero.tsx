"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { useMousePosition } from '@/hooks/use-mouse-position';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { x, y } = useMousePosition();
    
    const [lightStyle, setLightStyle] = useState({});

    useEffect(() => {
        if (containerRef.current) {
            const { left, top } = containerRef.current.getBoundingClientRect();
            setLightStyle({
                '--light-x': `${x - left}px`,
                '--light-y': `${y - top}px`,
            });
        }
    }, [x, y]);

    const roboticText = `Input your AI-generated text here. For example: "The aforementioned study indicates a significant correlation between variables, necessitating further investigation to ascertain causality." It appears robotic, formal, and lacks a natural human flow. The vocabulary is overly complex and the sentence structure is monotonous.`;

    const humanizedText = `So, this study? It's basically saying there's a link between these things. But, we still need to dig deeper to see if one actually causes the other. You know? It's just... missing that human touch. It feels like a machine wrote it.`;

  return (
    <section 
        ref={containerRef}
        style={lightStyle as React.CSSProperties}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-32 pb-20 text-center"
    >
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_var(--light-x)_var(--light-y),hsl(var(--primary)/0.15),transparent_40%)]" />
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter
            bg-gradient-to-b from-zinc-300 to-zinc-500 bg-clip-text text-transparent
            relative z-10"
        >
            AI Intelligence. Human Soul.
        </h1>
        <div className="mt-12 w-full max-w-5xl z-10">
            <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-2 md:gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-2xl">
                <Textarea
                    placeholder="Your robotic text..."
                    defaultValue={roboticText}
                    className="h-64 w-full resize-none border-0 bg-transparent p-4 font-code text-base text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                />

                <div className="relative flex items-center justify-center my-4 md:my-0">
                    <div className="h-full w-px bg-white/10"></div>
                    <div className="absolute h-24 w-1 animate-pulse-beam rounded-full bg-primary shadow-[0_0_15px_5px] shadow-primary/50"></div>
                </div>
                
                <div className="h-64 w-full overflow-y-auto rounded-lg bg-transparent p-4 font-body text-left text-base text-white/90">
                    <p className="whitespace-pre-wrap" style={{ textShadow: '0 0 8px hsl(var(--primary) / 0.3)' }}>
                        {humanizedText}
                    </p>
                </div>
            </div>
        </div>

        <p className="mt-8 animate-flicker font-code text-sm text-white/60 z-10">
            99.9% Stealth. 100% You.
        </p>
    </section>
  );
}
