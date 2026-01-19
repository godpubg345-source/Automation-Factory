import { useEffect } from 'react';

// Tawk.to Live Chat Integration
// Replace with your actual Tawk.to Property ID and Widget ID
const TAWKTO_PROPERTY_ID = 'YOUR_PROPERTY_ID'; // Get from tawk.to dashboard
const TAWKTO_WIDGET_ID = 'YOUR_WIDGET_ID';

export const initTawkTo = () => {
    // Check if already initialized
    if (window.Tawk_API) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://embed.tawk.to/${TAWKTO_PROPERTY_ID}/${TAWKTO_WIDGET_ID}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.head.appendChild(script);

    // Tawk.to API configuration
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    // Customize widget appearance (optional)
    window.Tawk_API.customStyle = {
        visibility: {
            desktop: {
                position: 'br', // bottom-right
                xOffset: 20,
                yOffset: 100, // Above WhatsApp button
            },
            mobile: {
                position: 'br',
                xOffset: 10,
                yOffset: 160,
            },
        },
    };
};

// Show/hide widget
export const showWidget = () => {
    if (window.Tawk_API && window.Tawk_API.showWidget) {
        window.Tawk_API.showWidget();
    }
};

export const hideWidget = () => {
    if (window.Tawk_API && window.Tawk_API.hideWidget) {
        window.Tawk_API.hideWidget();
    }
};

// Open chat window
export const openChat = () => {
    if (window.Tawk_API && window.Tawk_API.maximize) {
        window.Tawk_API.maximize();
    }
};

// Set visitor info
export const setVisitor = (name, email) => {
    if (window.Tawk_API && window.Tawk_API.setAttributes) {
        window.Tawk_API.setAttributes({
            name: name,
            email: email,
        });
    }
};

// React hook for Tawk.to
export const useTawkTo = () => {
    useEffect(() => {
        initTawkTo();
    }, []);
};

export default {
    initTawkTo,
    showWidget,
    hideWidget,
    openChat,
    setVisitor,
    useTawkTo,
};
