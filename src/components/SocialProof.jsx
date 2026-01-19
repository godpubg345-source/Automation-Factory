import React, { useState, useEffect } from 'react';
import { X, Users } from 'lucide-react';

const SocialProof = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentProof, setCurrentProof] = useState(0);

    const proofs = [
        { name: 'Sarah J.', location: 'London, UK', action: 'just booked a consultation', time: '2 min ago' },
        { name: 'Michael C.', location: 'Dubai, UAE', action: 'submitted a project inquiry', time: '5 min ago' },
        { name: 'TechCorp Ltd', location: 'Manchester, UK', action: 'started a new project', time: '12 min ago' },
        { name: 'Emily R.', location: 'New York, USA', action: 'requested a quote', time: '18 min ago' },
        { name: 'David W.', location: 'Sydney, AU', action: 'scheduled a demo', time: '25 min ago' },
    ];

    useEffect(() => {
        // Show first popup after 5 seconds
        const initialTimer = setTimeout(() => {
            setIsVisible(true);
        }, 5000);

        return () => clearTimeout(initialTimer);
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        // Hide after 5 seconds
        const hideTimer = setTimeout(() => {
            setIsVisible(false);

            // Show next one after 15 seconds
            setTimeout(() => {
                setCurrentProof((prev) => (prev + 1) % proofs.length);
                setIsVisible(true);
            }, 15000);
        }, 5000);

        return () => clearTimeout(hideTimer);
    }, [isVisible, currentProof]);

    if (!isVisible) return null;

    const proof = proofs[currentProof];

    return (
        <div className="social-proof">
            <div className="social-proof-icon">
                <Users size={20} />
            </div>
            <div className="social-proof-content">
                <p className="social-proof-text">
                    <strong>{proof.name}</strong> from {proof.location}
                </p>
                <p className="social-proof-action">{proof.action}</p>
                <p className="social-proof-time">{proof.time}</p>
            </div>
            <button
                className="social-proof-close"
                onClick={() => setIsVisible(false)}
            >
                <X size={14} />
            </button>
        </div>
    );
};

export default SocialProof;
