import React, { useState, useEffect } from 'react';
import { Phone, Mail, Instagram, Facebook, Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';

const COMPANY_PHONE = "+1-512-555-0199";
const COMPANY_PHONE_DISPLAY = "512-555-0199";
const COMPANY_EMAIL = "hello@sovereignremodeling.com";

const Navbar = ({ onQuoteClick }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Top Utility Bar (The Trust Strip) */}
            <div className="hidden lg:flex w-full bg-[#08080c] text-ivory/80 text-sm py-2 px-6 justify-between items-center relative z-50">
                <div className="flex items-center space-x-4">
                    <a href={`tel:${COMPANY_PHONE}`} className="flex items-center hover:text-gold transition-colors font-bold space-x-1">
                        <Phone size={14} className="text-gold" />
                        <span>{COMPANY_PHONE_DISPLAY}</span>
                    </a>
                    <span className="text-ivory/30">|</span>
                    <a href={`mailto:${COMPANY_EMAIL}`} className="flex items-center hover:text-gold transition-colors space-x-1">
                        <Mail size={14} className="text-gold" />
                        <span>{COMPANY_EMAIL}</span>
                    </a>
                </div>

                <div className="font-mono text-[11px] tracking-widest text-gold uppercase hidden xl:block">
                    Licensed & Insured • ★ 5-Star Rated Remodeling
                </div>

                <div className="flex items-center space-x-4">
                    <a href="#" className="hover:text-gold transition-colors"><Facebook size={16} /></a>
                    <a href="#" className="hover:text-gold transition-colors"><Instagram size={16} /></a>
                </div>
            </div>

            {/* Floating Command Bar */}
            <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-obsidian/90 backdrop-blur-xl border-b border-gold/20 shadow-lg top-0' : 'bg-transparent top-0 lg:top-[36px]'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center">
                            <Link to="home" smooth={true} duration={500} className="font-serif text-2xl font-bold text-ivory tracking-tight cursor-pointer">
                                SOVEREIGN <span className="text-gold italic font-normal">Remodeling</span>
                            </Link>
                        </div>

                        {/* Desktop Nav */}
                        <div className="hidden lg:flex items-center space-x-8">
                            <NavLink to="home">Home</NavLink>
                            <NavLink to="services">Services</NavLink>
                            <NavLink to="portfolio">Gallery</NavLink>
                            <NavLink to="about">About</NavLink>
                            <NavLink to="faq">FAQ</NavLink>

                            <button
                                onClick={onQuoteClick}
                                className="bg-gold text-obsidian px-6 py-2.5 rounded-full font-bold magnetic-btn hover:bg-white transition-colors"
                            >
                                GET A FREE QUOTE
                            </button>
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex lg:hidden items-center space-x-4">
                            <a href={`tel:${COMPANY_PHONE}`} className="p-2 text-gold">
                                <Phone size={20} />
                            </a>
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-ivory p-2">
                                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[99] bg-obsidian border-t border-gold/20 pt-20 px-6 lg:hidden">
                    <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 text-ivory">
                        <X size={32} />
                    </button>
                    <div className="flex flex-col space-y-6 text-xl font-serif">
                        <MobileNavLink to="home" onClick={() => setMobileMenuOpen(false)}>Home</MobileNavLink>
                        <MobileNavLink to="services" onClick={() => setMobileMenuOpen(false)}>Services</MobileNavLink>
                        <MobileNavLink to="portfolio" onClick={() => setMobileMenuOpen(false)}>Gallery</MobileNavLink>
                        <MobileNavLink to="about" onClick={() => setMobileMenuOpen(false)}>About</MobileNavLink>
                        <MobileNavLink to="faq" onClick={() => setMobileMenuOpen(false)}>FAQ</MobileNavLink>

                        <button
                            onClick={() => { setMobileMenuOpen(false); onQuoteClick(); }}
                            className="mt-8 bg-gold text-obsidian px-6 py-4 rounded-full font-bold text-lg w-full"
                        >
                            GET A FREE QUOTE
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

const NavLink = ({ to, children }) => (
    <Link
        to={to}
        smooth={true}
        duration={500}
        offset={-100}
        className="text-ivory/80 hover:text-gold font-sans text-sm tracking-wide uppercase transition-colors cursor-pointer"
    >
        {children}
    </Link>
);

const MobileNavLink = ({ to, onClick, children }) => (
    <Link
        to={to}
        smooth={true}
        duration={500}
        offset={-80}
        onClick={onClick}
        className="text-ivory hover:text-gold italic border-b border-ivory/10 pb-4"
    >
        {children}
    </Link>
);

export default Navbar;
