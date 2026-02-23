"use client";

import Link from "next/link";
import { FadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Clock, Send } from "lucide-react";

export function ContactSection() {
    return (
        <section id="contact" className="pt-28 pb-40 bg-background relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 mb-16">
                <div className="text-center md:text-left mb-16">
                    <FadeUp>
                        <h2 className="font-script text-5xl md:text-6xl text-foreground font-normal leading-tight">
                            Contact Us!
                        </h2>
                    </FadeUp>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left: Info Cards (BiteBliss style) */}
                    <div className="space-y-4">
                        <FadeUp delay={0.1}>
                            <div className="flex items-center gap-6 bg-white border border-border/50 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
                                <div className="bg-primary/20 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                                    <MapPin className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground text-sm">Off Rd, opposite Agarwal Dharamshala</h4>
                                    <p className="text-sm text-muted-foreground">Hanumangarh, Rajasthan 335512</p>
                                </div>
                            </div>
                        </FadeUp>

                        <FadeUp delay={0.2}>
                            <div className="flex items-center gap-6 bg-white border border-border/50 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
                                <div className="bg-primary/20 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                                    <Phone className="w-6 h-6 text-primary" />
                                </div>
                                <h4 className="font-bold text-foreground text-sm">01552 462 419</h4>
                            </div>
                        </FadeUp>

                        <FadeUp delay={0.3}>
                            <div className="flex items-center gap-6 bg-white border border-border/50 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
                                <div className="bg-primary/20 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                                    <Clock className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground text-sm">Mon - Sun: 09:00 - 23:30</h4>
                                </div>
                            </div>
                        </FadeUp>
                    </div>

                    {/* Right: Contact Form */}
                    <FadeUp delay={0.2}>
                        <div className="bg-white rounded-[2rem] border border-border shadow-xl p-8 md:p-10 relative">
                            <h3 className="font-playfair text-2xl font-bold text-foreground mb-6">Reach Out</h3>
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <Input id="name" placeholder="Your name" className="rounded-xl h-14 bg-muted/30 border-border/50 shadow-inner" />
                                <Input id="email" type="email" placeholder="Your email address" className="rounded-xl h-14 bg-muted/30 border-border/50 shadow-inner" />
                                <Textarea id="message" placeholder="Message" className="rounded-xl bg-muted/30 border-border/50 shadow-inner min-h-[120px] resize-none" />

                                <Button type="submit" className="rounded-full px-8 h-12 text-sm font-bold bg-secondary text-white hover:bg-secondary/90 border-0 shadow-lg cursor-pointer transition-all hover:-translate-y-1">
                                    Send <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </form>
                        </div>
                    </FadeUp>
                </div>
            </div>

            {/* Map Block exactly above footer */}
            <FadeUp delay={0.4} className="relative z-10 opacity-70 mb-[-100px] pointer-events-none px-6">
                <div className="max-w-6xl mx-auto h-[250px] rounded-[2rem] overflow-hidden border">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3488.756262973163!2d74.32185567540989!3d29.588667975143323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39172421b8b8b8b8%3A0x6b8b8b8b8b8b8b8b!2sHanumangarh%2C%20Rajasthan%20335512%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    />
                </div>
            </FadeUp>

            {/* Torn Paper Bottom Edge heading into Footer */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-30 transform translate-y-[1px]">
                <svg
                    className="relative block w-full h-[60px] md:h-[90px]"
                    preserveAspectRatio="none"
                    viewBox="0 0 1200 120"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M321.39 56.44c58-10.79 114.16-30.13 172-41.86 82.39-16.72 168.19-17.73 250.45-.39C823.78 31 906.67 72 985.66 92.83c70.05 18.48 146.53 26.09 214.34 3V120H0V0c45.39 30.58 89.34 60.1 146.47 70.39 49.33 8.87 114.9-10.3 174.92-13.95z"
                        fill="var(--secondary)"
                    ></path>
                </svg>
            </div>
        </section>
    );
}
