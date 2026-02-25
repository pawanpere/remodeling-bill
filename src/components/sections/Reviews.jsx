import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Reviews = () => {
    const sectionRef = useRef(null);

    const reviewsList = [
        {
            name: "Eleanor Vance",
            initial: "E",
            service: "Whole Home Renovation",
            date: "2 months ago",
            text: "Sovereign absolutely transformed our 1980s home into a modern masterpiece. The attention to detail in the custom millwork and the seamless communication throughout the 6-month project was unparalleled. They respected our property and delivered beyond our expectations."
        },
        {
            name: "Marcus Thorne",
            initial: "M",
            service: "Kitchen Remodel",
            date: "4 months ago",
            text: "We interviewed five luxury contractors before choosing Sovereign. Their design team listened to our vision for a chef's kitchen and brought it to life perfectly. The stone masonry work is flawless. Completed on time and exactly on budget."
        },
        {
            name: "Sarah Jenkins",
            initial: "S",
            service: "Master Bath Addition",
            date: "6 months ago",
            text: "From start to finish, the professionalism was outstanding. The project manager was on-site daily, and the craftsmanship of the tile work in our new wet room is stunning. It truly feels like walking into a high-end spa every morning."
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.review-card',
                { y: 40, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out'
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="reviews" ref={sectionRef} className="py-24 bg-obsidian relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-obsidian-light to-transparent opacity-50"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Client Testimonials</span>
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-ivory tracking-tight">
                            A Reputation Built On <br />
                            <span className="font-serif italic font-normal text-gold">Impeccable Results.</span>
                        </h2>
                    </div>

                    <div className="bg-obsidian-light/50 border border-ivory/10 rounded-2xl p-6 backdrop-blur-md flex items-center gap-6">
                        <div className="text-5xl font-serif text-gold">5.0</div>
                        <div>
                            <div className="flex text-gold mb-1">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-gold w-5 h-5" />)}
                            </div>
                            <div className="text-ivory/70 text-sm font-sans">Based on 150+ Google Reviews</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reviewsList.map((review, index) => (
                        <div
                            key={index}
                            className="review-card bg-obsidian-light border border-ivory/5 p-8 rounded-3xl hover:-translate-y-2 hover:border-gold/30 transition-all duration-500 shadow-xl flex flex-col"
                        >
                            <div className="flex text-gold mb-6">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-gold w-4 h-4 mr-1" />)}
                            </div>
                            <p className="text-ivory/80 font-serif italic text-lg leading-relaxed flex-grow mb-8">
                                "{review.text}"
                            </p>
                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-obsidian font-bold text-xl">
                                    {review.initial}
                                </div>
                                <div>
                                    <div className="text-ivory font-bold text-sm tracking-wide">{review.name}</div>
                                    <div className="text-ivory/50 text-xs mt-1">{review.service} • {review.date}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
