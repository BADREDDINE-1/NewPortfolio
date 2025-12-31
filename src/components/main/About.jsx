import { useEffect, useRef, useState } from "react";
import "./About.css";

function About() {
    const aboutRef = useRef(null);
    const [visible, setVisible] = useState(false);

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

        if (aboutRef.current) {
            observer.observe(aboutRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="about" className="about-section" ref={aboutRef}>
            <div className="about-container">
                {/* Section Header */}
                <div className={`section-header ${visible ? 'visible' : ''}`}>
                    <h2 className="section-title">About Me</h2>
                    <div className="section-line"></div>
                </div>

                {/* Main Content */}
                <div className={`about-content ${visible ? 'visible' : ''}`}>
                    {/* Profile Image Card */}
                    <div className="profile-card">
                        <div className="image-frame">
                            <div className="image-placeholder">
                                <div className="initials">BD</div>
                                {/* Replace with your image */}
                                {/* <img src="/your-image.jpg" alt="Your Name" className="profile-image" /> */}
                            </div>
                            <div className="image-glow"></div>
                        </div>
                        
                        {/* Quick Info */}
                        <div className="quick-info">
                            <div className="info-item">
                                <span className="info-label">Name:</span>
                                <span className="info-value">Badreddine</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Location:</span>
                                <span className="info-value">Morocco</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Role:</span>
                                <span className="info-value highlight">Full Stack Developer</span>
                            </div>
                        </div>
                    </div>

                    {/* About Text Card */}
                    <div className="about-text-card">
                        {/* Glass Overlay */}
                        <div className="glass-overlay"></div>
                        
                        {/* Content */}
                        <div className="about-text-content">
                            <h3 className="about-title">
                                Crafting Digital Experiences with 
                                <span className="highlight"> Precision</span> & 
                                <span className="highlight"> Passion</span>
                            </h3>
                            
                            <div className="about-description">
                                <p>
                                    I'm a passionate Full Stack Developer with expertise in creating 
                                    modern, responsive web applications. With a strong foundation in 
                                    both frontend and backend technologies, I enjoy building solutions 
                                    that are not only functional but also provide exceptional user experiences.
                                </p>
                                
                                <p>
                                    My journey in tech began with a curiosity for how things work, 
                                    which evolved into a deep passion for problem-solving and creating 
                                    innovative solutions. I believe in writing clean, maintainable code 
                                    and staying updated with the latest industry trends.
                                </p>
                            </div>

                            {/* Tech Stack */}
                            <div className="tech-section">
                                <h4 className="tech-title">Tech Stack</h4>
                                <div className="tech-tags">
                                    <span className="tech-tag">Html5</span>
                                    <span className="tech-tag">JavaScript</span>
                                    <span className="tech-tag">Css</span>
                                    <span className="tech-tag">Bootstarp</span>
                                    <span className="tech-tag">Tailwind CSS</span>
                                    <span className="tech-tag">PHP</span>
                                    <span className="tech-tag">React</span>
                                    <span className="tech-tag">MySQL</span>
                                    <span className="tech-tag">Laravel</span>
                                    <span className="tech-tag">Python</span>
                                    <span className="tech-tag">...</span>
                                </div>
                            </div>

                            {/* Experience & Education */}
                            <div className="details-grid">
                                <div className="detail-column">
                                    <h4 className="detail-title">
                                        <span className="icon">💼</span> Experience
                                    </h4>
                                    <ul className="detail-list">
                                        <li>1+ Years Full Stack Development</li>
                                        <li>API Design & Development</li>
                                        <li>Database Design & Optimization</li>
                                    </ul>
                                </div>
                                
                                <div className="detail-column">
                                    <h4 className="detail-title">
                                        <span className="icon">🎓</span> Education
                                    </h4>
                                    <ul className="detail-list">
                                        <li>DTS Full Stack Development</li>
                                        <li>Continuous Learning</li>
                                        <li>Online Courses & Workshops</li>
                                        <li>Open Source Contributions</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Call to Action */}
                            <div className="about-actions">
                                <a 
                                    href="#contact" 
                                    className="btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    <span>Get In Touch</span>
                                    <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" 
                                              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </a>
                                <a 
                                    href="#projects" 
                                    className="btn-secondary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    <span>View Projects</span>
                                    <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className="bg-blur-element blur-1"></div>
                <div className="bg-blur-element blur-2"></div>
                <div className="bg-blur-element blur-3"></div>
            </div>
        </section>
    );
}

export default About;