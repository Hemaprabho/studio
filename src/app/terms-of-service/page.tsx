import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background antialiased">
      <div className="absolute inset-0 -z-10 h-full w-full bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      <Navbar />
      <main className="flex-1 px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-headline text-center text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground">
            Terms of Service
          </h1>
          <p className="mt-6 text-center text-lg text-white/70">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <div className="prose prose-invert prose-lg mx-auto mt-12 text-white/80 space-y-6">
            <p>By accessing the website at Ghostwriter AI, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>

            <h2 className="text-white font-headline font-extrabold tracking-tighter">1. Use License</h2>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on Ghostwriter AI's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>

            <h2 className="text-white font-headline font-extrabold tracking-tighter">2. Disclaimer</h2>
            <p>The materials on Ghostwriter AI's website are provided on an 'as is' basis. Ghostwriter AI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
            
            <h2 className="text-white font-headline font-extrabold tracking-tighter">3. Limitations</h2>
            <p>In no event shall Ghostwriter AI or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Ghostwriter AI's website, even if Ghostwriter AI or a Ghostwriter AI authorized representative has been notified orally or in writing of the possibility of such damage.</p>

            <h2 className="text-white font-headline font-extrabold tracking-tighter">4. Academic Integrity</h2>
            <p>Ghostwriter AI is designed to assist users in improving their writing and overcoming writer's block. It is intended to be used as a writing aid, not as a tool for academic dishonesty. Users are solely responsible for ensuring their work complies with the academic integrity policies of their respective institutions. Misuse of this tool for plagiarism or cheating is strictly prohibited and is a violation of these terms.</p>

            <h2 className="text-white font-headline font-extrabold tracking-tighter">5. Modifications</h2>
            <p>Ghostwriter AI may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.</p>

            <h2 className="text-white font-headline font-extrabold tracking-tighter">6. Governing Law</h2>
            <p>These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction of the website owner and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
