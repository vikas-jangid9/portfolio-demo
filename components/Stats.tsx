"use client";

import React, { useEffect, useRef, useState } from "react";

const metrics = [
    {
        label: "Overall HR Services",
        value: 5,
        suffix: "+ Clients",
    },
    {
        label: "Compliance Services",
        value: 10,
        suffix: "+ Clients",
    },
];

// Helper hook for animating numbers when they come into view
const useCounterAnimation = (endValue: number, duration = 2000) => {
    const [count, setCount] = useState(0);
    const elementRef = useRef<HTMLDivElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                }
            },
            { threshold: 0.5 } // Trigger when 50% visible
        );

        const currentElement = elementRef.current;
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [hasAnimated]);

    useEffect(() => {
        if (!hasAnimated) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;

            // Calculate progress (0 to 1)
            const percentage = Math.min(progress / duration, 1);

            // Easing function (Ease Out Quart) for smooth animation
            // 1 - (1 - t)^4
            const ease = 1 - Math.pow(1 - percentage, 4);

            setCount(Math.ceil(endValue * ease));

            if (progress < duration) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(endValue); // Ensure we end exactly on the target
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
        };
    }, [hasAnimated, endValue, duration]);

    return { count, elementRef };
};

// Individual Metric Component to encapsulate logic
const MetricItem = ({ metric }: { metric: typeof metrics[number] }) => {
    const { count, elementRef } = useCounterAnimation(metric.value);

    // Parse suffix to separate symbols from text
    const symbolMatch = metric.suffix.match(/[+%]/g);
    const symbol = symbolMatch ? symbolMatch[0] : '';
    const text = metric.suffix.replace(/[+%0-9]/g, "").trim();

    return (
        <div
            ref={elementRef}
            className="p-6 rounded-2xl bg-slate-50 text-center hover:bg-blue-50 transition-colors duration-300 border border-slate-100"
        >
            <div className="flex justify-center items-baseline gap-1 text-4xl md:text-5xl font-extrabold text-blue-600 mb-2">
                <span>{count}</span>
                {symbol && <span className="text-2xl md:text-3xl">{symbol}</span>}
            </div>

            <p className="text-lg font-medium text-slate-700">
                {metric.label}
            </p>

            {text && (
                <div className="text-sm text-slate-400 mt-2 uppercase tracking-wide font-semibold">
                    {text}
                </div>
            )}
        </div>
    );
};

export default function Stats() {
    return (
            <section className="w-full max-w-5xl py-20 bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-800">Our Impact</h2>
                        <p className="text-slate-500 mt-2">delivering results consistently</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8">
                        {metrics.map((metric, index) => (
                            <MetricItem key={index} metric={metric} />
                        ))}
                    </div>
                </div>
            </section>
    );
}
