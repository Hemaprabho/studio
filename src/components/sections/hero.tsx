"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Stars, WandSparkles } from 'lucide-react';
import { Textarea } from '../ui/textarea';

const roboticText = `Input your AI-generated text here. For example: "The aforementioned study indicates a significant correlation between variables, necessitating further investigation to ascertain causality."`;
const humanizedText = `So, this study? It's basically saying there's a link between these things. But, we still need to dig deeper to see if one actually causes the other.`;


export default function Hero() {

  return (
    <section 
        className="relative flex min-h-[120vh] md:min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-40 pb-20 text-center"
    >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
            <Button variant="outline" size="sm" className="rounded-full bg-black/30 border-white/10 backdrop-blur-sm text-sm text-white/80 hover:text-white hover:bg-black/50">
                <Stars className="h-4 w-4 mr-2 text-accent" />
                New: Our AI integration just landed
            </Button>
            
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tighter
                animate-fade-in-up mt-6
                bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
            >
                AI Intelligence. Human Soul.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/70 animate-fade-in-up z-10" style={{ animationDelay: '0.2s' }}>
                Transform robotic AI text into authentic, engaging content that connects with your audience.
            </p>

            <div className="mt-8 z-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105 shadow-[0_0_20px_theme(colors.primary/0.3)]">
                    Start Humanizing <Sparkles className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </div>
        
        <div className="relative w-full max-w-5xl mt-16 animate-fade-in-up z-10" style={{ animationDelay: '0.6s' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-32 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.3)_0%,transparent_80%)] pointer-events-none" />
            <div className="group rounded-2xl border border-white/10 bg-black/30 shadow-2xl backdrop-blur-md">
                <div className="p-1.5 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 min-h-[250px]">
                    <Textarea
                        placeholder="Your robotic text..."
                        defaultValue={roboticText}
                        className="h-full w-full resize-none border-0 bg-transparent p-2 font-code text-sm text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    <div className="relative h-full w-full overflow-y-auto rounded-lg bg-white/5 p-2 font-body text-left text-sm text-white/90">
                         <WandSparkles className="absolute top-2 right-2 h-5 w-5 text-accent/50" />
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