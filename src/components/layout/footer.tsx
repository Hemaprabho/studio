import { Twitter, Linkedin, Github } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
      <footer className="border-t border-white/10 py-12 px-4 bg-background">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4">
                <h3 className="font-headline text-2xl font-bold text-white">Ghostwriter AI</h3>
                <p className="text-white/60">Undetectable AI. Unmistakably Human.</p>
                <div className="flex gap-4 mt-2">
                    <Link href="#" className="text-white/60 hover:text-white transition-colors"><Twitter size={20} /></Link>
                    <Link href="#" className="text-white/60 hover:text-white transition-colors"><Linkedin size={20} /></Link>
                    <Link href="#" className="text-white/60 hover:text-white transition-colors"><Github size={20} /></Link>
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <h4 className="font-bold text-lg text-white/80">Product</h4>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Features</Link>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Pricing</Link>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Changelog</Link>
            </div>
            <div className="flex flex-col gap-4">
                <h4 className="font-bold text-lg text-white/80">Company</h4>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">About</Link>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Blog</Link>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Contact</Link>
            </div>
            <div className="flex flex-col gap-4">
                <h4 className="font-bold text-lg text-white/80">Legal</h4>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</Link>
            </div>
        </div>
        <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
            <p className="text-center text-sm text-white/40">
                &copy; {new Date().getFullYear()} Ghostwriter AI. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-sm text-white/60 font-code">System Status: Undetected</span>
            </div>
        </div>
      </footer>
    );
}
