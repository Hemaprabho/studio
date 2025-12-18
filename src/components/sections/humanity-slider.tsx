"use client";

import { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const texts = {
    0: 'The investigation yielded empirical data that substantiates the hypothesis. The methodology involved a quantitative analysis of predefined variables over a specified temporal period. The conclusion is that a statistically significant correlation exists.',
    50: 'Our research found data that backs up our initial idea. We used a quantitative method, looking at specific variables over a set amount of time. The main takeaway is that there\'s a pretty strong link between them.',
    100: 'So, we looked into it and, yeah, the data pretty much proves our theory. Basically, we just measured a few things for a while. And you know what? It turns out there\'s a real connection there. It\'s actually pretty clear.'
};

export default function HumanitySlider() {
    const [value, setValue] = useState([100]);

    const displayedText = useMemo(() => {
        const level = value[0];
        if (level < 25) return texts[0];
        if (level < 75) return texts[50];
        return texts[100];
    }, [value]);

    const textKey = useMemo(() => {
        const level = value[0];
        if (level < 25) return 0;
        if (level < 75) return 50;
        return 100;
    }, [value]);
    
    return (
        <section className="py-24 sm:py-32 px-4 bg-background">
            <div className="mx-auto max-w-3xl text-center">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground"
                >
                    Feel The Difference
                </motion.h2>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mt-4 text-lg text-white/70"
                >
                    Drag the slider to experience the transformation in real-time. Go from robotic to remarkably human.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Card className="relative mt-12 text-left p-8 bg-card border-white/10 backdrop-blur-lg shadow-xl transition-all duration-500 overflow-hidden min-h-[14rem] flex items-center">
                        <div 
                            className="absolute inset-0 transition-opacity duration-500" 
                            style={{
                                background: `radial-gradient(circle at center, hsl(var(--foreground) / ${value[0] / 100 * 0.05}) 0%, transparent 70%)`,
                            }}
                        ></div>
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={textKey}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className={cn(
                                    "text-lg md:text-xl leading-relaxed transition-all duration-300 relative z-10",
                                    value[0] < 25 ? 'font-code text-white/60' : 'font-body text-white/90'
                                )}>
                                {displayedText}
                            </motion.p>
                        </AnimatePresence>
                    </Card>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-12"
                >
                    <Slider
                        defaultValue={[100]}
                        max={100}
                        step={1}
                        onValueChange={setValue}
                        className="w-full"
                    />
                    <div className="mt-4 flex justify-between font-code text-sm text-white/50">
                        <span className="flex items-center gap-2"><Bot className="h-4 w-4"/> Robotic</span>
                        <span className="flex items-center gap-2">Human <User className="h-4 w-4"/></span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
