"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeUp, FadeIn } from "@/lib/motion";
import { motion } from "framer-motion";
import { Phone, Users, Clock, ArrowRight } from "lucide-react";

export function HeroSection() {
    return (
        <section id="home" className="relative bg-secondary text-secondary-foreground pt-32 pb-48 overflow-hidden z-10">
            {/* Organic Floating Shapes */}
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-20 right-[40%] w-4 h-4 bg-primary rounded-full" />
            <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-40 right-20 w-8 h-8 bg-transparent border-4 border-primary rounded-full" />
            <motion.div animate={{ x: [0, -20, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute bottom-60 left-[45%] w-6 h-6 bg-transparent border-[3px] border-primary/50" style={{ rotate: "45deg" }} />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full relative z-20">
                {/* Left Content */}
                <div className="space-y-12 z-10">
                    <FadeUp>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-white">
                            <span className="font-playfair font-black tracking-wide">Hanumangarh&apos;s</span>
                            <br />
                            <span className="font-script text-[1.4em] font-light text-white drop-shadow-[0_2px_10px_rgba(245,158,11,0.3)]">Crazy Coffee</span>
                            <br />
                            <span className="font-playfair text-3xl sm:text-4xl text-primary font-bold">Premium Cafe Experience</span>
                        </h1>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <p className="text-secondary-foreground/80 text-lg max-w-xl font-medium">
                            The one and only genuine premium cafe vibe in town.
                            From perfect brews to delicious bites.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.2} className="flex flex-wrap gap-4 items-center">
                        <Link href="#contact">
                            <Button size="lg" className="rounded-full px-8 h-12 text-sm font-bold bg-white text-secondary hover:bg-white/90 hover:scale-105 transition-all duration-300">
                                <Phone className="mr-2 w-4 h-4" />
                                01552 462 419
                            </Button>
                        </Link>
                        <Link href="#menu">
                            <Button size="lg" className="rounded-full px-8 h-12 text-sm font-bold shadow-[0_4px_20px_rgba(245,158,11,0.4)] hover:shadow-[0_4px_25px_rgba(245,158,11,0.6)] hover:-translate-y-1 transition-all duration-300 bg-primary text-white border-0">
                                Explore Menu
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </FadeUp>

                    <FadeUp delay={0.3}>
                        <div className="flex items-center gap-10 pt-4">
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center border border-primary/30">
                                    <Users className="w-6 h-6 text-primary" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold text-white">1,240+</span>
                                    <span className="text-xs text-secondary-foreground/60 uppercase font-bold tracking-wider">Happy People</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center border border-primary/30">
                                    <Clock className="w-6 h-6 text-primary" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold text-white">9 AM</span>
                                    <span className="text-xs text-secondary-foreground/60 uppercase font-bold tracking-wider">To 11:30 PM</span>
                                </div>
                            </div>
                        </div>
                    </FadeUp>
                </div>

                {/* Right: Hero Image - BiteBliss Style Overlapping Circles */}
                <FadeIn delay={0.3} className="relative w-full max-w-[600px] mx-auto hidden lg:block">
                    {/* Big Orange Underlying Circle */}
                    <div className="absolute top-[10%] -right-10 w-[550px] h-[550px] bg-primary rounded-full z-0" />

                    {/* Floating wavy lines SVG (simulated with border radii) */}
                    <div className="absolute top-[-5%] right-20 z-10 opacity-70">
                        <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 20C10 0 30 0 40 20C50 40 70 40 80 20" stroke="white" strokeWidth="3" strokeLinecap="round" />
                            <path d="M0 35C10 15 30 15 40 35C50 55 70 55 80 35" stroke="white" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    </div>

                    <div className="relative aspect-square z-20 drop-shadow-2xl">
                        <Image
                            src="/images/hero-coffee.png"
                            alt="Premium cafe experience"
                            fill
                            className="object-cover rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[8px] border-secondary"
                            priority
                        />
                    </div>
                </FadeIn>
            </div>

            {/* Torn Paper Bottom Edge */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-30 transform translate-y-[1px]">
                <svg
                    className="relative block w-full h-[60px] md:h-[90px]"
                    preserveAspectRatio="none"
                    viewBox="0 0 1200 120"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M321.39 56.44c58-10.79 114.16-30.13 172-41.86 82.39-16.72 168.19-17.73 250.45-.39C823.78 31 906.67 72 985.66 92.83c70.05 18.48 146.53 26.09 214.34 3V120H0V0c45.39 30.58 89.34 60.1 146.47 70.39 49.33 8.87 114.9-10.3 174.92-13.95z"
                        fill="var(--background)"
                    ></path>
                </svg>
            </div>
        </section>
    );
}
