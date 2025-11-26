"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const education = [
    {
        id: "edu-1",
        degree: "MBA – HR & Finance",
        institution: "FMS",
        year: "2024",
    },
    {
        id: "edu-2",
        degree: "B.Com",
        institution: "MLSU",
        year: "2021",
    },
];

const certifications = [
    { id: "cert-1", name: "HR: Payroll Management" },
    { id: "cert-2", name: "AI in Human Resource Management" },
    { id: "cert-3", name: "Business Development: Research & Market" },
];

export default function Education() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".edu-card", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: ".edu-section",
                    start: "top 80%",
                },
            });

            gsap.from(".cert-card", {
                x: -20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: ".cert-section",
                    start: "top 80%",
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-20 bg-slate-50">
            <div className="max-w-4xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Education Column */}
                    <div className="edu-section">
                        <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 text-slate-800">
                            <GraduationCap className="text-blue-600" />
                            Education
                        </h2>
                        <div className="space-y-6">
                            {education.map((edu) => (
                                <div
                                    key={edu.id}
                                    className="edu-card p-6 bg-white rounded-xl shadow-sm border border-slate-100"
                                >
                                    <h3 className="font-bold text-lg text-slate-800">
                                        {edu.degree}
                                    </h3>
                                    <div className="flex justify-between items-center mt-2 text-slate-600">
                                        <span>{edu.institution}</span>
                                        <span className="text-sm bg-slate-100 px-2 py-1 rounded">
                                            {edu.year}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications Column */}
                    <div className="cert-section">
                        <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 text-slate-800">
                            <Award className="text-blue-600" />
                            Certifications
                        </h2>
                        <div className="space-y-4">
                            {certifications.map((cert) => (
                                <div
                                    key={cert.id}
                                    className="cert-card flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-100"
                                >
                                    <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                                    <span className="text-slate-700 font-medium">
                                        {cert.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
