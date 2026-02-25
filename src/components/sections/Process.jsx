import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
    const sectionRef = useRef(null);

    const steps = [
        {
            num: "01",
            title: "Discovery & Vision Assessment",
            desc: "We begin with an in-depth consultation at your home. We listen to your goals, assess the existing architecture, and discuss material preferences and investment parameters."
        },
        {
            num: "02",
            title: "Architectural Design & Rendering",
            desc: "Our design team creates comprehensive 3D renderings and floor plans. You'll see exactly what your new space will look like before a single wall is opened."
        },
        {
            num: "03",
            title: "Selection & Permitting",
            desc: "We guide you through selecting premium finishes, fixtures, and materials at our partner showrooms. Simultaneously, our team secures all necessary city permits."
        },
        {
            num: "04",
            title: "Master Construction",
            desc: "Our elite artisans execute the build with surgical precision. Your dedicated project manager provides transparent, daily updates through our client portal."
        },
        {
            num: "05",
            title: "Final Walkthrough & Delivery",
            desc: "We perform a rigorous 200-point quality inspection. Only when every detail meets our uncompromising standards do we hand over your breathtaking new space."
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Sticky stacking cards animation
            const stepCards = gsap.utils.toArray('.process-step');
            stepCards.forEach((step, index) => {
                if (index === 0) return; // Skip first card

                gsap.to(stepCards[index - 1], {
                    scrollTrigger: {
                        trigger: step,
                        start: 'top 80%',
                        end: 'top 20%',
                        scrub: true,
                    },
                    scale: 0.95,
                    opacity: 0.5,
                    filter: 'blur(4px)',
                    y: -20
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-ivory text-slate">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Our Process</span>
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-obsidian tracking-tight">
                        The Sovereign <br />
                        <span className="font-serif italic font-normal text-slate">Methodology.</span>
                    </h2>
                </div>

                <div className="relative pt-10">
                    {/* Vertical connecting line */}
                    <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className={`process-step relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 group ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Timeline Node */}
                                <div className="absolute left-[20px] md:left-1/2 w-10 h-10 rounded-full bg-ivory border-4 border-gold z-10 transform -translate-x-1/2 flex items-center justify-center font-bold text-obsidian text-sm shadow-[0_0_0_8px_rgba(250,248,245,1)]">
                                    {step.num}
                                </div>

                                {/* Content Card */}
                                <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${index % 2 !== 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                                    <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow group-hover:-translate-y-1 duration-300">
                                        <h3 className="text-xl md:text-2xl font-bold font-sans text-obsidian mb-4">
                                            {step.title}
                                        </h3>
                                        <p className="text-slate/70 leading-relaxed text-sm md:text-base">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
