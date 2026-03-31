import { useEffect, useRef, useState } from "react";
import "./Contact.css";

function Contact() {
    const contactRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (contactRef.current) {
            observer.observe(contactRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus({
                success: true,
                message: "Message sent successfully! I'll get back to you soon."
            });
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });
        }, 1500);
    };

    // Contact information
    const contactInfo = [
        {
            icon: "📧",
            title: "Email",
            value: "badr.eddine.qanouf00@gmail.com",
            link: "mailto:badr.eddine.qanouf00@gmail.com",
            description: "Send me an email anytime"
        },
        {
            icon: "📱",
            title: "Phone",
            value: "+212 6 38 68 63 94",
            link: "tel:+212638686394",
            description: "Available 9 AM - 10 PM"
        },
        {
            icon: "📍",
            title: "Location",
            value: "Casablanca, Morocco",
            link: "https://maps.google.com/?q=Casablanca+Morocco",
            description: "Open to remote work worldwide"
        },
        {
            icon: "💼",
            title: "LinkedIn",
            value: "linkedin.com/in/badreddine",
            link: "https://www.linkedin.com/in/badreddine-qanouf-34a498370/",
            description: "Connect professionally"
        }
    ];

    // Social media links
    const socialLinks = [
        {
            name: "GitHub",
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
            ),
            link: "https://github.com/badreddine-1",
            color: "#333"
        },
        {
            name: "LinkedIn",
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            link: "https://www.linkedin.com/in/badreddine-qanouf-746384333/",
            color: "#0077B5"
        },
        {
            name: "Instagram",
            icon: (
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            ),
            link: "https://instagram.com/badreddine",
            color: "#E4405F"
        }
    ];

    return (
        <section id="contact" className="contact-section" ref={contactRef}>
            <div className="contact-container">
                {/* Section Header */}
                <div className={`section-header ${visible ? 'visible' : ''}`}>
                    <h2 className="section-title">Get In Touch</h2>
                    <div className="section-line"></div>
                    <p className="section-subtitle">
                        Have a project in mind? Let's work together to bring your ideas to life.
                    </p>
                </div>

                {/* Contact Content - REMOVED conditional class to always show */}
                <div className="contact-content">
                    {/* Contact Information */}
                    <div className="contact-info">
                        <div className="info-card">
                            <h3 className="info-title">Contact Information</h3>
                            <p className="info-description">
                                Feel free to reach out for collaborations, opportunities,
                                or just to say hello. I'm always open to discussing new projects.
                            </p>

                            {/* Contact Details */}
                            <div className="contact-details">
                                {contactInfo.map((item, index) => (
                                    <a
                                        key={index}
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-item"
                                    >
                                        <div className="contact-icon">{item.icon}</div>
                                        <div className="contact-text">
                                            <h4 className="contact-item-title">{item.title}</h4>
                                            <p className="contact-item-value">{item.value}</p>
                                            <p className="contact-item-description">{item.description}</p>
                                        </div>
                                        <div className="contact-arrow">→</div>
                                    </a>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div className="social-links">
                                <h4 className="social-title">Connect With Me</h4>
                                <span className="social-icons">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="tech-tag"
                                            style={{ '--social-color': social.color }}
                                        >
                                            {social.icon}
                                            <span className="social-tooltip">{social.name}</span>
                                        </a>
                                    ))}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-container">
                        <div className="form-card">
                            <h3 className="form-title">Send Message</h3>
                            <p className="form-description">
                                Fill out the form below and I'll get back to you as soon as possible.
                            </p>

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">
                                        <span className="label-text">Your Name</span>
                                        <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">
                                        <span className="label-text">Email Address</span>
                                        <span className="required">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject" className="form-label">
                                        <span className="label-text">Subject</span>
                                        <span className="optional">(Optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="What's this about?"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">
                                        <span className="label-text">Message</span>
                                        <span className="required">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="form-textarea"
                                        placeholder="Tell me about your project..."
                                        rows="5"
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path d="M22 2L11 13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M22 2L15 22L11 13L2 9L22 2Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </>
                                    )}
                                </button>

                                {submitStatus && (
                                    <div className={`status-message ${submitStatus.success ? 'success' : 'error'}`}>
                                        <div className="status-icon">
                                            {submitStatus.success ? '✓' : '✗'}
                                        </div>
                                        <div className="status-text">
                                            {submitStatus.message}
                                        </div>
                                    </div>
                                )}
                            </form>

                            <div className="form-footer">
                                <p className="form-note">
                                    <span className="required">*</span> Required fields
                                </p>
                                <p className="response-time">
                                    ⏱️ Typically respond within 24 hours
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background Elements */}
                <div className="bg-blur-element blur-1"></div>
                <div className="bg-blur-element blur-2"></div>
                <div className="bg-blur-element blur-3"></div>
            </div>
        </section>
    );
}

export default Contact;
