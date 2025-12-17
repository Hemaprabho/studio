'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase/client';

export default function WaitlistDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const joinWaitlist = async (email: string) => {
    if (!firestore) {
      throw new Error('Firestore is not ready.');
    }
    if (!email || !email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    await addDoc(collection(firestore, 'waitlist'), {
      email,
      timestamp: serverTimestamp(),
    });
    return { success: true };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isClient || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Connecting to servers...',
        description: 'Please wait a moment and try again.',
      });
      return;
    }
    setIsLoading(true);
    try {
      await joinWaitlist(email);
      toast({
        title: "You're on the list!",
        description: "Thanks for joining the waitlist. We'll be in touch soon.",
      });
      onOpenChange(false);
      setEmail('');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: error.message || 'There was a problem with your request.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-background border-white/10 rounded-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-white">Join the Waitlist</DialogTitle>
            <DialogDescription className="text-white/60">
              Be the first to know when Ghostwriter AI goes live.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-zinc-900 border-zinc-700 text-white h-12 text-base"
                disabled={!isClient || !firestore}
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isLoading || !isClient || !firestore} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 font-bold text-base">
                {isLoading ? 'Joining...' : 'Join Waitlist'}
              </Button>
            </DialogFooter>
          </form>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
