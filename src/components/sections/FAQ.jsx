import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-ivory/10 group">
            <button
                className="w-full text-left py-6 flex justify-between items-center focus:outline-none"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span className={`text-lg md:text-xl font-serif ${isOpen ? 'text-gold' : 'text-ivory group-hover:text-gold'} transition-colors pr-8 font-bold`}>
                    {question}
                </span>
                <span className={`text-gold transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-ivory/70 leading-relaxed font-sans pr-12">
                    {answer}
                </p>
            </div>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "What is your typical timeline for a major remodeling project?",
            a: "Timelines vary heavily based on scope, but generally, a luxury kitchen remodel takes 8-12 weeks from demolition to completion. Whole-home renovations can take 4-8 months. The design and permitting phase adds an additional 4-8 weeks before construction begins."
        },
        {
            q: "Do you handle all the permits and architectural drawings?",
            a: "Yes. As a true design-build firm, we manage the entire lifecycle. Our in-house architects produce all necessary drawings, and our project managers handle all city permitting, HOA approvals, and structural engineering sign-offs."
        },
        {
            q: "Do I need to move out during a whole-home renovation?",
            a: "For whole-home renovations that involve significant structural changes or major plumbing/electrical overhauls, we strongly recommend relocating. However, for isolated projects like a master bath or a kitchen, we utilize advanced dust containment systems and negative air pressure to minimize disruption, allowing you to stay in the home."
        },
        {
            q: "How does the payment structure work?",
            a: "We operate on a transparent draw schedule tied strictly to project milestones. A typical structure is 10% upon design contract signing, 25% to commence construction, and subsequent payments triggered by completed phases (framing, rough-in, drywall, etc.)."
        },
        {
            q: "Are the design materials included in your estimate?",
            a: "Our initial estimates include generous allowances for premium finishes based on your discussed vision. During the design phase, you make actual selections in our partner showrooms, which finalizes the exact, fixed-price construction contract."
        }
    ];

    return (
        <section id="faq" className="py-24 bg-obsidian-light text-ivory">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-gold font-sans font-bold tracking-widest text-sm uppercase mb-4 block">Transparency</span>
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-ivory tracking-tight">
                        Frequently Asked <br />
                        <span className="font-serif italic font-normal text-gold">Questions.</span>
                    </h2>
                </div>

                <div className="bg-obsidian rounded-3xl p-8 md:p-12 border border-ivory/5 shadow-2xl">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.q}
                            answer={faq.a}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
