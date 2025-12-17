import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const plans = [
    {
        name: "Starter",
        price: "$29",
        period: "/ month",
        statements: [
            "Humanize 10,000 words/month",
            "Access standard AI models",
            "Get started with community support"
        ],
        isPopular: false
    },
    {
        name: "Pro",
        price: "$49",
        period: "/ month",
        statements: [
            "Process 50,000 words/month",
            "Unlock advanced stealth models",
            "Clone your voice for perfect style"
        ],
        isPopular: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "",
        statements: [
            "Scale with unlimited words & seats",
            "Deploy dedicated AI models",
            "Receive 24/7 hyper-priority support"
        ],
        isPopular: false
    }
];

const PricingCard = ({ plan }: { plan: typeof plans[0] }) => (
    <div className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border-white/10 bg-zinc-900/80 p-8 shadow-2xl transition-transform duration-300 hover:-translate-y-2",
        plan.isPopular && "scale-105 border-0"
    )}>
        {plan.isPopular && (
            <div className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,hsl(var(--accent))_0%,hsl(var(--primary)/0.5)_50%,hsl(var(--accent))_100%)]" />
        )}
        <div className={cn("relative z-10 flex h-full flex-col justify-between text-center", plan.isPopular && "bg-background rounded-xl -m-7 p-7")}>
            <div>
                <h3 className="font-headline text-3xl">{plan.name}</h3>
                <div className="my-8">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-white/50">{plan.period}</span>
                </div>
                <ul className="space-y-4 text-left">
                    {plan.statements.map(statement => (
                        <li key={statement} className="flex items-center gap-3 text-lg text-white/80">
                            <Check className="h-5 w-5 flex-shrink-0 text-accent" />
                            <span>{statement}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <Button size="lg" className="mt-10 w-full rounded-full bg-primary text-primary-foreground py-3 font-bold transition-transform hover:scale-105 disabled:opacity-50"
             disabled={plan.name === 'Enterprise'}>
                {plan.name === 'Enterprise' ? 'Contact Us' : 'Choose Plan'}
            </Button>
        </div>
    </div>
);


export default function Pricing() {
    return (
        <section className="py-24 px-4">
            <div className="mx-auto max-w-5xl text-center">
                <h2 className="font-headline text-4xl md:text-5xl">Pricing that Makes Sense</h2>
                <p className="mt-4 text-lg text-white/70">Choose your weapon. Unlock the power of humanized AI content.</p>
            </div>
            <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
                {plans.map(plan => (
                    <PricingCard key={plan.name} plan={plan} />
                ))}
            </div>
        </section>
    );
}
