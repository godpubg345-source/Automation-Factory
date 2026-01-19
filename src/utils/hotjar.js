import { useEffect } from 'react';

// Hotjar Heatmaps & Recordings Integration
// Replace with your actual Hotjar Site ID
const HOTJAR_SITE_ID = 'YOUR_SITE_ID'; // Get from hotjar.com
const HOTJAR_VERSION = 6;

export const initHotjar = () => {
    // Check if already initialized
    if (window.hj) return;

    (function (h, o, t, j, a, r) {
        h.hj = h.hj || function () { (h.hj.q = h.hj.q || []).push(arguments) };
        h._hjSettings = { hjid: HOTJAR_SITE_ID, hjsv: HOTJAR_VERSION };
        a = o.getElementsByTagName('head')[0];
        r = o.createElement('script'); r.async = 1;
        r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
        a.appendChild(r);
    })(window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
};

// Trigger Hotjar events
export const triggerEvent = (eventName) => {
    if (window.hj) {
        window.hj('event', eventName);
    }
};

// Identify user (for authenticated users)
export const identifyUser = (userId, attributes = {}) => {
    if (window.hj) {
        window.hj('identify', userId, attributes);
    }
};

// Tag recording
export const tagRecording = (...tags) => {
    if (window.hj) {
        window.hj('tagRecording', tags);
    }
};

// React hook for Hotjar
export const useHotjar = () => {
    useEffect(() => {
        initHotjar();
    }, []);
};

export default {
    initHotjar,
    triggerEvent,
    identifyUser,
    tagRecording,
    useHotjar,
};
