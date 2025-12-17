"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import WaitlistDialog from '@/components/waitlist-dialog';


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 p-4">
          <div className={cn(
              "mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-background/50 p-2 pl-6 pr-2 shadow-lg transition-all duration-300 ease-in-out",
              scrolled ? "backdrop-blur-md scale-95" : "backdrop-blur-sm scale-100"
          )}>
              <Link href="/" className="font-headline text-xl font-bold text-white">
                  Ghostwriter AI
              </Link>
              <nav className="flex items-center gap-4">
                  <Button variant="ghost" className="hidden md:flex" onClick={() => setIsWaitlistOpen(true)}>Log In</Button>
                  <Button className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setIsWaitlistOpen(true)}>
                      Join the Waitlist <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
              </nav>
          </div>
      </header>
      <WaitlistDialog open={isWaitlistOpen} onOpenChange={setIsWaitlistOpen} />
    </>
  );
}
