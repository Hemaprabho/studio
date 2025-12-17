"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import WaitlistDialog from '@/components/waitlist-dialog';

const roboticText = `Input your AI-generated text here. For example: "The aforementioned study indicates a significant correlation between variables, necessitating further investigation to ascertain causality."`;
const humanizedText = `So, this study? It's basically saying there's a link between these things. But, we still need to dig deeper to see if one actually causes the other.`;

export default function Hero() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <>
      <section 
          className="relative flex flex-col items-center justify-center overflow-hidden px-4 pt-40 pb-20 text-center"
      >
          <div className="absolute top-0 left-0 -z-20 h-full w-full bg-background" />
          <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-b from-background via-background/80 to-transparent" />

          <div className="relative z-10 flex flex-col items-center">
              <Button variant="outline" size="sm" className="rounded-full bg-background/30 border-white/10 backdrop-blur-sm text-sm text-white/80 hover:text-white hover:bg-black/50 animate-fade-in-up">
                  <Sparkles className="h-4 w-4 mr-2 text-accent" />
                  V2 Launch: Unmatched Humanization & Stealth
              </Button>
              
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter
                  animate-fade-in-up mt-6
                  bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
                  style={{ animationDelay: '0.1s' }}
              >
                  Undetectable AI.
              </h1>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter
                  animate-fade-in-up
                  bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
                  style={{ animationDelay: '0.2s' }}
              >
                  Unmistakably Human.
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70 animate-fade-in-up z-10" style={{ animationDelay: '0.3s' }}>
                  Transform robotic AI text into authentic, engaging content that bypasses every detector and connects with your audience.
              </p>

              <div className="mt-8 z-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <Button size="lg" className="group rounded-full bg-primary text-primary-foreground h-14 px-8 text-lg font-bold" onClick={() => setIsWaitlistOpen(true)}>
                      Join the Waitlist <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
              </div>
          </div>
          
          <div className="relative w-full max-w-xl mt-20 animate-fade-in-up z-10" style={{ animationDelay: '0.5s' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-32 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.15)_0%,transparent_70%)] pointer-events-none" />
              <div className="group rounded-xl border border-white/10 bg-card/80 shadow-2xl backdrop-blur-md">
                  <div className="flex h-full flex-col">
                      <div className="p-4 border-b border-white/10">
                          <p className="font-code text-sm text-white/60">Input</p>
                          <p className="font-body text-white/90 mt-2 h-20 overflow-y-auto">{roboticText}</p>
                      </div>
                      <div className="p-4 bg-background/50 rounded-b-xl">
                          <p className="font-code text-sm text-accent">Output</p>
                          <p className="font-body text-white mt-2 h-20 overflow-y-auto">{humanizedText}</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>
      <WaitlistDialog open={isWaitlistOpen} onOpenChange={setIsWaitlistOpen} />
    </>
  );
}
