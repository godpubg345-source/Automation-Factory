import React from 'react';
import { Globe, Smartphone, Bot, Settings, Cloud, Palette, Code, BarChart3 } from 'lucide-react';
import TiltCard from './TiltCard';

const Services = () => {
    const services = [
        {
            icon: <Globe />,
            title: 'Web Development',
            desc: 'Custom websites, e-commerce stores, SaaS platforms, and enterprise portals using React, Next.js, and Node.js. SEO optimized & blazing fast.',
            color: '#06b6d4',
            tech: 'React • Next.js • Node.js'
        },
        {
            icon: <Smartphone />,
            title: 'Mobile App Development',
            desc: 'Native iOS/Android apps and cross-platform solutions. From consumer apps to enterprise mobility — we build apps users love.',
            color: '#a855f7',
            tech: 'Flutter • React Native • Swift'
        },
        {
            icon: <Bot />,
            title: 'AI & Machine Learning',
            desc: 'Intelligent chatbots, recommendation engines, computer vision, NLP solutions, and predictive analytics that give you competitive edge.',
            color: '#22c55e',
            tech: 'Python • TensorFlow • OpenAI'
        },
        {
            icon: <Settings />,
            title: 'Business Automation',
            desc: 'Eliminate manual tasks with RPA, workflow automation, and custom integrations. Save 100s of hours and reduce human error.',
            color: '#f97316',
            tech: 'n8n • Zapier • Custom APIs'
        },
        {
            icon: <Cloud />,
            title: 'Cloud & DevOps',
            desc: 'Scalable cloud infrastructure, CI/CD pipelines, containerization, and 24/7 monitoring. We keep your systems running smoothly.',
            color: '#3b82f6',
            tech: 'AWS • Azure • Docker • K8s'
        },
        {
            icon: <Palette />,
            title: 'UI/UX Design',
            desc: 'User research, wireframes, prototypes, and pixel-perfect designs. We create interfaces that convert visitors into customers.',
            color: '#ec4899',
            tech: 'Figma • Adobe XD • Framer'
        },
        {
            icon: <Code />,
            title: 'Custom Software',
            desc: 'Enterprise resource planning (ERP), CRM systems, inventory management, and any custom solution tailored to your workflow.',
            color: '#eab308',
            tech: 'Full-Stack • API Development'
        },
        {
            icon: <BarChart3 />,
            title: 'Data & Analytics',
            desc: 'Real-time dashboards, business intelligence tools, data pipelines, and visualization. Turn your data into actionable insights.',
            color: '#ef4444',
            tech: 'Power BI • Tableau • Python'
        }
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <h2 className="section-title">
                    What We <span className="gradient-text">Offer</span>
                </h2>
                <p className="section-subtitle">
                    End-to-end technology solutions from concept to deployment and beyond.
                    We handle the tech so you can focus on growing your business.
                </p>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <TiltCard key={index} className="glass-card service-card">
                            <div className="service-icon" style={{ color: service.color }}>
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <span style={{
                                display: 'inline-block',
                                marginTop: '12px',
                                fontSize: '0.8rem',
                                color: service.color,
                                opacity: 0.8
                            }}>
                                {service.tech}
                            </span>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
