import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const LoadingScreen = ({ isLoading }) => {
    if (!isLoading) return null;

    return (
        <motion.div
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="loading-content">
                <motion.div
                    className="loading-logo"
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <Zap size={48} />
                </motion.div>
                <h2 className="loading-text">Automation Factory</h2>
                <div className="loading-bar">
                    <motion.div
                        className="loading-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />
                </div>
                <p className="loading-tagline">Building the future...</p>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
