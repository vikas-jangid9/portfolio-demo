"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

export default function Stats() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            metrics.forEach((metric, index) => {
                const el = document.getElementById(`stat-${index}`);
                if (el) {
                    gsap.from(el, {
                        textContent: 0,
                        duration: 2,
                        ease: "power1.out",
                        snap: { textContent: 1 },
                        stagger: 1,
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 80%",
                        },
                        onUpdate: function () {
                            el.innerHTML = Math.ceil(this.targets()[0].textContent) + metric.suffix.replace(/\d+\+?/, "");
                        },
                    });
                    // Simple counter animation
                    gsap.to(el, {
                        innerHTML: metric.value,
                        duration: 2,
                        snap: { innerHTML: 1 },
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 80%",
                        },
                        onUpdate: function () {
                            this.targets()[0].innerHTML = Math.ceil(this.targets()[0].innerHTML) + (metric.suffix.includes("+") ? "+" : "") + " " + "Clients";
                        }
                    });
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {metrics.map((metric, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-2xl bg-slate-50 text-center hover:shadow-lg transition-shadow"
                        >
                            <div
                                className="text-4xl md:text-5xl font-bold text-blue-600 mb-2"
                            >
                                <span className="counter" data-target={metric.value}>0</span>
                                {metric.suffix.includes("+") && "+"}
                            </div>
                            <p className="text-lg text-slate-600">
                                {metric.label}
                            </p>
                            <div className="text-sm text-slate-500 mt-1">
                                {metric.suffix.replace(/^\d+\+?\s*/, "")}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
