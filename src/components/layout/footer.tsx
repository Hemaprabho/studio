export default function Footer() {
    return (
        <footer className="border-t border-white/10 py-8 px-4">
            <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span className="font-headline text-lg font-bold text-white">Ghostwriter AI</span>
                </div>
                
                <p className="text-center text-sm text-white/40">
                    &copy; {new Date().getFullYear()} Ghostwriter AI. All rights reserved.
                </p>

                 <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <span className="text-sm text-white/60 font-code">System Status: Nominal</span>
                </div>
            </div>
        </footer>
    );
}
