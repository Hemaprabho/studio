"use client";

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';

const texts = {
    0: 'The investigation yielded empirical data that substantiates the hypothesis. The methodology involved a quantitative analysis of predefined variables over a specified temporal period. The conclusion is that a statistically significant correlation exists.',
    50: 'Our research found data that backs up our initial idea. We used a quantitative method, looking at specific variables over a set amount of time. The main takeaway is that there\'s a pretty strong link between them.',
    100: 'So, we looked into it and, yeah, the data pretty much proves our theory. Basically, we just measured a few things for a while. And you know what? It turns out there\'s a real connection there. It\'s actually pretty clear.'
};

export default function HumanitySlider() {
    const [value, setValue] = useState([100]);
    const [displayedText, setDisplayedText] = useState(texts[100]);
    const [textKey, setTextKey] = useState(100);

    const handleSliderChange = (newValue: number[]) => {
        setValue(newValue);
        const level = newValue[0];
        let newKey;
        if (level < 25) {
            newKey = 0;
        } else if (level < 75) {
            newKey = 50;
        } else {
            newKey = 100;
        }

        if (newKey !== textKey) {
            setTextKey(newKey);
            setDisplayedText(texts[newKey as keyof typeof texts]);
        }
    };
    
    return (
        <section className="py-24 px-4 bg-black/30">
            <div className="mx-auto max-w-3xl text-center">
                <h2 className="font-headline text-4xl md:text-5xl animate-glow-text-secondary">Feel The Difference</h2>
                <p className="mt-4 text-lg text-white/70">Drag the slider to experience the transformation in real-time. Go from robotic to remarkably human.</p>
                <Card className="relative mt-12 text-left p-8 bg-white/5 border-white/10 backdrop-blur-lg shadow-xl transition-all duration-500 overflow-hidden">
                    <div className={cn(
                        "absolute -top-4 -left-4 w-16 h-16 rounded-full bg-primary/20 transition-all duration-500",
                    )} style={{
                        transform: `scale(${value[0]/100 * 3 + 1})`,
                        opacity: value[0]/100 * 0.5
                    }}></div>
                    <p className={cn(
                        "text-lg md:text-xl leading-relaxed transition-all duration-300 relative z-10",
                        value[0] < 25 ? 'font-code text-white/60' : 'font-body text-white/90'
                    )}>
                        {displayedText}
                    </p>
                </Card>
                <div className="mt-12">
                    <Slider
                        defaultValue={[100]}
                        max={100}
                        step={1}
                        onValueChange={handleSliderChange}
                        className="w-full"
                    />
                    <div className="mt-4 flex justify-between font-code text-sm text-white/50">
                        <span className="flex items-center gap-2"><Bot className="h-4 w-4"/> Robotic</span>
                        <span className="flex items-center gap-2">Human <User className="h-4 w-4"/></span>
                    </div>
                </div>
            </div>
        </section>
    );
}
