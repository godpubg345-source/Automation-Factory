import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
    title = 'Automation Factory | UK Software Development Agency',
    description = 'UK-registered software development agency specializing in custom web & mobile apps, AI solutions, and business automation. Get a free consultation today.',
    keywords = 'software development, web development, mobile app development, AI solutions, business automation, UK software agency, React development, Node.js, Python, Flutter',
    image = '/og-image.png',
    url = 'https://automationfactory.uk',
    type = 'website'
}) => {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Automation Factory",
        "description": description,
        "url": url,
        "logo": `${url}/logo.png`,
        "foundingDate": "2024",
        "founders": [
            {
                "@type": "Person",
                "name": "Hassan Ejaz Khan"
            },
            {
                "@type": "Person",
                "name": "Fahad Amin Satti"
            },
            {
                "@type": "Person",
                "name": "Asfand Yar"
            }
        ],
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "London",
            "addressCountry": "GB"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "email": "hello@automationfactory.uk"
        },
        "sameAs": [
            "https://linkedin.com/company/automationfactory",
            "https://github.com/automationfactory",
            "https://twitter.com/automationfactory"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Software Development Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Web Development",
                        "description": "Custom websites, web applications, and e-commerce solutions"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Mobile App Development",
                        "description": "iOS and Android mobile applications"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "AI & Machine Learning",
                        "description": "Custom AI solutions, chatbots, and predictive analytics"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Business Automation",
                        "description": "RPA and workflow automation solutions"
                    }
                }
            ]
        }
    };

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content="Automation Factory" />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href={url} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content="Automation Factory" />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url} />
            <meta property="twitter:title" content={title} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image} />

            {/* Schema.org Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>

            {/* Favicon */}
            <link rel="icon" type="image/png" href="/favicon.png" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

            {/* Theme Color */}
            <meta name="theme-color" content="#030014" />
        </Helmet>
    );
};

export default SEO;
