'use client';

import { motion } from 'framer-motion';
import { FileInput, Scan, Bot, Sparkles } from 'lucide-react';
import { Card } from '../ui/card';

const steps = [
  {
    icon: FileInput,
    title: '1. Input Your Text',
    description: 'Paste your AI-generated content directly into our editor. No matter the source, we can handle it.',
  },
  {
    icon: Scan,
    title: '2. Analyze & Understand',
    description: "Our AI analyzes the text's structure, tone, and your personal writing style to understand the core message.",
  },
  {
    icon: Bot,
    title: '3. Humanize',
    description: 'We rewrite your content, infusing it with natural language, authentic phrasing, and your unique voice.',
  },
  {
    icon: Sparkles,
    title: '4. Perfected Output',
    description: 'Receive undetectable, plagiarism-free content that reads as if it was written by a human from the start.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="font-headline text-4xl md:text-5xl text-white">How It Works</h2>
        <p className="mt-4 text-lg text-white/70 max-w-3xl mx-auto">
          Transforming your AI content into authentic, human-like text is a simple four-step process.
        </p>
        <div className="relative mt-16">
          <div className="absolute left-1/2 -translate-x-1/2 top-8 h-full w-px bg-white/10 hidden md:block" />
          <div className="absolute top-8 left-0 w-full h-px bg-white/10 block md:hidden" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
              >
                <Card className="relative p-8 h-full bg-card border-white/10 text-left">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-6">
                        <step.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-headline text-xl text-white">{step.title}</h3>
                    <p className="mt-2 text-white/60">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
