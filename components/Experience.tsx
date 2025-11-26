"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experience = [
    {
        id: "exp-1",
        role: "Fractional HR",
        company: "PAN India",
        period: "April 2025 – Present",
        description: [
            "Providing end-to-end payroll processing & recruitment for start-ups & MSMEs.",
            "Designing HR policies, handbooks, and compliance checklists tailored to business needs.",
            "Managing onboarding, documentation, and exit formalities.",
            "Advisory on labor laws, wage structures, and HR best practices.",
            "Handling statutory returns (PF/ESIC), TDS, PT, and compliance audits.",
        ],
    },
    {
        id: "exp-2",
        role: "HR Executive & Client Relationship Manager",
        company: "Quaisar Medisoft Pvt Ltd, Udaipur",
        period: "Aug 2023 – March 2025",
        description: [
            "Managed 200+ employee strength ensuring operational efficiency.",
            "Handled payroll records, internal/external audits with high accuracy.",
            "Implemented HR policies, training programs & performance appraisals.",
            "Served as Point of Contact (POC) for multiple US-based clients.",
        ],
    },
];

export default function Experience() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".experience-card");

            cards.forEach((card: any, index) => {
                gsap.from(card, {
                    x: index % 2 === 0 ? -50 : 50,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="experience" ref={containerRef} className="py-20 bg-slate-50">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-800">
                    Professional Experience
                </h2>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {experience.map((item, index) => (
                        <div
                            key={item.id}
                            className={`experience-card relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
                        >
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                <Briefcase size={18} />
                            </div>

                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-xl shadow-md border border-slate-100">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                                    <h3 className="font-bold text-lg text-slate-800">
                                        {item.role}
                                    </h3>
                                    <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full mt-2 sm:mt-0">
                                        {item.period}
                                    </span>
                                </div>
                                <div className="text-slate-600 font-medium mb-4">
                                    {item.company}
                                </div>
                                <ul className="space-y-2">
                                    {item.description.map((desc, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                            <span>{desc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
