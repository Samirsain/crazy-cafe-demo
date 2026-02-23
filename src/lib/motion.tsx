"use client";

import { motion, HTMLMotionProps, Variants } from "framer-motion";
import React from "react";

interface MotionProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    delay?: number;
}

export const FadeUp = ({ children, delay = 0, ...props }: MotionProps) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        {...props}
    >
        {children}
    </motion.div>
);

export const FadeIn = ({ children, delay = 0, ...props }: MotionProps) => (
    <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay }}
        {...props}
    >
        {children}
    </motion.div>
);

export const ScaleIn = ({ children, delay = 0, ...props }: MotionProps) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        {...props}
    >
        {children}
    </motion.div>
);

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};
