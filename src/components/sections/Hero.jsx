import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Star, ShieldCheck, Award, Ruler } from 'lucide-react';

const Hero = ({ onQuoteClick }) => {
    const heroRef = useRef(null);
    const elementsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(elementsRef.current, {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.2
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const addToRefs = (el) => {
        if (el && !elementsRef.current.includes(el)) {
            elementsRef.current.push(el);
        }
    };

    return (
        <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-0">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
                    alt="Luxury modern kitchen remodeling"
                    className="w-full h-full object-cover max-w-none"
                    fetchPriority="high"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-hero-gradient"></div>
                {/* Extra vignette for text readability */}
                <div className="absolute inset-0 bg-obsidian/40 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-10 md:mt-20">

                {/* SEO Label */}
                <div ref={addToRefs} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold/40 bg-obsidian/60 backdrop-blur-md">
                    <h1 className="text-xs md:text-sm font-sans font-semibold tracking-wider text-gold uppercase">
                        #1 Trusted Remodeling Contractor in Reading, PA
                    </h1>
                </div>

                {/* Headline */}
                <h2 ref={addToRefs} className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-ivory leading-tight tracking-tight mb-6">
                    Elevating Reading Homes <br className="hidden md:block" />
                    <span className="font-serif italic text-gold font-normal">With Timeless Design.</span>
                </h2>

                {/* Subtitle */}
                <p ref={addToRefs} className="text-lg md:text-xl text-ivory/80 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
                    From luxury kitchens to complete whole-home renovations, we deliver uncompromising craftsmanship and a seamless design-build experience.
                </p>

                {/* CTAs */}
                <div ref={addToRefs} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <button
                        onClick={onQuoteClick}
                        className="w-full sm:w-auto px-8 py-4 bg-gold text-obsidian rounded-full font-bold text-sm tracking-wide magnetic-btn hover:bg-white transition-colors"
                    >
                        GET YOUR FREE CONSULTATION
                    </button>
                    <a
                        href="tel:+1-512-555-0199"
                        className="w-full sm:w-auto px-8 py-4 bg-transparent border border-ivory/30 text-ivory rounded-full font-bold text-sm tracking-wide magnetic-btn hover:border-gold hover:text-gold transition-colors flex items-center justify-center gap-2"
                    >
                        CALL NOW: 512-555-0199
                    </a>
                </div>

                {/* Trust Badges */}
                <div ref={addToRefs} className="flex flex-wrap justify-center items-center gap-6 md:gap-12 pt-8 border-t border-ivory/10">

                    {/* Reviews Badge */}
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-1">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="text-gold fill-gold" />)}
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-ivory">5.0 Google Rating</div>
                            <div className="text-xs text-ivory/60 font-mono">150+ Reviews</div>
                        </div>
                    </div>

                    <div className="w-px h-8 bg-ivory/10 hidden md:block"></div>

                    {/* Credentials */}
                    <div className="flex items-center gap-6 text-ivory/60">
                        <div className="flex items-center gap-2 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                            <ShieldCheck size={20} className="text-gold" />
                            <span className="text-sm font-semibold tracking-wide">Fully Licensed</span>
                        </div>
                        <div className="flex items-center gap-2 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                            <Award size={20} className="text-gold" />
                            <span className="text-sm font-semibold tracking-wide">Award Winning</span>
                        </div>
                        <div className="flex items-center gap-2 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                            <Ruler size={20} className="text-gold" />
                            <span className="text-sm font-semibold tracking-wide">Design-Build</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
