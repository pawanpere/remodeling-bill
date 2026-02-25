import React from 'react';

const TickerItem = ({ text }) => (
    <span className="mx-4 md:mx-8 flex items-center">
        <span className="text-gold mr-4 md:mr-8 text-lg">★</span>
        {text}
    </span>
);

export const TrustTicker = () => {
    const items = [
        "Uncompromising Quality",
        "Licensed & Insured",
        "20+ Years Experience",
        "Free Consultations",
        "5-Star Rated Design-Build",
        "Flawless Execution"
    ];

    return (
        <div className="w-full bg-gold py-3 overflow-hidden border-y border-gold/50 shadow-lg relative z-20">
            <div className="ticker-content animate-marquee text-obsidian font-sans font-bold text-sm md:text-base tracking-widest uppercase items-center">
                {/* Render 3 sets to ensure continuous seamless loop */}
                {[...items, ...items, ...items].map((text, i) => (
                    <TickerItem key={i} text={text} />
                ))}
            </div>
        </div>
    );
};

export const ValuesTicker = () => {
    const items = [
        "Excellence",
        "Integrity",
        "Craftsmanship",
        "Transparency",
        "Vision",
        "Precision"
    ];

    return (
        <div className="w-full bg-slate py-4 overflow-hidden border-y border-ivory/10 relative z-20">
            <div className="ticker-content animate-marquee text-ivory/80 font-sans font-bold text-lg md:text-xl tracking-[0.2em] uppercase items-center">
                {[...items, ...items, ...items].map((text, i) => (
                    <TickerItem key={i} text={text} />
                ))}
            </div>
        </div>
    );
};
