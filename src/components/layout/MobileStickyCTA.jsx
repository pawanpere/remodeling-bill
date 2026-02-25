import React from 'react';
import { Phone, FileSpreadsheet } from 'lucide-react';

const COMPANY_PHONE = "+1-512-555-0199";

const MobileStickyCTA = ({ onQuoteClick }) => {
    return (
        <div className="fixed bottom-0 left-0 w-full z-[9998] lg:hidden">
            <div className="flex w-full h-14 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] font-sans font-bold text-sm tracking-wider">
                <a
                    href={`tel:${COMPANY_PHONE}`}
                    className="flex-1 flex items-center justify-center space-x-2 bg-obsidian-light text-ivory border-t border-gold/30 active:bg-slate transition-colors"
                >
                    <Phone size={18} className="text-gold" />
                    <span>CALL NOW</span>
                </a>
                <button
                    onClick={onQuoteClick}
                    className="flex-1 flex items-center justify-center space-x-2 bg-gold text-obsidian active:bg-gold/80 transition-colors"
                >
                    <FileSpreadsheet size={18} />
                    <span>FREE QUOTE</span>
                </button>
            </div>
        </div>
    );
};

export default MobileStickyCTA;
