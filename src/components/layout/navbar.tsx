"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-120%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 p-4"
    >
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-background/50 p-2 pl-6 pr-2 shadow-lg backdrop-blur-md">
            <Link href="/" className="flex items-center gap-3">
                <Image 
                    src="https://mwljmmnnvbfknjweybai.supabase.co/storage/v1/object/public/ghostwriter/Gemini_Generated_Image_dy1sthdy1sthdy1s%20(2).png" 
                    alt="Ghostwriter AI Logo"
                    width={28}
                    height={28}
                    className="w-7 h-7"
                />
                <span className="font-headline text-xl font-bold text-white">
                    Ghostwriter AI
                </span>
            </Link>
            <nav className="flex items-center gap-4">
                <Button className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                    <Link href="https://tally.so/r/44BBpr" target="_blank">
                      Join the Waitlist <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </nav>
        </div>
    </motion.header>
  );
}
