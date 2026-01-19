import { useEffect } from 'react';

// Google Analytics Integration
// Replace 'G-XXXXXXXXXX' with your actual GA4 Measurement ID
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

export const initGA = () => {
    // Add gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
        page_title: document.title,
        page_path: window.location.pathname,
    });
};

// Track page views
export const trackPageView = (path) => {
    if (window.gtag) {
        window.gtag('config', GA_MEASUREMENT_ID, {
            page_path: path,
        });
    }
};

// Track custom events
export const trackEvent = (action, category, label, value) => {
    if (window.gtag) {
        window.gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value,
        });
    }
};

// Track button clicks
export const trackButtonClick = (buttonName) => {
    trackEvent('click', 'button', buttonName);
};

// Track form submissions
export const trackFormSubmit = (formName) => {
    trackEvent('submit', 'form', formName);
};

// Track outbound links
export const trackOutboundLink = (url) => {
    trackEvent('click', 'outbound', url);
};

// React hook for analytics
export const useAnalytics = () => {
    useEffect(() => {
        initGA();
    }, []);
};

export default {
    initGA,
    trackPageView,
    trackEvent,
    trackButtonClick,
    trackFormSubmit,
    trackOutboundLink,
    useAnalytics,
};
