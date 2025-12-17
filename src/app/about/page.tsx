import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background antialiased">
      <div className="absolute inset-0 -z-10 h-full w-full bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      <Navbar />
      <main className="flex-1 px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            About Ghostwriter AI
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/70">
            We believe in a future where AI enhances human creativity, not replaces it. Ghostwriter AI was born from the idea that the best content comes from a partnership between machine intelligence and the human soul.
          </p>
        </div>
        <div className="mx-auto max-w-4xl mt-16 text-left space-y-8 text-white/80">
            <p>
                In a world flooded with generic, robotic-sounding content, we saw a need for a tool that could restore authenticity. AI is powerful, but it often lacks the nuance, emotion, and unique voice that makes writing compelling. That's where Ghostwriter AI comes in.
            </p>
            <p>
                Our mission is to empower creators, marketers, students, and professionals to leverage the speed of AI without sacrificing the quality and personality of their work. We've developed a sophisticated platform that analyzes AI-generated text and transforms it into content that is not only undetectable by AI detectors but also genuinely engaging and unmistakably human.
            </p>
            <p>
                We're a team of developers, writers, and AI enthusiasts passionate about the future of content creation. We're dedicated to building a tool that respects the craft of writing and helps you produce your best work, faster.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
