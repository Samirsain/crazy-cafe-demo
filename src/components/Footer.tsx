"use client";

import Link from "next/link";
import { Coffee, MapPin, Phone, Instagram, Facebook, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary text-secondary-foreground pt-16 pb-10 px-6 relative z-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 mt-8">

                {/* Brand Column */}
                <div className="space-y-6">
                    <Link href="/" className="inline-flex items-center gap-2 group cursor-pointer">
                        <div className="bg-primary/20 p-2 rounded-xl group-hover:bg-primary/30 transition-colors">
                            <Coffee className="w-6 h-6 text-primary" />
                        </div>
                        <span className="font-script text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                            Crazy Coffee
                        </span>
                    </Link>
                    <p className="text-secondary-foreground/70 text-sm leading-relaxed max-w-sm">
                        The one and only genuine premium cafe in Hanumangarh. Providing you with a unique atmosphere, natural ingredients, and unforgettable flavors. Taste the vibe.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-playfair text-lg font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
                    <ul className="space-y-4">
                        {["Home", "About Us", "Gallery", "Our Menu", "Contact"].map((link) => (
                            <li key={link}>
                                <Link href={`#${link.toLowerCase().replace(" ", "-").replace("our-", "")}`} className="flex items-center gap-2 text-secondary-foreground/70 hover:text-primary transition-colors text-sm font-medium group cursor-pointer inline-flex">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all" />
                                    {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-6">
                    <h4 className="font-playfair text-lg font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
                    <ul className="space-y-5">
                        <li className="flex gap-4 items-start group">
                            <div className="bg-white/5 p-2 rounded-lg group-hover:bg-primary/20 transition-colors shrink-0 mt-0.5">
                                <Phone className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                                <h5 className="font-bold text-sm text-white mb-1">01552 462 419</h5>
                                <p className="text-xs text-secondary-foreground/60 uppercase font-medium">Call for reservations</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-start group">
                            <div className="bg-white/5 p-2 rounded-lg group-hover:bg-primary/20 transition-colors shrink-0 mt-0.5">
                                <MapPin className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                                <h5 className="font-bold text-sm text-white mb-1">Off Rd, opp Agarwal Dharamshala</h5>
                                <p className="text-xs text-secondary-foreground/60 uppercase font-medium">Hanumangarh, RJ</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-start group">
                            <div className="bg-white/5 p-2 rounded-lg group-hover:bg-primary/20 transition-colors shrink-0 mt-0.5">
                                <Clock className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                                <h5 className="font-bold text-sm text-white mb-1">Mon - Sun: 9:00 - 23:30</h5>
                                <p className="text-xs text-secondary-foreground/60 uppercase font-medium">We're open late!</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Social Media Column */}
                <div>
                    <h4 className="font-playfair text-lg font-bold text-white mb-6 uppercase tracking-wider text-sm text-center lg:text-left">Follow Us</h4>
                    <p className="text-secondary-foreground/70 text-sm mb-6 text-center lg:text-left">
                        Join our community & don't miss out on special weekend deals.
                    </p>
                    <div className="flex gap-3 justify-center lg:justify-start">
                        <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-primary hover:-translate-y-1 transition-all text-white border border-white/10 hover:border-primary group">
                            <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </a>
                        <a href="https://wa.me/911552462419" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-full hover:bg-primary hover:-translate-y-1 transition-all text-white border border-white/10 hover:border-primary group">
                            <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Copyright Line */}
            <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-secondary-foreground/50 text-xs font-medium uppercase tracking-widest text-center">
                <p>© 2026 Crazy Coffee. All rights reserved.</p>
                <div className="flex gap-4">
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
