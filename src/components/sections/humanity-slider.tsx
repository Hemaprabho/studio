"use client";

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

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
                <h2 className="font-headline text-4xl md:text-5xl">Feel The Difference</h2>
                <p className="mt-4 text-lg text-white/70">Drag the slider to experience the transformation in real-time. Go from robotic to remarkably human.</p>
                <Card className="mt-12 text-left p-8 bg-white/5 border-white/10 backdrop-blur-lg shadow-xl transition-all duration-500">
                    <p className={cn(
                        "text-lg md:text-xl leading-relaxed transition-all duration-300",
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
                        <span>0% Robotic</span>
                        <span>100% Human</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
