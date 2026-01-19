import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code, Cpu, Globe } from 'lucide-react';

const Hero = () => {
    // Floating animation variants
    const floatingVariant = {
        hidden: { opacity: 0, y: 50 },
        visible: (i) => ({
            opacity: 1,
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                opacity: { duration: 0.8, delay: i * 0.2 },
                y: { repeat: Infinity, duration: 4 + i, ease: "easeInOut" },
                x: { repeat: Infinity, duration: 5 + i, ease: "easeInOut" },
                rotate: { repeat: Infinity, duration: 6 + i, ease: "easeInOut" }
            }
        })
    };

    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hero-badge"
                    >
                        <Sparkles size={16} />
                        <span>Premium Software Solutions</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Building the <br />
                        <span className="gradient-text">Digital Future</span> <br />
                        for Enterprise.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        We engineer world-class web applications, AI solutions, and
                        business automation systems that drive growth and efficiency.
                    </motion.p>

                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <a href="#contact" className="btn-link btn-link-purple">
                            Get Started <ArrowRight size={18} />
                        </a>
                        <a href="#portfolio" className="btn-link btn-link-blue">
                            View Our Work
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <div className="stat-item">
                            <span className="stat-number">50+</span>
                            <span className="stat-label">Projects</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">98%</span>
                            <span className="stat-label">Retention</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">24/7</span>
                            <span className="stat-label">Support</span>
                        </div>
                    </motion.div>
                </div>

                {/* Floating Elements/Visuals */}
                <div className="hero-visuals">
                    <div className="glow-sphere"></div>

                    <motion.div
                        custom={0}
                        variants={floatingVariant}
                        initial="hidden"
                        animate="visible"
                        className="floating-icon icon-1 glass-card"
                    >
                        <Code size={32} color="#22d3ee" />
                    </motion.div>

                    <motion.div
                        custom={1}
                        variants={floatingVariant}
                        initial="hidden"
                        animate="visible"
                        className="floating-icon icon-2 glass-card"
                    >
                        <Cpu size={32} color="#c084fc" />
                    </motion.div>

                    <motion.div
                        custom={2}
                        variants={floatingVariant}
                        initial="hidden"
                        animate="visible"
                        className="floating-icon icon-3 glass-card"
                    >
                        <Globe size={32} color="#f472b6" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
