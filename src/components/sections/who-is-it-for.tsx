'use client';

import { motion } from 'framer-motion';
import { PenTool, Briefcase, GraduationCap, Code } from 'lucide-react';
import { Card } from '../ui/card';

const userTypes = [
  {
    icon: PenTool,
    title: 'Content Creators',
    description: "Beat writer's block and scale your content production without sacrificing quality or your unique voice.",
  },
  {
    icon: Briefcase,
    title: 'Marketers',
    description: 'Create authentic marketing copy that connects with your audience and bypasses spam filters.',
  },
  {
    icon: GraduationCap,
    title: 'Students & Academics',
    description: 'Ensure your essays and papers are original and meet academic integrity standards effortlessly.',
  },
  {
    icon: Code,
    title: 'Developers',
    description: 'Generate human-readable documentation and code comments that are clear and easy to understand.',
  },
];

export default function WhoIsItFor() {
  return (
    <section className="py-24 sm:py-32 px-4 bg-background">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter text-white">Who Is This For?</h2>
        <p className="mt-4 text-lg text-white/70 max-w-3xl mx-auto">
          Whether you're a student, a professional, or a creative, Ghostwriter AI empowers you to write with confidence.
        </p>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {userTypes.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="group"
            >
              <Card className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-card/80 border border-white/10 hover:border-white/20 transition-all duration-300 h-full hover:-translate-y-2">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/10 text-foreground mb-6 transition-transform duration-300 group-hover:scale-110">
                  <user.icon className="h-8 w-8" />
                </div>
                <h3 className="font-headline text-xl text-white">{user.title}</h3>
                <p className="mt-2 text-white/60 flex-grow">{user.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
