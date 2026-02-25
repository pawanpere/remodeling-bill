import React from 'react';

const FinalCTA = ({ onQuoteClick }) => {
    return (
        <section className="relative py-32 bg-gold overflow-hidden text-obsidian text-center -mb-20 rounded-b-[3rem] z-20">
            <div
                className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <h2 className="text-4xl md:text-6xl font-sans font-bold tracking-tight mb-8">
                    Ready to Elevate <br />
                    <span className="font-serif italic font-normal">Your Living Space?</span>
                </h2>
                <p className="text-obsidian max-w-2xl mx-auto text-lg mb-12 font-sans font-medium">
                    Whether you're exploring ideas or ready to break ground, our team is here to guide you through the process of building the home of your dreams.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button
                        onClick={onQuoteClick}
                        className="w-full sm:w-auto px-10 py-5 bg-obsidian text-gold hover:text-ivory rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:scale-105 shadow-2xl border border-transparent hover:border-ivory/20"
                    >
                        REQUEST A FREE CONSULTATION
                    </button>
                    <a
                        href="tel:+1-512-555-0199"
                        className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-obsidian text-obsidian rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:bg-obsidian hover:text-gold shadow-lg"
                    >
                        CALL US: 512-555-0199
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
