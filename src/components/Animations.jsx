import React from 'react';
import { motion } from 'framer-motion';

// Animation variants for scroll animations
export const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

export const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

// Animated section wrapper component
export const AnimatedSection = ({ children, className, variants = fadeInUp }) => {
    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={variants}
        >
            {children}
        </motion.div>
    );
};

// Animated header component
export const AnimatedHeader = ({ children, className }) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            {children}
        </motion.div>
    );
};

// Staggered grid container
export const StaggeredGrid = ({ children, className }) => {
    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
        >
            {children}
        </motion.div>
    );
};

// Animated card component
export const AnimatedCard = ({ children, className, index = 0 }) => {
    return (
        <motion.div
            className={className}
            variants={fadeInUp}
            whileHover={{
                y: -10,
                transition: { duration: 0.3 }
            }}
        >
            {children}
        </motion.div>
    );
};

export default {
    fadeInUp,
    fadeInLeft,
    fadeInRight,
    staggerContainer,
    scaleIn,
    AnimatedSection,
    AnimatedHeader,
    StaggeredGrid,
    AnimatedCard
};
