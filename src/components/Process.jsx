import React from 'react';
import { Search, PenTool, Code2, Rocket, Headphones, ArrowRight } from 'lucide-react';

const Process = () => {
    const steps = [
        {
            number: '01',
            icon: <Search size={28} />,
            title: 'Discovery & Planning',
            description: 'We start by deeply understanding your business, goals, and target audience. Through workshops and interviews, we define project scope, timeline, and success metrics.',
            deliverables: ['Requirements Document', 'Project Roadmap', 'Technical Architecture'],
            duration: '1-2 Weeks'
        },
        {
            number: '02',
            icon: <PenTool size={28} />,
            title: 'Design & Prototype',
            description: 'Our designers create wireframes, mockups, and interactive prototypes. We iterate based on your feedback until the design perfectly matches your vision.',
            deliverables: ['Wireframes', 'UI/UX Design', 'Interactive Prototype'],
            duration: '2-3 Weeks'
        },
        {
            number: '03',
            icon: <Code2 size={28} />,
            title: 'Development & Testing',
            description: 'Our developers bring designs to life using clean, scalable code. We follow agile methodology with weekly demos so you can track progress and provide feedback.',
            deliverables: ['Frontend & Backend', 'API Integration', 'QA Testing'],
            duration: '4-8 Weeks'
        },
        {
            number: '04',
            icon: <Rocket size={28} />,
            title: 'Launch & Deployment',
            description: 'We deploy your product to production with zero downtime. Full documentation, training sessions, and handover ensure your team is ready to take over.',
            deliverables: ['Cloud Deployment', 'Documentation', 'Team Training'],
            duration: '1 Week'
        },
        {
            number: '05',
            icon: <Headphones size={28} />,
            title: 'Support & Growth',
            description: 'Our relationship doesn\'t end at launch. We provide ongoing maintenance, monitoring, and feature updates to help your product grow and evolve.',
            deliverables: ['24/7 Monitoring', 'Bug Fixes', 'Feature Updates'],
            duration: 'Ongoing'
        }
    ];

    return (
        <section id="process" className="process">
            <div className="container">
                <h2 className="section-title">
                    How We <span className="gradient-text">Work</span>
                </h2>
                <p className="section-subtitle">
                    A proven 5-step process that ensures every project is delivered on time,
                    within budget, and exceeds expectations.
                </p>

                <div className="process-timeline">
                    {steps.map((step, index) => (
                        <div key={index} className="process-step">
                            <div className="step-number">{step.number}</div>
                            <div className="step-content">
                                <div className="step-icon">{step.icon}</div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>

                                <div className="step-deliverables">
                                    <strong>Deliverables:</strong>
                                    <div className="deliverable-tags">
                                        {step.deliverables.map((item, i) => (
                                            <span key={i}>{item}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="step-duration">
                                    <span>⏱️ {step.duration}</span>
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <div className="step-arrow">
                                    <ArrowRight size={20} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
