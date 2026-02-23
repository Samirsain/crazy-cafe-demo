"use client";

import Image from "next/image";
import { useState } from "react";
import { FadeUp, staggerContainer } from "@/lib/motion";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_DATA } from "@/lib/data";
import { Plus, Coffee, UtensilsCrossed, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MenuSection() {
    const [activeCategory, setActiveCategory] = useState(MENU_DATA.categories[0]);

    const activeItems = MENU_DATA.items.filter(
        (item) => item.category === activeCategory
    );

    return (
        <section id="menu" className="py-28 bg-background overflow-hidden relative">
            <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                {/* Left: Text & Tabs Content */}
                <div className="lg:col-span-4 space-y-8 sticky top-32">
                    <FadeUp>
                        <h2 className="text-5xl md:text-6xl text-foreground font-black leading-tight border-l-4 border-primary pl-6">
                            <span className="font-script text-[1.4em] font-light text-primary block -mb-2 -ml-2">Online Menu</span>
                            Explore<br />Our Cafe
                        </h2>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <p className="text-muted-foreground text-lg leading-[1.8] font-medium pl-6">
                            Everything is made fresh to order. Select a category below to browse our selection of hand-crafted coffees, decadent shakes, and gourmet bites.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.2} className="pl-6 space-y-3">
                        {MENU_DATA.categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`w-full text-left flex items-center justify-between px-6 py-4 rounded-2xl font-bold transition-all duration-300 border shadow-sm ${activeCategory === category
                                        ? "bg-secondary text-white border-secondary scale-[1.02]"
                                        : "bg-white text-foreground border-border hover:border-primary/50 hover:shadow-md"
                                    }`}
                            >
                                <span className="flex items-center gap-3">
                                    {category === "Coffee" && <Coffee className="w-5 h-5" />}
                                    {category === "Shakes" && <Star className="w-5 h-5" />}
                                    {(category === "Snacks" || category === "Desserts") && <UtensilsCrossed className="w-5 h-5" />}
                                    {category}
                                </span>
                                {activeCategory === category && (
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                )}
                            </button>
                        ))}
                    </FadeUp>
                </div>

                {/* Right: Digital Menu Display */}
                <div className="lg:col-span-8 relative">
                    {/* Perspective Frame simulating a tablet/device layout */}
                    <FadeUp delay={0.3} className="bg-white rounded-[2rem] border border-border shadow-2xl overflow-hidden relative min-h-[600px]">
                        <div className="bg-secondary/5 px-8 py-6 border-b border-border flex justify-between items-center sticky top-0 backdrop-blur-md z-20">
                            <h3 className="font-playfair text-2xl font-bold text-foreground capitalize tracking-wide">
                                {activeCategory}
                            </h3>
                            <div className="bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                {activeItems.length} items
                            </div>
                        </div>

                        <div className="p-4 sm:p-8 bg-background/50 h-full">
                            <motion.div
                                variants={staggerContainer}
                                initial="hidden"
                                animate="show"
                                key={activeCategory} // Force re-animation on tab change
                                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                            >
                                <AnimatePresence mode="popLayout">
                                    {activeItems.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                            transition={{ duration: 0.4 }}
                                            className="bg-white rounded-[1.5rem] border border-border/50 overflow-hidden group hover:shadow-2xl hover:border-primary/30 transition-all cursor-default"
                                        >
                                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg font-bold text-sm text-foreground">
                                                    {item.price}
                                                </div>
                                            </div>

                                            <div className="p-6">
                                                <h4 className="font-playfair text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                                    {item.name}
                                                </h4>
                                                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                                    {item.description}
                                                </p>

                                                <Button size="sm" variant="ghost" className="w-full mt-6 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-xl transition-colors font-bold group/btn">
                                                    <Plus className="w-4 h-4 mr-2 group-hover/btn:rotate-90 transition-transform" />
                                                    Select
                                                </Button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
