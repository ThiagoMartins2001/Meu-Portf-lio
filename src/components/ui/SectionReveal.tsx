"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function SectionReveal({ children, id, className = "" }: { children: ReactNode, id?: string, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            id={id}
            className={`w-full ${className}`}
        >
            {children}
        </motion.div>
    );
}
