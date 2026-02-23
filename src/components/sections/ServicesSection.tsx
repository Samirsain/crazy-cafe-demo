"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp, FadeIn } from "@/lib/motion";
import { Check, Phone, UtensilsCrossed, Heart, Sparkles, Coffee } from "lucide-react";

export function ServicesSection() {
    return (
        <section id="services" className="py-28 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left: The Dark Arched Card */}
                <FadeUp className="relative w-full max-w-[400px] mx-auto lg:mr-auto">
                    {/* Background decorations */}
                    <div className="absolute top-10 -left-10 w-20 h-20 bg-primary/20 rounded-full blur-2xl" />
                    <div className="absolute -bottom-10 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl text-4xl leading-none">🌿</div>

                    <div className="bg-secondary text-secondary-foreground rounded-t-[10rem] rounded-b-[2rem] p-6 shadow-2xl relative border-4 border-white/5 overflow-hidden">

                        {/* Circle logo */}
                        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white flex items-center justify-center rounded-full p-2 shadow-lg z-20 shadow-primary/30">
                            <div className="bg-primary/20 p-3 rounded-full border border-primary/20">
                                <Coffee className="w-6 h-6 text-primary" />
                            </div>
                        </div>

                        {/* Top Curved Image Area */}
                        <div className="relative aspect-square w-full rounded-full overflow-hidden mt-10 mb-8 border-[6px] border-primary/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                            <Image
                                src="/images/hero-coffee.png"
                                alt="Signature Drink"
                                fill
                                className="object-cover scale-110"
                            />
                        </div>

                        {/* Card Content Area */}
                        <div className="space-y-6 px-4">
                            <h3 className="font-playfair text-2xl font-bold text-white tracking-wide border-b border-white/10 pb-4 flex items-center gap-3">
                                <span className="text-primary"><Sparkles className="w-5 h-5" /></span>
                                Signature Experience
                            </h3>

                            <ul className="space-y-3">
                                {[
                                    { text: "Double Roasted Beans", icon: <Check className="w-4 h-4" /> },
                                    { text: "Rich Crema Topping", icon: <Check className="w-4 h-4" /> },
                                    { text: "100% Organic Milk", icon: <Check className="w-4 h-4" /> },
                                    { text: "Crafted by Experts", icon: <Check className="w-4 h-4" /> }
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white/80 font-medium">
                                        <div className="bg-primary/20 p-1.5 rounded-full text-primary shrink-0 border border-primary/30">
                                            {item.icon}
                                        </div>
                                        <span className="text-sm tracking-wide">{item.text}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-6 pb-2">
                                <Link href="https://wa.me/911552462419" target="_blank" rel="noopener noreferrer">
                                    <div className="bg-black/40 hover:bg-primary transition-colors border border-primary/50 rounded-2xl p-4 flex items-center justify-between cursor-pointer group">
                                        <div>
                                            <p className="text-xs text-white/60 font-bold uppercase tracking-widest mb-1">Free Delivery</p>
                                            <p className="text-xl font-bold text-white group-hover:text-black transition-colors">01552 462419</p>
                                        </div>
                                        <div className="bg-primary group-hover:bg-white p-3 rounded-full text-white group-hover:text-primary transition-colors shadow-lg">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Left hanging price tag */}
                    <div className="absolute bottom-[20%] -left-8 bg-primary text-white font-bold text-xl px-4 py-3 rounded-l-2xl shadow-xl flex items-center gap-2 border-r-4 border-white/20">
                        ₹120 <span className="text-xs uppercase opacity-75 font-medium ml-1 block">Start</span>
                    </div>
                </FadeUp>

                {/* Right: Text Copy Content */}
                <div className="space-y-8 relative z-10 px-4">
                    <FadeUp>
                        <h2 className="text-5xl md:text-6xl text-foreground leading-[1.1]">
                            <span className="font-script text-[1.4em] font-normal text-primary">Za Dobro Jutro</span>
                            <br />
                            <span className="font-playfair font-black tracking-wide mt-2 block">Good Morning</span>
                        </h2>
                    </FadeUp>

                    <FadeUp delay={0.15}>
                        <p className="text-muted-foreground text-lg leading-[1.8] font-medium max-w-lg">
                            We pride ourselves on offering the perfect start to your day. Our award-winning signature
                            coffees are crafted to wake you up gently, paired beautifully with fresh, locally sourced breakfast bites.
                        </p>
                        <p className="text-muted-foreground text-lg leading-[1.8] font-medium max-w-lg mt-4">
                            Join us for early morning peace, fresh pastries, and the rich aroma of our handpicked beans. Experience the morning like never before at Crazy Coffee.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.25} className="grid grid-cols-2 gap-6 pt-4 max-w-lg">
                        <div className="flex gap-4 items-start">
                            <div className="bg-primary/10 p-3 flex items-center justify-center rounded-2xl">
                                <UtensilsCrossed className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-foreground">Fresh Food</span>
                                <span className="text-xs text-muted-foreground mt-1 leading-relaxed">Made directly in our kitchen every day.</span>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="bg-accent/10 p-3 flex items-center justify-center rounded-2xl">
                                <Heart className="w-5 h-5 text-accent" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-foreground">Healthy</span>
                                <span className="text-xs text-muted-foreground mt-1 leading-relaxed">Organic options tailored for everyone.</span>
                            </div>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.35}>
                        <Link href="#menu">
                            <button className="bg-secondary text-white font-bold text-sm uppercase tracking-wider py-4 px-10 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all mt-4 border-0">
                                Online Menu
                            </button>
                        </Link>
                    </FadeUp>
                </div>

            </div>
        </section>
    );
}
