import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

// EmailJS Integration - Replace with your actual credentials
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Get from emailjs.com
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        budget: '',
        service: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        // EmailJS integration
        try {
            // Using fetch to EmailJS API
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    service_id: EMAILJS_SERVICE_ID,
                    template_id: EMAILJS_TEMPLATE_ID,
                    user_id: EMAILJS_PUBLIC_KEY,
                    template_params: {
                        from_name: formData.name,
                        from_email: formData.email,
                        company: formData.company,
                        budget: formData.budget,
                        service: formData.service,
                        message: formData.message,
                        to_name: 'Automation Factory',
                    }
                })
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', company: '', budget: '', service: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                throw new Error('Failed to send');
            }
        } catch (error) {
            console.error('Email error:', error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h2>
                            Start Your <span className="gradient-text">Project</span>
                        </h2>
                        <p>
                            Got an idea? Let's turn it into reality. Book a free 30-minute consultation
                            to discuss your requirements and get a no-obligation quote.
                        </p>

                        <div className="contact-item">
                            <div className="contact-item-icon">
                                <Mail size={22} />
                            </div>
                            <div>
                                <h4>Email Us</h4>
                                <p>hello@automationfactory.uk</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-item-icon">
                                <Phone size={22} />
                            </div>
                            <div>
                                <h4>WhatsApp / Call</h4>
                                <p>+44 7XXX XXXXXX</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-item-icon">
                                <MapPin size={22} />
                            </div>
                            <div>
                                <h4>Registered Office</h4>
                                <p>London, United Kingdom</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-item-icon">
                                <Clock size={22} />
                            </div>
                            <div>
                                <h4>Response Time</h4>
                                <p>Within 24 hours (usually faster!)</p>
                            </div>
                        </div>

                        <div style={{
                            marginTop: '30px',
                            padding: '20px',
                            background: 'rgba(6, 182, 212, 0.1)',
                            borderRadius: '12px',
                            border: '1px solid rgba(6, 182, 212, 0.2)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                <MessageSquare size={18} style={{ color: '#06b6d4' }} />
                                <strong style={{ color: '#06b6d4' }}>Free Consultation</strong>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: '#a1a1aa', margin: 0 }}>
                                Not sure what you need? No problem! We offer a free discovery call
                                to understand your project and recommend the best approach.
                            </p>
                        </div>
                    </div>

                    <form className="glass-card contact-form" onSubmit={handleSubmit}>
                        <h3 style={{ marginBottom: '24px', fontSize: '1.3rem' }}>Send Us a Message</h3>

                        {status === 'success' && (
                            <div className="form-status success">
                                <CheckCircle size={20} />
                                <span>Message sent successfully! We'll get back to you soon.</span>
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="form-status error">
                                <AlertCircle size={20} />
                                <span>Failed to send. Please try again or email us directly.</span>
                            </div>
                        )}

                        <div className="form-row">
                            <div className="form-group">
                                <label>Your Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Your Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@company.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Company Name</label>
                                <input
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Your Company Ltd"
                                />
                            </div>
                            <div className="form-group">
                                <label>Budget Range</label>
                                <select name="budget" value={formData.budget} onChange={handleChange}>
                                    <option value="">Select budget range</option>
                                    <option value="1k-5k">£1,000 - £5,000</option>
                                    <option value="5k-15k">£5,000 - £15,000</option>
                                    <option value="15k-50k">£15,000 - £50,000</option>
                                    <option value="50k+">£50,000+</option>
                                    <option value="unsure">Not sure yet</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>What do you need? *</label>
                            <select name="service" value={formData.service} onChange={handleChange} required>
                                <option value="">Select service type</option>
                                <option value="web">Website / Web Application</option>
                                <option value="mobile">Mobile App (iOS / Android)</option>
                                <option value="ai">AI / Machine Learning Solution</option>
                                <option value="automation">Business Automation / RPA</option>
                                <option value="cloud">Cloud Infrastructure / DevOps</option>
                                <option value="design">UI/UX Design</option>
                                <option value="software">Custom Enterprise Software</option>
                                <option value="consulting">Consulting / Technical Advisory</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Project Details *</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center' }}
                            disabled={status === 'loading'}
                        >
                            {status === 'loading' ? 'Sending...' : 'Submit Inquiry'}
                            <Send size={18} />
                        </button>

                        <p style={{ fontSize: '0.8rem', color: '#6b7280', textAlign: 'center', marginTop: '16px' }}>
                            🔒 Your information is secure and will never be shared.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
