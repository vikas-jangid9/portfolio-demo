"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Lightbulb, Rocket, HeartHandshake, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        id: 1,
        title: "Discovery",
        description: "We start by understanding your unique business culture, challenges, and goals. No cookie-cutter solutions here.",
        icon: Search,
        color: "bg-blue-100 text-blue-600",
        borderColor: "border-blue-200",
    },
    {
        id: 2,
        title: "Strategy Design",
        description: "Crafting a tailored HR roadmap. From compliance checklists to employee engagement plans, we map it all out.",
        icon: Lightbulb,
        color: "bg-amber-100 text-amber-600",
        borderColor: "border-amber-200",
    },
    {
        id: 3,
        title: "Implementation",
        description: "Rolling up our sleeves to set up systems, draft policies, and onboard your team with zero friction.",
        icon: Rocket,
        color: "bg-rose-100 text-rose-600",
        borderColor: "border-rose-200",
    },
    {
        id: 4,
        title: "Ongoing Support",
        description: "We don't just leave. We provide continuous advisory, payroll management, and culture building support.",
        icon: HeartHandshake,
        color: "bg-teal-100 text-teal-600",
        borderColor: "border-teal-200",
    },
];

export default function Process() {
    const containerRef = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Timeline Line Animation
            gsap.fromTo(
                lineRef.current,
                { height: "0%" },
                {
                    height: "100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                        end: "bottom 80%",
                        scrub: 1,
                    },
                }
            );

            // Steps Animation
            const cards = gsap.utils.toArray(".process-card");
            cards.forEach((card: any, index) => {
                gsap.from(card, {
                    opacity: 0,
                    y: 50,
                    scale: 0.9,
                    duration: 0.8,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                });
            });

            // Floating Elements Animation
            gsap.to(".floating-icon", {
                y: -15,
                rotation: 10,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    amount: 1.5,
                    from: "random",
                },
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="process" ref={containerRef} className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob" />
                <div className="absolute top-10 right-10 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob animation-delay-2000" />
                <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-50 rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob animation-delay-4000" />
            </div>

            <div className="max-w-5xl mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-4">
                        <Sparkles size={16} className="text-amber-500" />
                        <span>How We Work</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Simplifying HR, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Step by Step</span>
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        We transform complex HR processes into a streamlined journey, ensuring your business stays compliant and your people stay happy.
                    </p>
                </div>

                <div className="relative">
                    {/* Central Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-100 -translate-x-1/2 md:translate-x-0">
                        <div
                            ref={lineRef}
                            className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 origin-top"
                        />
                    </div>

                    <div className="space-y-12 md:space-y-24">
                        {steps.map((step, index) => (
                            <div
                                key={step.id}
                                className={`process-card relative flex items-center md:justify-between ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                    }`}
                            >
                                {/* Icon Marker */}
                                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center z-20">
                                    <div className={`w-full h-full rounded-full ${step.color} flex items-center justify-center`}>
                                        <step.icon size={20} />
                                    </div>
                                </div>

                                {/* Content Card */}
                                <div className={`ml-16 md:ml-0 w-full md:w-[calc(50%-3rem)] group`}>
                                    <div
                                        className={`p-8 rounded-3xl bg-white border ${step.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden`}
                                    >
                                        {/* Decorative Blob inside card */}
                                        <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full ${step.color} opacity-10 group-hover:scale-150 transition-transform duration-500 ease-out`} />

                                        <div className="relative z-10">
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className={`text-sm font-bold px-3 py-1 rounded-full ${step.color} bg-opacity-20`}>
                                                    Step 0{step.id}
                                                </span>
                                                <step.icon size={20} className={`floating-icon ${step.color.split(" ")[1]}`} />
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900 mb-3">
                                                {step.title}
                                            </h3>
                                            <p className="text-slate-600 leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
