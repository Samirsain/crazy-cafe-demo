"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeUp, FadeIn } from "@/lib/motion";
import { Coffee, Award, Sparkles } from "lucide-react";

export function AboutSection() {
    return (
        <section id="about" className="py-28 bg-background relative overflow-hidden">
            {/* Floating Ingredients / Elements */}
            <div className="absolute top-10 left-10 text-4xl opacity-50 rotate-12">☕</div>
            <div className="absolute top-40 right-10 text-3xl opacity-40 -rotate-12">🌿</div>
            <div className="absolute bottom-20 left-1/2 text-2xl opacity-60 rotate-45">✨</div>
            <div className="absolute bottom-40 right-1/4 text-4xl opacity-30 -rotate-45">☕</div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left: Image (Circular Plate Style) */}
                <FadeUp className="relative flex justify-center inset-0 lg:justify-start">
                    <div className="relative w-full max-w-[450px] aspect-square mx-auto">
                        <div className="w-full h-full rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-8 border-white">
                            <Image
                                src="/images/about-interior.png"
                                alt="Cozy interior"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Logo Badge pinned to the circle */}
                        <div className="absolute -top-6 -right-6 lg:-right-10 bg-secondary text-secondary-foreground font-script text-2xl px-6 py-4 rounded-full shadow-xl rotate-[10deg] border-4 border-white flex items-center justify-center">
                            Crazy Coffee
                        </div>
                    </div>
                </FadeUp>

                {/* Right: Content */}
                <div className="space-y-8 relative z-10">
                    <FadeUp>
                        <h2 className="font-playfair text-4xl md:text-5xl font-black text-foreground leading-[1.15]">
                            <span className="font-script text-[1.4em] font-light text-primary block -mb-4">Get To Know Us</span>
                            Not Just Coffee,<br />It&apos;s A Feeling
                        </h2>
                    </FadeUp>

                    <FadeUp delay={0.15}>
                        <p className="text-muted-foreground text-lg leading-[1.8] font-medium">
                            Crazy Coffee isn&apos;t just another cafe — it&apos;s where Hanumangarh comes alive.
                            Whether you&apos;re craving a bold espresso after a long day, sharing a shake with friends,
                            or just finding your quiet corner.
                        </p>
                        <p className="text-muted-foreground text-lg leading-[1.8] font-medium mt-4">
                            We pride ourselves on using 100% natural ingredients, handpicked beans, and a whole lot of love in every cup we serve. Check out our vibe!
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.25}>
                        <Link href="#gallery">
                            <Button size="lg" className="rounded-full px-12 h-14 text-sm uppercase tracking-wider font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-secondary text-white border-0 mt-4">
                                See Our Vibe
                            </Button>
                        </Link>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
