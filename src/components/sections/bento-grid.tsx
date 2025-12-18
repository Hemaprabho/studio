"use client";

import React from 'react';
import { Lock, Search, FileText, Bot, Languages, PenTool, Sparkles, BrainCircuit } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const BentoCard = ({ children, className, ...props }: React.ComponentProps<typeof Card>) => (
    <motion.div
        whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
        className="h-full"
    >
        <Card className={cn("bg-white/5 border-white/10 backdrop-blur-lg shadow-xl flex flex-col p-6 h-full", className)} {...props}>
            {children}
        </Card>
    </motion.div>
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
        <div className="w-full h-40 flex justify-center items-center gap-1 mt-auto">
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

const FeatureCard = ({ icon: Icon, title, description, className, iconClassName }: { icon: React.ElementType, title: string, description: string, className?: string, iconClassName?: string}) => (
    <BentoCard className={cn("relative overflow-hidden group", className)}>
        <div className="absolute -inset-px bg-gradient-to-r from-accent to-primary rounded-xl opacity-0 group-hover:opacity-70 transition-opacity duration-300" />
        <div className="relative z-10">
            <h3 className="font-headline text-2xl">{title}</h3>
            <p className="text-white/70 mt-2 text-sm">{description}</p>
        </div>
        <div className={cn("absolute -bottom-4 -right-4 h-24 w-24 text-white/10 transition-transform duration-300 group-hover:scale-110", iconClassName)}>
            <Icon className="h-full w-full" />
        </div>
    </BentoCard>
);

export default function BentoGrid() {
    return (
        <section className="py-24 px-4 md:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[18rem] gap-6">
                    <BentoCard className="md:col-span-2 row-span-2 justify-between">
                        <div>
                            <h3 className="font-headline text-3xl">Voice Clone</h3>
                            <p className="text-white/70 mt-2">The AI learns your unique writing style, making every piece of text unmistakably yours.</p>
                        </div>
                        <AnimatedWaveform />
                    </BentoCard>
                    <FeatureCard icon={Search} title="SEO Guard" description="Humanize content without losing keyword rankings." />
                    <FeatureCard icon={Bot} title="Bypass Detection" description="Evade all major AI detectors with confidence." />
                    <FeatureCard icon={Sparkles} title="Content Rewriter" description="Rewrite and enhance existing content instantly." />
                    <FeatureCard icon={BrainCircuit} title="Brand Voice" description="Maintain a consistent brand voice across all content." />
                    <FeatureCard icon={Languages} title="Multi-Language" description="Humanize text in multiple languages." />
                    <FeatureCard icon={PenTool} title="Plagiarism Free" description="Ensure your content is original and plagiarism-free." />
                </div>
            </div>
        </section>
    );
}
