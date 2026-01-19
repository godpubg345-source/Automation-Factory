import React, { useState } from 'react';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: 'What technologies do you specialize in?',
            answer: 'We specialize in modern web technologies including React, Next.js, Node.js, Python, and cloud platforms like AWS and Azure. For mobile development, we work with Flutter and React Native. Our AI/ML projects typically use TensorFlow, PyTorch, and OpenAI APIs. We choose the best technology stack based on your specific project requirements.'
        },
        {
            question: 'How much does a typical project cost?',
            answer: 'Project costs vary based on complexity, features, and timeline. A simple website starts at £2,000-5,000. Web applications range from £10,000-30,000. Complex enterprise solutions or AI projects can be £30,000-100,000+. We provide detailed quotes after understanding your requirements in a free consultation call.'
        },
        {
            question: 'How long does it take to complete a project?',
            answer: 'Timelines depend on project scope. A landing page takes 1-2 weeks. A full web application takes 2-4 months. Enterprise solutions can take 4-6 months or more. We follow agile methodology with bi-weekly sprints, so you see progress throughout the development process.'
        },
        {
            question: 'Do you offer ongoing support and maintenance?',
            answer: 'Yes! We offer flexible maintenance packages including 24/7 monitoring, bug fixes, security updates, and feature enhancements. Most clients opt for our monthly retainer plans which include a set number of development hours and priority support.'
        },
        {
            question: 'Can you work with our existing team?',
            answer: 'Absolutely. We frequently collaborate with in-house teams, either as consultants, team augmentation, or to handle specific modules. We integrate seamlessly with your existing workflows, tools (Jira, Slack, GitHub), and development processes.'
        },
        {
            question: 'What is your payment structure?',
            answer: 'We typically work with a 30% upfront deposit, 40% at mid-project milestone, and 30% upon completion. For larger projects, we can arrange monthly payments tied to sprint deliverables. We accept bank transfers and all major payment methods.'
        },
        {
            question: 'Do you sign NDAs and protect intellectual property?',
            answer: 'Yes, we take confidentiality seriously. We sign NDAs before any detailed discussions and all intellectual property rights are transferred to you upon project completion. Your code, designs, and data remain 100% yours.'
        },
        {
            question: 'Where is your team located?',
            answer: 'Automation Factory is a UK-registered company with team members working remotely. This allows us to offer competitive rates while maintaining UK business standards, legal protections, and convenient meeting times for European and Middle Eastern clients.'
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="faq">
            <div className="container">
                <h2 className="section-title">
                    Frequently Asked <span className="gradient-text">Questions</span>
                </h2>
                <p className="section-subtitle">
                    Got questions? We've got answers. If you don't find what you're looking for,
                    feel free to reach out directly.
                </p>

                <div className="faq-container">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openIndex === index ? 'open' : ''}`}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span>{faq.question}</span>
                                <div className="faq-icon">
                                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
