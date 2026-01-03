/*
 * Floating3DCardElement
 * 
 * A 3D tilt-effect card using framer-motion springs.
 * 
 * DEPENDENCIES:
 * - framer-motion
 * - lucide-react
 * - clsx, tailwind-merge (for cn utility - INCLUDED IN FILE)
 * 
 * INSTALLATION:
 * npm install framer-motion lucide-react clsx tailwind-merge
 * 
 * USAGE:
 * <Floating3DCardElement 
 *    title="Safe Walk" 
 *    tagline="Live Journey Tracking" 
 *    description="Share your real-time location with trusted contacts." 
 *    gradient="from-blue-500 to-cyan-500"
 * />
 */

"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Inline cn utility
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Floating3DCardProps {
    title?: string;
    tagline?: string;
    description?: string;
    price?: string;
    gradient?: string;
}

export default function Floating3DCardElement({
    title = "Safe Walk",
    tagline = "Live Journey Tracking",
    description = "Share your real-time location with trusted contacts during late night commutes.",
    price = "Free",
    gradient = "from-blue-500 to-cyan-500"
}: Floating3DCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            // CUSTOMIZATION: Card Dimensions
            // Adjust 'h-96' and 'max-w-sm' to fit your layout needs.
            className="relative h-96 w-full max-w-sm rounded-3xl bg-white/5 border border-white/10 p-8 group cursor-pointer perspective-[1000px] mx-auto"
        >
            <div
                style={{
                    transform: "translateZ(75px)",
                    transformStyle: "preserve-3d",
                }}
            >
                <div className={cn(
                    "inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r text-white shadow-lg mb-6",
                    gradient
                )}>
                    {title}
                </div>

                <h3 className="text-3xl font-bold text-white mb-2 translate-z-10">
                    {tagline}
                </h3>

                <p className="text-white/50 text-sm mb-12 min-h-[60px]">
                    {description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-light text-white">{price}</span>
                    {/* CUSTOMIZATION: Hover Button Color */}
                    <span className="p-3 rounded-full bg-white/10 group-hover:bg-pink-500 transition-colors">
                        <ArrowUpRight className="w-5 h-5 text-white" />
                    </span>
                </div>
            </div>

            {/* Gloss overlay */}
            <div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                    transform: "translateZ(50px)",
                }}
            />
        </motion.div>
    );
}
