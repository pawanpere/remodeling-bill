import React, { useEffect, useRef } from 'react';
import { ChefHat, Bath, Home, Layers, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    const sectionRef = useRef(null);

    const servicesList = [
        {
            title: "Kitchen Remodeling",
            icon: <ChefHat size={32} strokeWidth={1.5} className="text-gold group-hover:scale-110 transition-transform duration-500" />,
            desc: "Transform your culinary space with custom cabinetry, premium stone countertops, and chef-grade appliances tailored to your lifestyle."
        },
        {
            title: "Bathroom Oasis",
            icon: <Bath size={32} strokeWidth={1.5} className="text-gold group-hover:scale-110 transition-transform duration-500" />,
            desc: "Create a spa-like retreat with walk-in wet rooms, freestanding soaking tubs, and elegant custom tile work that elevates your daily routine."
        },
        {
            title: "Custom Additions",
            icon: <Layers size={32} strokeWidth={1.5} className="text-gold group-hover:scale-110 transition-transform duration-500" />,
            desc: "Expand your home's footprint seamlessly. From master suites to sunrooms, we build additions that perfectly match your existing architecture."
        },
        {
            title: "Whole Home Renovation",
            icon: <Home size={32} strokeWidth={1.5} className="text-gold group-hover:scale-110 transition-transform duration-500" />,
            desc: "Complete interior transformations. We reimagine floor plans, modernize every room, and breathe new life into your entire property."
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.service-card',
                { y: 50, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out'
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="services" ref={sectionRef} className="py-24 bg-ivory text-slate relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Our Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-obsidian mb-6 tracking-tight">
                        Elevate Every Room <br />
                        <span className="font-serif italic font-normal text-slate">With Master Craftsmanship.</span>
                    </h2>
                    <p className="text-slate/80 text-lg leading-relaxed font-sans">
                        As a full-service design-build firm, we manage every phase of your remodeling project. From initial architectural concepts to the final luxurious finishes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {servicesList.map((service, index) => (
                        <div
                            key={index}
                            className="service-card group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col h-full border-t-4 border-t-white hover:border-t-gold"
                        >
                            <div className="w-16 h-16 rounded-full bg-ivory flex items-center justify-center mb-6">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold font-sans text-obsidian mb-4">{service.title}</h3>
                            <p className="text-slate/70 text-sm leading-relaxed mb-8 flex-grow">
                                {service.desc}
                            </p>
                            <div className="flex items-center text-obsidian font-bold text-sm group-hover:text-gold transition-colors mt-auto">
                                Discover More <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
