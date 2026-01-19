import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');

        // Simulate API call - replace with actual EmailJS or Mailchimp integration
        setTimeout(() => {
            setStatus('success');
            setEmail('');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1000);
    };

    return (
        <div className="newsletter">
            <div className="newsletter-content">
                <h3>📬 Stay Updated</h3>
                <p>Get the latest insights on software development, AI trends, and automation tips delivered to your inbox.</p>

                {status === 'success' ? (
                    <div className="newsletter-success">
                        <CheckCircle size={24} />
                        <span>Thank you for subscribing!</span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="newsletter-form">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                            <Send size={16} />
                        </button>
                    </form>
                )}

                <p className="newsletter-privacy">
                    🔒 No spam, ever. Unsubscribe anytime.
                </p>
            </div>
        </div>
    );
};

export default Newsletter;
