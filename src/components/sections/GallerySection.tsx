"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp, FadeIn } from "@/lib/motion";
import { GALLERY_DATA } from "@/lib/data";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GallerySection() {
    // Only use the top 3 images for the BiteBliss masonry layout
    const displayImages = GALLERY_DATA.slice(0, 3);

    return (
        <section id="gallery" className="py-32 bg-background relative overflow-hidden z-10">
            {/* Small floating elements */}
            <div className="absolute top-20 right-10 text-2xl opacity-60 rotate-45">🌿</div>
            <div className="absolute bottom-10 left-[40%] text-3xl opacity-50 -rotate-12">🍅</div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left: Content */}
                <div className="space-y-6 relative z-10">
                    <FadeUp>
                        <h2 className="font-script text-5xl md:text-6xl text-foreground font-normal leading-tight">
                            Image Gallery
                        </h2>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <p className="text-muted-foreground mt-4 text-base leading-relaxed max-w-sm">
                            From cozy corners to perfectly plated food — here&apos;s a peek at what makes Crazy Coffee special. Follow us on our socials to see more!
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.2} className="pt-4">
                        <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <Button className="rounded-full px-8 h-12 text-sm uppercase tracking-wider font-bold shadow-lg hover:shadow-xl transition-all duration-300 bg-secondary text-white border-0 hover:-translate-y-1">
                                Follow Us <Instagram className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </FadeUp>
                </div>

                {/* Right: Masonry Images */}
                <FadeIn delay={0.3} className="relative h-[450px] w-full">
                    <div className="absolute top-0 right-0 w-[55%] h-[70%] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white z-10 hover:z-30 hover:scale-105 transition-all duration-500">
                        <Image
                            src={displayImages[0]?.src || "/images/hero-coffee.png"}
                            alt={displayImages[0]?.alt || "Gallery Image"}
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="absolute bottom-0 left-0 w-[55%] h-[60%] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white z-20 hover:z-30 hover:scale-105 transition-all duration-500">
                        <Image
                            src={displayImages[1]?.src || "/images/about-interior.png"}
                            alt={displayImages[1]?.alt || "Gallery Image"}
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="absolute bottom-8 right-8 w-[40%] h-[50%] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white z-20 hover:z-30 hover:scale-105 transition-all duration-500">
                        <Image
                            src={displayImages[2]?.src || "/images/gallery-food.png"}
                            alt={displayImages[2]?.alt || "Gallery Image"}
                            fill
                            className="object-cover"
                        />
                    </div>
                </FadeIn>
            </div>

        </section>
    );
}
