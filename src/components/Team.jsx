import React from 'react';
import { Linkedin, Github, Mail, Twitter } from 'lucide-react';
import TiltCard from './TiltCard';

const Team = () => {
    const team = [
        {
            name: "Hassan Ejaz Khan",
            role: "Co-Founder & CTO",
            initials: "HE",
            image: "/hassan.png",
            bio: "Expert in AI and Full Stack Development. Leads the technical strategy and architecture for all enterprise projects.",
            skills: ["AI/ML", "Python", "Cloud Architecture"],
            links: {
                linkedin: "#",
                github: "#",
                twitter: "#"
            }
        },
        {
            name: "Fahad Amin Satti",
            role: "Co-Founder & CEO",
            initials: "FA",
            image: "/fahad.png",
            bio: "Visionary leader with a focus on business automation and growth. Ensures every solution drives real business value.",
            skills: ["Business Strategy", "Automation", "Leadership"],
            links: {
                linkedin: "#",
                github: "#",
                mail: "mailto:contact@automationfactory.com"
            }
        },
        {
            name: "Asfand Yar",
            role: "Lead Developer",
            initials: "AY",
            bio: "Master of backend systems and API integrations. Builds the robust engines that power our applications.",
            skills: ["Node.js", "Database Design", "Security"],
            links: {
                linkedin: "#",
                github: "#"
            }
        }
    ];

    return (
        <section id="team" className="team">
            <div className="container">
                <div className="section-title-wrapper">
                    <h2 className="section-title">Meet The <span className="gradient-text">Minds</span></h2>
                    <p className="section-subtitle">A team of passionate engineers and creators dedicated to your success.</p>
                </div>

                <div className="team-grid">
                    {team.map((member, index) => (
                        <TiltCard key={index} className="team-card glass-card">
                            <div className="team-avatar">
                                {member.image ? (
                                    <img src={member.image} alt={member.name} className="team-avatar-img" />
                                ) : (
                                    member.initials
                                )}
                            </div>
                            <h3>{member.name}</h3>
                            <p className="role">{member.role}</p>
                            <p className="bio" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                                {member.bio}
                            </p>
                            <div className="tech-tags" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                                {member.skills.map(skill => (
                                    <span key={skill} style={{
                                        fontSize: '0.75rem',
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        background: 'rgba(255,255,255,0.05)',
                                        color: 'var(--accent-cyan)'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="team-socials">
                                {member.links.linkedin && (
                                    <a href={member.links.linkedin}><Linkedin size={18} /></a>
                                )}
                                {member.links.github && (
                                    <a href={member.links.github}><Github size={18} /></a>
                                )}
                                {member.links.twitter && (
                                    <a href={member.links.twitter}><Twitter size={18} /></a>
                                )}
                                {member.links.mail && (
                                    <a href={member.links.mail}><Mail size={18} /></a>
                                )}
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
