"use client";

import React from 'react';
import { Lock, Search, FileText, Bot, Languages, PenTool, Sparkles, BrainCircuit } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const BentoCard = ({ children, className, ...props }: React.ComponentProps<typeof Card>) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="h-full"
    >
        <Card className={cn("bg-card/50 border-white/10 backdrop-blur-lg shadow-xl flex flex-col p-6 h-full relative overflow-hidden group", className)} {...props}>
            <div className="absolute -inset-px bg-gradient-to-r from-white/10 to-white/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 h-full flex flex-col">
                {children}
            </div>
        </Card>
    </motion.div>
);

const AnimatedWaveform = () => {
    const [time, setTime] = React.useState(0);
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
        let frameId: number;
        const animate = (timestamp: number) => {
            setTime(timestamp);
            frameId = requestAnimationFrame(animate);
        };
        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, []);

    if (!isMounted) {
        return (
            <div className="w-full h-full min-h-[10rem] flex justify-center items-center gap-1.5 mt-auto -mb-6 -ml-6 -mr-6 px-6 overflow-hidden">
                {Array.from({ length: 60 }).map((_, i) => (
                    <span
                        key={i}
                        className="w-1.5 rounded-full bg-gradient-to-t from-white/20 to-white/70"
                        style={{ height: `10px` }}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="w-full h-full min-h-[10rem] flex justify-center items-center gap-1.5 mt-auto -mb-6 -ml-6 -mr-6 px-6 overflow-hidden">
            {Array.from({ length: 60 }).map((_, i) => (
                <span
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-white/20 to-white/70 transition-all duration-300"
                    style={{
                        height: `${10 + 70 * Math.abs(Math.sin(i * 0.2 + time * 0.001) * Math.cos(i * 0.1 + time * 0.0005))}px`
                    }}
                />
            ))}
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, description, expandedDescription, className }: { icon: React.ElementType, title: string, description: string, expandedDescription: string, className?: string}) => (
    <BentoCard className={cn("justify-between", className)}>
        <div>
            <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-foreground" />
            </div>
            <h3 className="font-headline text-2xl">{title}</h3>
            <p className="text-white/70 mt-2 text-sm h-10">{description}</p>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white/60 text-sm">{expandedDescription}</p>
            </div>
        </div>
    </BentoCard>
);

export default function BentoGrid() {
    return (
        <section className="py-24 sm:py-32 px-4 md:px-8">
            <div className="mx-auto max-w-7xl text-center mb-16">
                <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-white">Feature Universe</h2>
                <p className="mt-4 text-lg text-white/70 max-w-3xl mx-auto">
                    An ecosystem of powerful tools designed to give your content a soul.
                </p>
            </div>
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[22rem] gap-6">
                    <BentoCard className="md:col-span-2 lg:col-span-2 row-span-2 group">
                        <div className="flex flex-col h-full">
                            <div className="flex-shrink-0">
                                <h3 className="font-headline text-3xl">Voice Clone</h3>
                                <p className="text-white/70 mt-2 transition-opacity duration-300 group-hover:opacity-0">The AI learns your unique writing style, making every piece of text unmistakably yours.</p>
                                <p className="text-white/60 text-sm mt-2 absolute top-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    Provide a sample of your writing, and our AI will analyze your tone, sentence structure, and vocabulary. The result is content that sounds so much like you, no one will ever suspect it was AI-assisted. Perfect for maintaining brand consistency or personal voice across all your work.
                                </p>
                            </div>
                            <div className="flex-grow flex items-end">
                                <AnimatedWaveform />
                            </div>
                        </div>
                    </BentoCard>
                    <FeatureCard 
                        icon={Search} 
                        title="SEO Guard" 
                        description="Humanize content without losing keyword rankings."
                        expandedDescription="Our algorithm intelligently rewrites your text while protecting your critical SEO keywords, ensuring your content is both human-friendly and search engine-optimized."
                    />
                    <FeatureCard 
                        icon={Bot} 
                        title="Bypass Detection" 
                        description="Evade all major AI detectors with confidence." 
                        expandedDescription="We constantly update our models to stay ahead of detection algorithms from Turnitin, GPTZero, and others. Your content will be flagged as 100% human-written."
                    />
                    <BentoCard className="lg:col-span-2 group">
                        <h3 className="font-headline text-2xl">Batch Processing</h3>
                        <p className="text-white/70 mt-2 text-sm transition-opacity duration-300 group-hover:opacity-0">Process up to 50,000 words at once. Perfect for large documents and ebooks.</p>
                        <p className="text-white/60 text-sm mt-2 absolute top-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                           Tackle large projects with ease. Upload entire manuscripts, reports, or a batch of articles and let Ghostwriter AI humanize them in one go, saving you hours of manual work.
                        </p>
                        <div className="mt-auto -mb-6 -mx-6 h-40 bg-grid-slate-900/[0.04] bg-grid-slate-100/[0.03] [mask-image:linear-gradient(0deg,black,transparent)] flex items-end">
                            <div className="relative w-full h-full">
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-32">
                                    <div className="h-full w-full rounded-t-lg border-t border-x border-white/10 bg-white/5 shadow-inner -skew-x-12 relative">
                                        <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-white/30 animate-pulse"></div>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-1/2 -translate-x-[calc(50%-2rem)] w-[90%] h-24">
                                    <div className="h-full w-full rounded-t-lg border-t border-x border-white/20 bg-white/10 shadow-inner -skew-x-12 relative">
                                        <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-white/50 animate-pulse delay-100"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </BentoCard>
                    <FeatureCard 
                        icon={Sparkles} 
                        title="Content Rewriter" 
                        description="Rewrite and enhance existing content instantly."
                        expandedDescription="Breathe new life into old articles or AI-generated drafts. Enhance clarity, improve flow, and elevate the overall quality of your text in seconds."
                    />
                    <FeatureCard 
                        icon={BrainCircuit} 
                        title="Brand Voice" 
                        description="Maintain a consistent brand voice across all content."
                        expandedDescription="Define a central brand voice profile and ensure every piece of content, from marketing copy to support docs, is perfectly aligned with your brand's identity."
                    />
                </div>
            </div>
        </section>
    );
}
