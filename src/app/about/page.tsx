import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Camera, Code, Bot } from 'lucide-react';

const founderImage = "https://mwljmmnnvbfknjweybai.supabase.co/storage/v1/object/public/ghostwriter/Gemini_Generated_Image_hyds6shyds6shyds.png";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background antialiased">
      <div className="absolute inset-0 -z-10 h-full w-full bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      <Navbar />
      <main className="flex-1 px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            About Ghostwriter AI
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-white/70">
            We believe in a future where AI enhances human creativity, not replaces it. Ghostwriter AI was born from the idea that the best content comes from a partnership between machine intelligence and the human soul.
          </p>
        </div>
        
        <div className="mx-auto max-w-5xl mt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                <div className="md:col-span-1 flex justify-center">
                    <div className="relative group">
                        <Image 
                            src={founderImage}
                            alt="Hemaprabho Bhattacharyya"
                            width={280}
                            height={280}
                            className="rounded-full object-cover border-4 border-white/10 shadow-2xl group-hover:scale-105 transition-transform duration-300"
                        />
                         <div className="absolute -inset-1 rounded-full border-2 border-primary animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
                         <div className="absolute -inset-2 rounded-full border-t-2 border-b-2 border-accent animate-spin-slow"></div>
                    </div>
                </div>
                <div className="md:col-span-2 text-white/90">
                    <h2 className="font-headline text-4xl text-white">The Founder's Story</h2>
                    <p className="text-lg mt-2 text-white/70 font-semibold">Hemaprabho Bhattacharyya</p>
                    <p className="text-md mt-1 text-white/60">16-year-old from Durgapur, currently in Class 10 at DAV Model School.</p>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                        <Badge variant="outline" className="border-primary/50 text-primary bg-primary/10"><Bot className="h-3 w-3 mr-1.5" /> AI</Badge>
                        <Badge variant="outline" className="border-primary/50 text-primary bg-primary/10"><Code className="h-3 w-3 mr-1.5" /> App Development</Badge>
                        <Badge variant="outline" className="border-primary/50 text-primary bg-primary/10"><Camera className="h-3 w-3 mr-1.5" /> Filmmaking</Badge>
                    </div>
                    <div className="mt-6 space-y-4 text-white/80">
                        <p>I'm passionate about building things I genuinely care about. I love the process of creating something from scratch—whether it's coding a new feature, understanding how AI models think, or crafting a story through film.</p>
                        
                        <h3 className="font-semibold text-white pt-4 border-t border-white/10">What I've Accomplished</h3>
                        <ul className="list-disc list-inside space-y-3">
                            <li><span className="font-semibold text-white">Award-Winning Filmmaker:</span> Won 3rd place at the World Audio Visual and Entertainment Summit's Young Filmmakers' Challenge from 1,200+ global entries. Presenting at the Dadasaheb Phalke Awards and international film festivals in 2025.</li>
                            <li><span className="font-semibold text-white">Self-Taught Developer:</span> Built 30+ frontend applications by teaching myself to code, learning to create things that actually matter to users.</li>
                            <li><span className="font-semibold text-white">Continuous Learner:</span> Completed the AI Generalist certification from Outskill, and currently taking courses on prompt engineering, app development, and emerging technologies.</li>
                        </ul>
                        
                        <h3 className="font-semibold text-white pt-4 border-t border-white/10">My Mission</h3>
                        <p>I want to build technology that's accessible and creates real impact. I'm still figuring things out, but I'm excited about the journey. Always happy to connect with other builders, creators, and anyone who loves talking about ideas that could change the world.</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="mx-auto max-w-4xl mt-24 sm:mt-32 text-left space-y-6 text-white/80">
            <h2 className="text-4xl font-headline text-white text-center">Our Vision</h2>
            <p className="text-lg text-center text-white/70 max-w-3xl mx-auto">In a world flooded with generic, robotic-sounding content, we saw a need for a tool that could restore authenticity.</p>
            <div className="grid md:grid-cols-2 gap-8 pt-8">
                <div className="bg-card/50 p-6 rounded-lg border border-white/10">
                    <h3 className="font-semibold text-white text-xl">The Problem</h3>
                    <p>AI is powerful, but it often lacks the nuance, emotion, and unique voice that makes writing compelling. That's where Ghostwriter AI comes in.</p>
                </div>
                <div className="bg-card/50 p-6 rounded-lg border border-white/10">
                    <h3 className="font-semibold text-white text-xl">Our Mission</h3>
                    <p>To empower creators, marketers, students, and professionals to leverage the speed of AI without sacrificing the quality and personality of their work. We've developed a sophisticated platform that transforms AI-generated text into content that is not only undetectable but also genuinely engaging and unmistakably human.</p>
                </div>
            </div>
            <p className="text-center pt-8">
                We're a team of developers, writers, and AI enthusiasts passionate about the future of content creation. We're dedicated to building a tool that respects the craft of writing and helps you produce your best work, faster.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
