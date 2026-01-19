import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            category: 'Web Development',
            description: 'Full-stack e-commerce solution with AI-powered product recommendations, real-time inventory management, and integrated payment processing. Increased client sales by 150%.',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
            tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
            results: ['150% Sales Increase', '50K+ Users', '99.9% Uptime'],
            link: '#',
            github: '#'
        },
        {
            title: 'Healthcare AI Assistant',
            category: 'AI & Machine Learning',
            description: 'Intelligent medical diagnosis support system using NLP and computer vision. Processes patient symptoms and medical images to assist healthcare professionals.',
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
            tech: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Docker'],
            results: ['95% Accuracy', '10K+ Diagnoses', '5 Hospitals'],
            link: '#',
            github: '#'
        },
        {
            title: 'Logistics Management App',
            category: 'Mobile Development',
            description: 'Cross-platform mobile app for fleet tracking, route optimization, and delivery management. Real-time GPS tracking with offline support.',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
            tech: ['Flutter', 'Firebase', 'Google Maps', 'Node.js'],
            results: ['30% Cost Reduction', '500+ Drivers', '1M+ Deliveries'],
            link: '#',
            github: '#'
        },
        {
            title: 'Factory Automation System',
            category: 'Business Automation',
            description: 'End-to-end manufacturing automation with IoT sensors, predictive maintenance, and real-time production monitoring dashboard.',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
            tech: ['Python', 'MQTT', 'React', 'PostgreSQL', 'Grafana'],
            results: ['40% Efficiency Gain', '24/7 Monitoring', '3 Factories'],
            link: '#',
            github: '#'
        },
        {
            title: 'FinTech Dashboard',
            category: 'Data Analytics',
            description: 'Real-time financial analytics platform with customizable dashboards, automated reporting, and AI-powered fraud detection system.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
            tech: ['React', 'D3.js', 'Python', 'PostgreSQL', 'Redis'],
            results: ['$2M Fraud Prevented', '100+ Reports/Day', '5 Banks'],
            link: '#',
            github: '#'
        },
        {
            title: 'SaaS Marketing Platform',
            category: 'Custom Software',
            description: 'Multi-tenant marketing automation platform with email campaigns, social media scheduling, analytics, and CRM integration.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
            tech: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'AWS'],
            results: ['10K+ Active Users', '50M Emails/Month', 'Series A Funded'],
            link: '#',
            github: '#'
        }
    ];

    return (
        <section id="portfolio" className="portfolio">
            <div className="container">
                <h2 className="section-title">
                    Our <span className="gradient-text">Portfolio</span>
                </h2>
                <p className="section-subtitle">
                    Real projects, real results. Here's a glimpse of the work we've delivered
                    for clients across industries.
                </p>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="portfolio-card">
                            <div className="portfolio-image">
                                <img src={project.image} alt={project.title} />
                                <div className="portfolio-overlay">
                                    <a href={project.link} className="portfolio-link">
                                        <ExternalLink size={20} />
                                    </a>
                                    <a href={project.github} className="portfolio-link">
                                        <Github size={20} />
                                    </a>
                                </div>
                            </div>
                            <div className="portfolio-content">
                                <span className="portfolio-category">{project.category}</span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="portfolio-tech">
                                    {project.tech.map((tech, i) => (
                                        <span key={i}>{tech}</span>
                                    ))}
                                </div>

                                <div className="portfolio-results">
                                    {project.results.map((result, i) => (
                                        <div key={i} className="result-badge">
                                            ✓ {result}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
