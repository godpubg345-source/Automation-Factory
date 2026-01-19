import React from 'react';

const ClientLogos = () => {
    // Using placeholder company names - replace with real client logos
    const clients = [
        { name: 'TechCorp', logo: 'TC' },
        { name: 'GlobalBank', logo: 'GB' },
        { name: 'MediCare+', logo: 'M+' },
        { name: 'LogiFlow', logo: 'LF' },
        { name: 'RetailMax', logo: 'RM' },
        { name: 'CloudNine', logo: 'C9' },
        { name: 'DataSync', logo: 'DS' },
        { name: 'InnovateLab', logo: 'IL' },
    ];

    return (
        <section className="clients">
            <div className="container">
                <p className="clients-label">Trusted by innovative companies worldwide</p>
                <div className="clients-track">
                    <div className="clients-slide">
                        {[...clients, ...clients].map((client, index) => (
                            <div key={index} className="client-logo">
                                <span className="client-logo-text">{client.logo}</span>
                                <span className="client-name">{client.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ClientLogos;
