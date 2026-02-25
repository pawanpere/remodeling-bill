import React, { useEffect, useRef } from 'react';
import { PenTool, Key, CheckCircle, ShieldCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WhyChooseUs = () => {
    const sectionRef = useRef(null);

    const differentiators = [
        {
            title: "Design-Build Seamlessness",
            icon: <PenTool size={32} className="text-gold" strokeWidth={1.5} />,
            desc: "One team, one vision. From the first architectural sketch to the final coat of paint, we manage everything under one roof, eliminating miscommunication and cost overruns."
        },
        {
            title: "White-Glove Communication",
            icon: <Key size={32} className="text-gold" strokeWidth={1.5} />,
            desc: "You will never have to ask for an update. You receive access to a dedicated client portal with daily photo updates, schedule tracking, and direct access to your project manager."
        },
        {
            title: "Elite In-House Artisans",
            icon: <CheckCircle size={32} className="text-gold" strokeWidth={1.5} />,
            desc: "Unlike standard general contractors who sub out 100% of the work to the lowest bidder, we retain elite master carpenters and tile setters on staff for the most critical finishes."
        },
        {
            title: "Uncompromising Guarantees",
            icon: <ShieldCheck size={32} className="text-gold" strokeWidth={1.5} />,
            desc: "We back our craftsmanship with an industry-leading 3-year warranty—triple the state requirement. If something isn't perfect, we make it right. No questions asked."
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.diff-card',
                { scale: 0.95, opacity: 0, y: 30 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out'
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-obsidian relative">
            <div
                className="absolute inset-0 opacity-10 mix-blend-screen"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=2000")',
                    backgroundAttachment: 'fixed',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(100%) contrast(150%)'
                }}
            ></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
                <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">The Sovereign Difference</span>
                <h2 className="text-4xl md:text-5xl font-sans font-bold text-ivory tracking-tight mb-16">
                    Why Reading's Elite Choose <br />
                    <span className="font-serif italic font-normal text-gold">Sovereign Remodeling.</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 text-left">
                    {differentiators.map((diff, index) => (
                        <div
                            key={index}
                            className="diff-card gold-glass rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-transform duration-500"
                        >
                            <div className="flex items-start gap-6">
                                <div className="bg-obsidian w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gold/20 shadow-inner">
                                    {diff.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl lg:text-2xl font-bold font-sans text-ivory mb-3">
                                        {diff.title}
                                    </h3>
                                    <p className="text-ivory/70 leading-relaxed text-sm lg:text-base">
                                        {diff.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
