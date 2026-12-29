"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function SectionReveal({
    children,
    id,
    className = "",
    preserve3d = false,
}: {
    children: ReactNode;
    id?: string;
    className?: string;
    preserve3d?: boolean;
}) {
    return (
        <motion.div
            initial={preserve3d ? { opacity: 0, y: 100 } : { opacity: 0, y: 100, filter: "blur(10px)" }}
            whileInView={preserve3d ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            id={id}
            className={`w-full ${className}`}
            style={preserve3d ? { transformStyle: "preserve-3d" } : undefined}
        >
            {children}
        </motion.div>
    );
}
