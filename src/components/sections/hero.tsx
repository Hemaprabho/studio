"use client";

import React from 'react';
import Link from 'next/link';
import { GlowingButton } from '../glowing-button';
import { motion } from 'framer-motion';

const roboticText = `Input your AI-generated text here. For example: "The aforementioned study indicates a significant correlation between variables, necessitating further investigation to ascertain causality."`;
const humanizedText = `So, this study? It's basically saying there's a link between these things. But, we still need to dig deeper to see if one actually causes the other.`;

export default function Hero() {

  return (
    <section 
        className="relative flex flex-col items-center justify-center overflow-hidden px-4 pt-40 pb-20 text-center"
    >
        <div className="absolute top-0 left-0 -z-20 h-full w-full bg-background" />
        <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-b from-background via-background/80 to-transparent" />

        <div className="relative z-10 flex flex-col items-center">
            <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter"
            >
                <span className="bg-gradient-to-b from-foreground to-foreground/30 bg-clip-text text-transparent">
                  Undetectable AI.
                </span>
            </motion.h1>
            <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter"
            >
                <span className="bg-gradient-to-b from-foreground to-foreground/30 bg-clip-text text-transparent">
                  Unmistakably Human.
                </span>
            </motion.h1>
            <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
                className="mt-6 max-w-2xl text-lg text-white/70 z-10"
            >
                Transform robotic AI text into authentic, engaging content that bypasses every detector and connects with your audience.
            </motion.p>

            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                className="mt-8 z-10"
            >
              <Link href="https://tally.so/r/44BBpr" target="_blank">
                <GlowingButton>
                  Join the Waitlist
                </GlowingButton>
              </Link>
            </motion.div>
        </div>
        
        <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl mt-24 z-10"
        >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-48 bg-[radial-gradient(ellipse_at_center,hsl(var(--foreground)/0.05)_0%,transparent_60%)] pointer-events-none" />
            <div className="group rounded-xl border border-white/10 bg-card/80 shadow-2xl backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_40px_hsl(var(--foreground)/0.1)]">
                <div className="flex h-full flex-col">
                    <div className="p-6 border-b border-white/10">
                        <p className="font-code text-sm text-white/60">Input</p>
                        <p className="font-body text-white/90 mt-2 h-20 overflow-y-auto">{roboticText}</p>
                    </div>
                    <div className="p-6 bg-background/50 rounded-b-xl">
                        <p className="font-code text-sm text-primary">Output</p>
                        <p className="font-body text-white mt-2 h-20 overflow-y-auto">{humanizedText}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    </section>
  );
}
