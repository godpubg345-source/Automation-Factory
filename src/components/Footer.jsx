import React from 'react';
import { Zap } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <a href="#" className="logo">
                        <div className="logo-icon">
                            <Zap size={24} />
                        </div>
                        <span>Automation Factory</span>
                    </a>

                    <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookies</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Automation Factory Ltd. All rights reserved. | UK Registered Company</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
