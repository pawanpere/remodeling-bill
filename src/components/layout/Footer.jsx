import React from 'react';
import { Link } from 'react-scroll';

const Footer = () => {
    return (
        <footer className="bg-[#050508] text-ivory/70 pt-20 pb-10 mt-auto rounded-t-[3rem] border-t border-ivory/5 relative z-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    <div className="space-y-6">
                        <h3 className="font-serif text-2xl font-bold text-ivory">
                            SOVEREIGN <span className="text-gold italic font-normal">Remodeling</span>
                        </h3>
                        <p className="text-sm leading-relaxed">
                            Reading's premier design-build remodeling firm, delivering uncompromising quality and timeless aesthetics since 2008.
                        </p>
                        <div className="flex space-x-4">
                            {/* Add social icons here if needed */}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-ivory mb-6 tracking-wide">QUICK LINKS</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="home" smooth={true} className="hover:text-gold cursor-pointer transition-colors">Home</Link></li>
                            <li><Link to="about" smooth={true} className="hover:text-gold cursor-pointer transition-colors">About Us</Link></li>
                            <li><Link to="portfolio" smooth={true} className="hover:text-gold cursor-pointer transition-colors">Our Portfolio</Link></li>
                            <li><Link to="faq" smooth={true} className="hover:text-gold cursor-pointer transition-colors">FAQs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-ivory mb-6 tracking-wide">SERVICES</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="hover:text-gold cursor-pointer transition-colors">Kitchen Remodeling</li>
                            <li className="hover:text-gold cursor-pointer transition-colors">Bathroom Oasis</li>
                            <li className="hover:text-gold cursor-pointer transition-colors">Custom Additions</li>
                            <li className="hover:text-gold cursor-pointer transition-colors">Whole Home Renovations</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-ivory mb-6 tracking-wide">CONTACT</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex flex-col">
                                <span className="text-ivory font-semibold">Phone</span>
                                <a href="tel:+1-512-555-0199" className="hover:text-gold transition-colors">512-555-0199</a>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-ivory font-semibold">Email</span>
                                <a href="mailto:hello@sovereignremodeling.com" className="hover:text-gold transition-colors">hello@sovereignremodeling.com</a>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-ivory font-semibold">Address</span>
                                <span>1521 Butter Ln<br />Reading, PA 19606</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center text-xs space-y-4 md:space-y-0">
                    <p>&copy; {new Date().getFullYear()} Sovereign Remodeling. All rights reserved.</p>
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="font-mono text-gold tracking-widest uppercase">Accepting New Projects</span>
                    </div>
                    <p></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
