"use client";

import { FadeUp, staggerContainer } from "@/lib/motion";
import { motion } from "framer-motion";
import { REVIEWS_DATA } from "@/lib/data";
import { Star, Quote } from "lucide-react";

export function ReviewsSection() {
    return (
        <section className="py-28 bg-[#FFF8F0] relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
                    <div className="space-y-4 max-w-xl">
                        <FadeUp>
                            <h2 className="text-5xl md:text-6xl text-foreground leading-[1.1]">
                                <span className="font-script text-[1.4em] font-normal text-primary">Real Reviews</span>
                                <br />
                                <span className="font-playfair font-black tracking-wide mt-2 block">
                                    Don&apos;t Take Our Word,<br />Take Theirs
                                </span>
                            </h2>
                        </FadeUp>
                    </div>

                    <FadeUp delay={0.15}>
                        <div className="bg-card p-6 rounded-3xl border border-border shadow-xl flex items-center gap-6">
                            <div className="text-center">
                                <span className="text-4xl font-bold text-foreground block">4.8</span>
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Google Rating</span>
                            </div>
                            <div className="h-10 w-px bg-border" />
                            <div className="space-y-1.5">
                                <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} className="w-4 h-4 text-primary fill-primary" />
                                    ))}
                                </div>
                                <span className="text-xs font-medium text-muted-foreground">Based on 1,240+ reviews</span>
                            </div>
                        </div>
                    </FadeUp>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {REVIEWS_DATA.map((review, index) => (
                        <FadeUp key={review.id} delay={index * 0.1}>
                            <div className="bg-card p-8 md:p-10 rounded-3xl border border-border shadow-sm relative group hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 cursor-default">
                                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/8 group-hover:text-primary/15 transition-colors" />

                                <div className="flex gap-0.5 mb-5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating ? "text-primary fill-primary" : "text-border fill-border"}`}
                                        />
                                    ))}
                                </div>

                                <p className="font-medium text-foreground text-base md:text-lg mb-8 italic leading-relaxed">
                                    &ldquo;{review.text}&rdquo;
                                </p>

                                <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-bold text-primary text-sm border border-primary/10">
                                        {review.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-foreground">{review.name}</h4>
                                        <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-medium">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
