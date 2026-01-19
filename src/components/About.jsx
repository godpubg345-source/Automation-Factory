import React from 'react';
import { Target, Zap, Users, CheckCircle, Rocket, Globe } from 'lucide-react';
import TiltCard from './TiltCard';

const About = () => {
    const features = [
        { icon: <Target size={24} />, title: 'Precision Engineering', desc: 'Clean, scalable code architecture' },
        { icon: <Zap size={24} />, title: 'Fast Delivery', desc: 'Agile sprints with weekly updates' },
        { icon: <Users size={24} />, title: 'Dedicated Team', desc: 'Direct communication, no middlemen' },
    ];

    const techStack = [
        'React', 'Next.js', 'Node.js', 'Python', 'Flutter', 'AWS', 'MongoDB', 'PostgreSQL', 'TensorFlow', 'Docker'
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-content">
                        <h2>
                            Who is <span className="gradient-text">Automation Factory</span>?
                        </h2>
                        <p>
                            We are a UK-registered software development agency founded by three passionate
                            full-stack developers with combined experience of 10+ years in building enterprise
                            solutions for startups and Fortune 500 companies alike.
                        </p>
                        <p>
                            Based in London but working globally, we specialize in turning complex business
                            challenges into elegant software solutions. Whether you need a customer-facing
                            web app, an AI-powered analytics platform, or end-to-end business automation —
                            we've got you covered.
                        </p>

                        <div className="about-features">
                            {features.map((feature, index) => (
                                <div key={index} className="about-feature">
                                    <div className="about-feature-icon">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <span style={{ fontWeight: 600, display: 'block' }}>{feature.title}</span>
                                        <span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>{feature.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="about-visual">
                        <TiltCard className="about-card">
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '24px', fontWeight: 700 }}>
                                <Globe size={20} style={{ display: 'inline', marginRight: '8px', color: '#06b6d4' }} />
                                Our Technology Stack
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
                                {techStack.map((tech, index) => (
                                    <span key={index} style={{
                                        padding: '6px 14px',
                                        background: 'rgba(6, 182, 212, 0.1)',
                                        border: '1px solid rgba(6, 182, 212, 0.2)',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem',
                                        color: '#06b6d4'
                                    }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <h4 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: 600 }}>
                                <Rocket size={18} style={{ display: 'inline', marginRight: '8px', color: '#a855f7' }} />
                                Why Clients Choose Us
                            </h4>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {[
                                    'Transparent pricing — no hidden costs',
                                    'Weekly progress demos & reports',
                                    'Post-launch support & maintenance',
                                    'NDA & IP protection guaranteed',
                                    'Flexible engagement models',
                                ].map((item, index) => (
                                    <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#a1a1aa', fontSize: '0.95rem' }}>
                                        <CheckCircle size={16} style={{ color: '#22c55e', flexShrink: 0 }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </TiltCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
