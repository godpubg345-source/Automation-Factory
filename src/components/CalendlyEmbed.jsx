import React from 'react';
import { Calendar, Clock, Video } from 'lucide-react';

const CalendlyEmbed = () => {
    const calendlyUrl = 'https://calendly.com/your-username'; // Replace with actual Calendly URL

    return (
        <section className="calendly-section">
            <div className="container">
                <div className="calendly-grid">
                    <div className="calendly-info">
                        <h2 className="section-title" style={{ textAlign: 'left' }}>
                            Book a <span className="gradient-text">Free Consultation</span>
                        </h2>
                        <p>
                            Schedule a 30-minute discovery call with our team. We'll discuss your
                            project requirements, answer your questions, and provide a preliminary
                            roadmap and quote.
                        </p>

                        <div className="calendly-features">
                            <div className="calendly-feature">
                                <div className="calendly-feature-icon">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4>30 Minutes</h4>
                                    <p>Quick but thorough discussion</p>
                                </div>
                            </div>

                            <div className="calendly-feature">
                                <div className="calendly-feature-icon">
                                    <Video size={24} />
                                </div>
                                <div>
                                    <h4>Video Call</h4>
                                    <p>Google Meet or Zoom</p>
                                </div>
                            </div>

                            <div className="calendly-feature">
                                <div className="calendly-feature-icon">
                                    <Calendar size={24} />
                                </div>
                                <div>
                                    <h4>Flexible Timing</h4>
                                    <p>Pick a slot that works for you</p>
                                </div>
                            </div>
                        </div>

                        <a
                            href={calendlyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                            style={{ marginTop: '30px' }}
                        >
                            <Calendar size={18} />
                            Schedule a Call
                        </a>
                    </div>

                    <div className="calendly-embed-wrapper">
                        <div className="calendly-placeholder">
                            <Calendar size={48} />
                            <h3>Choose Your Slot</h3>
                            <p>Click below to open our calendar and pick a convenient time.</p>
                            <a
                                href={calendlyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                            >
                                Open Calendar
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CalendlyEmbed;
