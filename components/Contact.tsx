"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Linkedin, ArrowRight } from "lucide-react";

export default function Contact() {
    const containerRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="contact" ref={containerRef} className="pt-20 pb-8 bg-gradient-to-b from-white to-slate-50">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-800">
                        Let's Work Together
                    </h2>
                    <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
                        Ready to optimize your HR operations? Reach out for a consultation on payroll, compliance, or recruitment strategies.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <a
                        href="mailto:arwakherodawala@gmail.com"
                        className={`contact-item group p-8 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-all duration-700 hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: '200ms' }}
                    >
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                            <Mail size={24} />
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">Email</h3>
                        <p className="text-sm text-slate-500 break-all">
                            arwakherodawala@gmail.com
                        </p>
                    </a>

                    <a
                        href="tel:+919145991078"
                        className={`contact-item group p-8 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-all duration-700 hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: '400ms' }}
                    >
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                            <Phone size={24} />
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">Phone</h3>
                        <p className="text-sm text-slate-500">
                            +91 9145991078
                        </p>
                    </a>

                    <a
                        href="https://linkedin.com/arwa-kheroda"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`contact-item group p-8 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-all duration-700 hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: '600ms' }}
                    >
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#0077b5]/10 flex items-center justify-center text-[#0077b5] group-hover:scale-110 transition-transform">
                            <Linkedin size={24} />
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">LinkedIn</h3>
                        <p className="text-sm text-slate-500 flex items-center justify-center gap-1">
                            Connect <ArrowRight size={14} />
                        </p>
                    </a>
                </div>

                <footer className="mt-12 pt-8 border-t border-slate-200 text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Arwa Kherodawala. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
}
