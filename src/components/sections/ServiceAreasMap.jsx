import React from 'react';
import { MapPin } from 'lucide-react';

const ServiceAreasMap = () => {
    const cities = [
        "Reading", "Wyomissing", "Sinking Spring", "Shillington",
        "Mt Penn", "Exeter", "Muhlenberg", "West Reading",
        "Oley", "Birdsboro", "Fleetwood", "Leesport"
    ];

    return (
        <section className="py-24 bg-obsidian border-t border-ivory/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                <div>
                    <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Areas We Serve</span>
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-ivory tracking-tight mb-8">
                        Serving Greater Reading's <br />
                        <span className="font-serif italic font-normal text-gold">Finest Neighborhoods.</span>
                    </h2>
                    <p className="text-ivory/70 font-sans mb-10 leading-relaxed text-lg">
                        Sovereign Remodeling operates primarily within a 25-mile radius of downtown Reading, ensuring our project managers and artisans can provide the meticulous oversight your home deserves.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-sm">
                        {cities.map((city, i) => (
                            <div key={i} className="flex items-center text-ivory/80 cursor-default hover:text-gold transition-colors font-semibold">
                                <MapPin size={16} className="text-gold mr-2" />
                                {city}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-[400px] w-full rounded-3xl overflow-hidden border border-gold/20 shadow-[-10px_-10px_30px_rgba(201,168,76,0.05)] bg-slate flex items-center justify-center">
                    {/* We embed an iframe showing Reading, PA. */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1516!2d-75.88!3d40.334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6753086eb0da3%3A0xc49bd12fcaeb044!2s1521%20Butter%20Ln%2C%20Reading%2C%20PA%2019606!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(60%) contrast(110%) brightness(0.8) hue-rotate(-15deg) sepia(20%)' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Service Areas Map"
                    ></iframe>
                </div>

            </div>
        </section>
    );
};

export default ServiceAreasMap;
