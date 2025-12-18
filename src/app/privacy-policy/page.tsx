import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background antialiased">
      <div className="absolute inset-0 -z-10 h-full w-full bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,white,transparent_50%)]" />
      <Navbar />
      <main className="flex-1 px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-headline text-center text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-6 text-center text-lg text-white/70">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <div className="prose prose-invert prose-lg mx-auto mt-12 text-white/80 space-y-6">
              <p>Your privacy is important to us. It is Ghostwriter AI's policy to respect your privacy regarding any information we may collect from you across our website.</p>
              
              <h2 className="text-white font-headline font-extrabold tracking-tighter">1. Information We Collect</h2>
              <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used. The only personal information we collect is your email address when you voluntarily sign up for our waitlist.</p>

              <h2 className="text-white font-headline font-extrabold tracking-tighter">2. Use of Information</h2>
              <p>We use the email addresses we collect solely for the purpose of notifying you about the launch of Ghostwriter AI, product updates, and related news. We will not sell, rent, or share your email address with any third parties for marketing purposes.</p>

              <h2 className="text-white font-headline font-extrabold tracking-tighter">3. Data Retention</h2>
              <p>We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we’ll protect within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>

              <h2 className="text-white font-headline font-extrabold tracking-tighter">4. Security</h2>
              <p>The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Information, we cannot guarantee its absolute security.</p>
              
              <h2 className="text-white font-headline font-extrabold tracking-tighter">5. Links to Other Sites</h2>
              <p>Our website may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and cannot accept responsibility or liability for their respective privacy policies.</p>

              <h2 className="text-white font-headline font-extrabold tracking-tighter">6. Changes to This Privacy Policy</h2>
              <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
