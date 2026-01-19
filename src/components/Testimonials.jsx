import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'CEO, TechStartup Inc.',
            company: 'TechStartup Inc.',
            image: 'SJ',
            rating: 5,
            text: 'Automation Factory transformed our entire digital presence. Their team delivered a stunning web application that exceeded our expectations. The AI features they built helped us reduce customer support costs by 60%. Highly recommend!',
            project: 'AI-Powered Customer Portal'
        },
        {
            name: 'Michael Chen',
            role: 'CTO, FinanceHub',
            company: 'FinanceHub',
            image: 'MC',
            rating: 5,
            text: 'Working with Hassan, Fahad, and Asfand was an absolute pleasure. They understood our complex fintech requirements and delivered a secure, scalable platform ahead of schedule. Their expertise in cloud architecture saved us months of development time.',
            project: 'Financial Analytics Platform'
        },
        {
            name: 'Emily Roberts',
            role: 'Founder, HealthTech Solutions',
            company: 'HealthTech Solutions',
            image: 'ER',
            rating: 5,
            text: 'The ML model they built for our medical diagnosis system achieved 95% accuracy - far beyond what we thought possible. Their attention to HIPAA compliance and security gave us complete confidence. True professionals!',
            project: 'Medical AI Assistant'
        },
        {
            name: 'David Williams',
            role: 'Operations Director, LogiCorp',
            company: 'LogiCorp',
            image: 'DW',
            rating: 5,
            text: 'Our fleet management app handles 500+ drivers and millions of deliveries. Automation Factory built it from scratch with offline support, real-time tracking, and route optimization. It cut our operational costs by 30%.',
            project: 'Fleet Management Mobile App'
        },
        {
            name: 'Amanda Foster',
            role: 'Marketing VP, RetailGiant',
            company: 'RetailGiant',
            image: 'AF',
            rating: 5,
            text: 'The e-commerce platform they developed increased our online sales by 150% in the first quarter. The AI product recommendations are incredibly accurate. Best investment we have made in years!',
            project: 'E-Commerce Platform'
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="testimonials">
            <div className="container">
                <h2 className="section-title">
                    Client <span className="gradient-text">Reviews</span>
                </h2>
                <p className="section-subtitle">
                    Don't just take our word for it. Here's what our clients say about working with us.
                </p>

                <div className="testimonials-container">
                    <button className="testimonial-nav prev" onClick={prevSlide}>
                        <ChevronLeft size={24} />
                    </button>

                    <div className="testimonial-card">
                        <Quote className="quote-icon" size={48} />

                        <div className="testimonial-rating">
                            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                <Star key={i} size={20} fill="#facc15" color="#facc15" />
                            ))}
                        </div>

                        <p className="testimonial-text">
                            "{testimonials[currentIndex].text}"
                        </p>

                        <div className="testimonial-project">
                            Project: <span>{testimonials[currentIndex].project}</span>
                        </div>

                        <div className="testimonial-author">
                            <div className="author-avatar">
                                {testimonials[currentIndex].image}
                            </div>
                            <div className="author-info">
                                <h4>{testimonials[currentIndex].name}</h4>
                                <p>{testimonials[currentIndex].role}</p>
                            </div>
                        </div>
                    </div>

                    <button className="testimonial-nav next" onClick={nextSlide}>
                        <ChevronRight size={24} />
                    </button>
                </div>

                <div className="testimonial-dots">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
