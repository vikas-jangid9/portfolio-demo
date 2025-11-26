"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skills = [
    {
        category: "Core Competencies",
        items: [
            "Payroll Management",
            "Statutory Compliance",
            "People Operations",
            "Talent Acquisition",
            "Employee Relations",
        ],
    },
    {
        category: "Legal & Compliance",
        items: ["Labor Law", "TDS", "PF & ESIC", "Grievance Management", "Audit Preparation"],
    },
    {
        category: "Tools & Systems",
        items: ["HRIS", "Zoho", "SAP Basics", "MS Office Suite"],
    },
];

export default function Skills() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const categories = gsap.utils.toArray(".skill-category");

            categories.forEach((cat: any) => {
                gsap.from(cat.querySelectorAll(".skill-item"), {
                    y: 20,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: cat,
                        start: "top 80%",
                    },
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={containerRef} className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-800">
                    Skills & Expertise
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skills.map((category, index) => (
                        <div
                            key={index}
                            className="skill-category p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <h3 className="text-xl font-bold mb-6 text-blue-600">
                                {category.category}
                            </h3>
                            <ul className="space-y-3">
                                {category.items.map((skill, i) => (
                                    <li
                                        key={i}
                                        className="skill-item flex items-center gap-3 text-slate-700"
                                    >
                                        <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                                        <span>{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
