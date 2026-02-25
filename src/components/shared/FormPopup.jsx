import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { gsap } from 'gsap';

const FormPopup = ({ isOpen, onClose }) => {
    const modalRef = useRef(null);
    const overlayRef = useRef(null);

    const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful }, reset } = useForm();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            gsap.fromTo(overlayRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.3, ease: 'power2.out' }
            );
            gsap.fromTo(modalRef.current,
                { scale: 0.9, opacity: 0, y: 20 },
                { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)', delay: 0.1 }
            );
        } else {
            document.body.style.overflow = '';
            if (isSubmitSuccessful) {
                setTimeout(() => reset(), 500);
            }
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen, isSubmitSuccessful, reset]);

    const onSubmit = async (data) => {
        // Simulate API call
        return new Promise(resolve => setTimeout(resolve, 1500));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <div
                ref={overlayRef}
                className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Panel */}
            <div
                ref={modalRef}
                className="relative bg-ivory text-obsidian rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-yellow-600 to-gold"></div>

                <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200">
                    <div>
                        <h3 className="text-2xl font-serif font-bold tracking-tight" id="modal-title">Get a Free Estimate</h3>
                        <p className="text-sm text-gray-500 mt-1 font-sans">Our team will contact you within 24 hours.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto no-scrollbar">
                    {isSubmitSuccessful ? (
                        <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-2">
                                <CheckCircle size={32} />
                            </div>
                            <h4 className="text-xl font-bold font-serif text-obsidian">Request Received</h4>
                            <p className="text-gray-600 mb-6">Thank you for reaching out. A project manager will be in touch with you shortly to discuss your remodeling needs.</p>
                            <button
                                onClick={onClose}
                                className="bg-obsidian text-ivory px-8 py-3 rounded-full font-bold magnetic-btn hover:bg-slate transition-colors"
                            >
                                CLOSE
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">First Name</label>
                                    <input
                                        {...register("firstName", { required: true })}
                                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                        placeholder="John"
                                    />
                                    {errors.firstName && <span className="text-red-500 text-xs mt-1">Required</span>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Last Name</label>
                                    <input
                                        {...register("lastName", { required: true })}
                                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    {...register("phone", { required: true })}
                                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                    placeholder="(512) 555-0199"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Email Address</label>
                                <input
                                    type="email"
                                    {...register("email", { required: true })}
                                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Project Type</label>
                                <select
                                    {...register("service")}
                                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all appearance-none"
                                >
                                    <option value="">Select a service...</option>
                                    <option value="kitchen">Kitchen Remodel</option>
                                    <option value="bathroom">Bathroom Remodel</option>
                                    <option value="addition">Home Addition</option>
                                    <option value="whole-home">Whole Home Renovation</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Project Details</label>
                                <textarea
                                    {...register("message")}
                                    rows="3"
                                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="Tell us a little about your timeline and vision..."
                                ></textarea>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-obsidian text-gold hover:text-ivory px-6 py-3.5 rounded-full font-bold transition-all magnetic-btn flex border border-transparent hover:border-gold items-center justify-center disabled:opacity-70 disabled:hover:scale-100"
                                >
                                    {isSubmitting ? (
                                        <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> SUBMITTING...</>
                                    ) : (
                                        'GET MY FREE ESTIMATE'
                                    )}
                                </button>
                                <p className="text-center text-xs text-gray-500 mt-3 flex items-center justify-center">
                                    <span className="mr-1">🔒</span> Your information is secure and will never be shared.
                                </p>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FormPopup;
