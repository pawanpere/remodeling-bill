import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Gallery = () => {
    const images = [
        { src: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800', type: 'Whole Home', city: 'Westlake Hills' },
        { src: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800', type: 'Kitchen Remodel', city: 'Tarrytown' },
        { src: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800', type: 'Bathroom Oasis', city: 'Barton Creek' },
        { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', type: 'Custom Addition', city: 'Rollingwood' },
        { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800', type: 'Master Suite', city: 'Downtown Reading' },
        { src: 'https://images.unsplash.com/photo-1600566753086-00f18efc2291?auto=format&fit=crop&q=80&w=800', type: 'Outdoor Living', city: 'Lake Travis' }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <section id="portfolio" className="py-24 bg-obsidian text-ivory">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Our Portfolio</span>
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-ivory tracking-tight">
                            A Gallery of <br />
                            <span className="font-serif italic font-normal text-gold">Masterpieces.</span>
                        </h2>
                    </div>

                    <div className="flex gap-4">
                        <button onClick={prevSlide} className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors">
                            <ArrowLeft size={20} />
                        </button>
                        <button onClick={nextSlide} className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-obsidian transition-colors">
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden relative rounded-3xl group">
                    <div
                        className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {images.map((img, i) => (
                            <div key={i} className="w-full flex-shrink-0 relative aspect-[16/9] md:aspect-[21/9]">
                                <img
                                    src={img.src}
                                    alt={`${img.type} in ${img.city}`}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 text-left">
                                    <div className="text-gold font-mono text-sm mb-1 tracking-widest uppercase">{img.city}</div>
                                    <div className="text-2xl md:text-3xl font-serif text-ivory font-bold">{img.type}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <button className="bg-transparent border border-ivory/30 text-ivory hover:border-gold hover:text-gold px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-colors magnetic-btn">
                        VIEW FULL PORTFOLIO &rarr;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
