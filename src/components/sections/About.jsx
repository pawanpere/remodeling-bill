import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from('.about-text', {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
                x: -50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from('.about-image', {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
                x: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });

            const stats = gsap.utils.toArray('.stat-counter');
            stats.forEach((stat) => {
                const targetNumber = parseInt(stat.getAttribute('data-target'));
                gsap.to(stat, {
                    scrollTrigger: {
                        trigger: stat,
                        start: 'top 85%',
                    },
                    innerHTML: targetNumber,
                    duration: 2,
                    snap: { innerHTML: 1 },
                    ease: 'power2.inOut',
                    onUpdate: function () {
                        stat.innerHTML = Math.ceil(this.targets()[0].innerHTML);
                    }
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={sectionRef} className="py-24 bg-[#0A0A0F] text-ivory relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div className="about-image relative">
                        <div className="absolute -inset-4 bg-gold/10 rounded-[3rem] transform -rotate-3 z-0"></div>
                        <img
                            src="/founder_portrait.png"
                            alt="Sovereign Remodeling Founder"
                            className="relative z-10 rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/5]"
                            loading="lazy"
                        />
                        <div className="absolute -bottom-8 -right-8 bg-obsidian border border-gold/30 p-6 rounded-2xl shadow-2xl z-20">
                            <div className="text-4xl font-serif text-gold font-bold italic mb-1">Since 2008</div>
                            <div className="text-sm tracking-widest uppercase font-sans font-bold">A Legacy of Quality</div>
                        </div>
                    </div>

                    <div className="about-text">
                        <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Our Story</span>
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-ivory tracking-tight mb-8">
                            True Luxury is in the <br />
                            <span className="font-serif italic font-normal text-gold">Meticulous Details.</span>
                        </h2>

                        <div className="space-y-6 text-xl font-serif italic text-ivory/80 border-l-2 border-gold/50 pl-6 mb-8">
                            "When I founded Sovereign Remodeling over 15 years ago, I saw a gap in the Reading market. Homeowners were forced to choose between massive construction companies executing generic designs, or boutique designers who couldn't manage the complex realities of building."
                            <br /><br />
                            "We united visionary architectural design with elite, in-house craftsmanship. The result is a seamless remodeling experience where the final outcome doesn't just match the rendering—it exceeds it."
                        </div>

                        <div className="flex items-center gap-4 mb-12">
                            <span className="font-sans font-bold uppercase tracking-widest text-sm">— Bill, Founder</span>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-ivory/10">
                            <div>
                                <div className="flex items-baseline gap-1 text-gold font-mono font-bold text-4xl mb-2">
                                    <span className="stat-counter" data-target="15">0</span><span className="text-2xl">+</span>
                                </div>
                                <div className="text-xs uppercase tracking-widest opacity-60">Years in Reading</div>
                            </div>
                            <div>
                                <div className="flex items-baseline gap-1 text-gold font-mono font-bold text-4xl mb-2">
                                    <span className="stat-counter" data-target="350">0</span><span className="text-2xl">+</span>
                                </div>
                                <div className="text-xs uppercase tracking-widest opacity-60">Homes Transformed</div>
                            </div>
                            <div>
                                <div className="flex items-baseline gap-1 text-gold font-mono font-bold text-4xl mb-2">
                                    <span className="stat-counter" data-target="150">0</span><span className="text-2xl">+</span>
                                </div>
                                <div className="text-xs uppercase tracking-widest opacity-60">5-Star Reviews</div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
