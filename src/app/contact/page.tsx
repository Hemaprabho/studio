import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
    {
        question: "How does Ghostwriter AI work?",
        answer: "You paste your AI-generated text into our platform. Our engine analyzes it and rewrites it to sound natural and human-like, infusing it with varied sentence structures, richer vocabulary, and a more authentic tone, all while preserving your core message."
    },
    {
        question: "Will my content pass AI detectors?",
        answer: "Yes. Our primary goal is to create content that is indistinguishable from human writing. We continuously test and update our algorithms to bypass all major AI detection tools, including those used by academic institutions and search engines."
    },
    {
        question: "Is the generated content truly original and plagiarism-free?",
        answer: "Absolutely. Our platform doesn't just spin content; it genuinely rewrites it from the ground up. The output is 100% original and will pass any plagiarism checker."
    },
    {
        question: "Can it match my specific writing style?",
        answer: "Yes. Our 'Voice Clone' feature allows you to provide samples of your writing. The AI learns your unique style, tone, and vocabulary to produce content that sounds just like you."
    },
    {
        question: "What makes Ghostwriter AI different from other AI writers?",
        answer: "Most AI writers focus on generating content from prompts. We specialize in transforming existing AI-generated text into something that's undetectable and authentically human. Our 'Voice Clone' and 'SEO Guard' features are designed to enhance your content, not just create more of it."
    },
    {
        question: "Is there a word limit for the text I can process?",
        answer: "Our plans are designed to be generous. The Pro plan allows for up to 50,000 words per month, and we offer custom Enterprise solutions for unlimited usage."
    },
    {
        question: "What languages do you support?",
        answer: "Currently, Ghostwriter AI is optimized for English. However, we are actively working on expanding our multi-language capabilities. Stay tuned for updates!"
    }
]

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background antialiased">
      <div className="absolute inset-0 -z-10 h-full w-full bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      <Navbar />
      <main className="flex-1 px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tighter bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/70">
            Have questions or feedback? We'd love to hear from you. Reach out to us directly or check our FAQs below.
          </p>
          <a href="mailto:hemaprabho37@gmail.com" className="mt-8 inline-block text-lg text-accent hover:text-white transition-colors">
            hemaprabho37@gmail.com
          </a>
        </div>
        
        <div className="mx-auto max-w-3xl mt-16">
            <h2 className="text-center font-headline text-3xl md:text-4xl text-white mb-8">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className="border-b-white/10">
                        <AccordionTrigger className="text-left text-lg font-semibold text-white/90 hover:no-underline">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-white/70 text-base">
                            {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
}
