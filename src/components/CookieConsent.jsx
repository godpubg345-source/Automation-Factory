import React, { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            setTimeout(() => setIsVisible(true), 2000);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('cookieConsent', 'accepted');
        setIsVisible(false);
    };

    const declineCookies = () => {
        localStorage.setItem('cookieConsent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="cookie-consent">
            <div className="cookie-content">
                <div className="cookie-icon">
                    <Cookie size={24} />
                </div>
                <div className="cookie-text">
                    <h4>🍪 We use cookies</h4>
                    <p>
                        We use cookies to enhance your browsing experience and analyze our traffic.
                        By clicking "Accept", you consent to our use of cookies.
                    </p>
                </div>
                <div className="cookie-buttons">
                    <button className="cookie-btn decline" onClick={declineCookies}>
                        Decline
                    </button>
                    <button className="cookie-btn accept" onClick={acceptCookies}>
                        Accept Cookies
                    </button>
                </div>
                <button className="cookie-close" onClick={declineCookies}>
                    <X size={18} />
                </button>
            </div>
        </div>
    );
};

export default CookieConsent;
