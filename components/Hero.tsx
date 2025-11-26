"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MapPin, Mail, Phone, Linkedin } from "lucide-react";

export default function Hero() {
    const containerRef = useRef(null);
    const nameRef = useRef(null);
    const titleRef = useRef(null);
    const summaryRef = useRef(null);
    const contactRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            tl.from(nameRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 0.2,
            })
                .from(
                    titleRef.current,
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                    },
                    "-=0.6"
                )
                .from(
                    summaryRef.current,
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.8,
                    },
                    "-=0.6"
                )
                .from(
                    contactRef.current,
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.8,
                    },
                    "-=0.6"
                );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="min-h-screen flex flex-col justify-center items-center text-center px-4 py-20 bg-gradient-to-b from-slate-50 to-slate-100"
        >
            <div className="max-w-4xl mx-auto space-y-8">
                <h1
                    ref={nameRef}
                    className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 pb-2"
                >
                    Arwa Kherodawala
                </h1>

                <h2
                    ref={titleRef}
                    className="text-2xl md:text-3xl text-slate-600 font-medium"
                >
                    Fractional HR Specialist
                </h2>

                <div ref={summaryRef} className="max-w-2xl mx-auto space-y-4">
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Human Resource & Payroll Specialist with 5 years’ expertise managing end-to-end payroll,
                        statutory compliance, and HR operations for start-ups and MSMEs.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-slate-500">
                        <MapPin size={18} />
                        <span>Udaipur, Rajasthan</span>
                    </div>
                </div>

                <div ref={contactRef} className="flex flex-wrap justify-center gap-4 pt-4">
                    <a
                        href="mailto:arwakherodawala@gmail.com"
                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                    >
                        <Mail size={18} />
                        <span>Email Me</span>
                    </a>
                    <a
                        href="tel:+919145991078"
                        className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-full hover:bg-slate-50 transition-colors"
                    >
                        <Phone size={18} />
                        <span>Call</span>
                    </a>
                    <a
                        href="https://linkedin.com/arwa-kheroda"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-full hover:opacity-90 transition-opacity"
                    >
                        <Linkedin size={18} />
                        <span>LinkedIn</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
