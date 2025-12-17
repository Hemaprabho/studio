"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { GlowingButton } from '../glowing-button';

export default function Hero() {
    const roboticText = `Input your AI-generated text here. For example: "The aforementioned study indicates a significant correlation between variables, necessitating further investigation to ascertain causality." It appears robotic, formal, and lacks a natural human flow. The vocabulary is overly complex and the sentence structure is monotonous.`;
    const humanizedText = `So, this study? It's basically saying there's a link between these things. But, we still need to dig deeper to see if one actually causes the other. You know? It's just... missing that human touch. It feels like a machine wrote it.`;

  return (
    <section 
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-32 pb-20 text-center"
    >
        <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-20"
                src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        </div>
        
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter
            animate-fade-in-up
            bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent
            relative z-10"
        >
            AI Intelligence. Human Soul.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70 animate-fade-in-up z-10" style={{ animationDelay: '0.2s' }}>
            Transform robotic AI text into authentic, engaging content that connects with your audience.
            It's not just about what you say, but how you say it.
        </p>

        <div className="mt-8 z-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105 shadow-[0_0_20px_theme(colors.primary/0.3)]">
                Start Humanizing <Sparkles className="ml-2 h-5 w-5" />
            </Button>
        </div>

        <div className="mt-16 w-full max-w-5xl z-10 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-2 md:gap-4 rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-md shadow-2xl">
                <Textarea
                    placeholder="Your robotic text..."
                    defaultValue={roboticText}
                    className="h-64 w-full resize-none border-0 bg-transparent p-4 font-code text-base text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                />

                <div className="relative flex items-center justify-center my-4 md:my-0">
                    <div className="h-full w-px bg-white/10"></div>
                    <div className="absolute h-16 w-1 animate-pulse-beam-subtle rounded-full bg-accent shadow-[0_0_10px_2px] shadow-accent/30"></div>
                </div>
                
                <div className="h-64 w-full overflow-y-auto rounded-lg bg-transparent p-4 font-body text-left text-base text-white/90">
                    <p className="whitespace-pre-wrap" style={{ textShadow: '0 0 5px hsl(var(--accent) / 0.2)' }}>
                        {humanizedText}
                    </p>
                </div>
            </div>
        </div>

    </section>
  );
}
