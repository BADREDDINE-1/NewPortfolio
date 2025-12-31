import { useEffect, useRef, useState } from "react";
import "./Projects.css";

function Projects() {
    const projectsRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState("all");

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

        if (projectsRef.current) {
            observer.observe(projectsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Projects data
    const projectsData = [
        {
            id: 1,
            title: "Portfolio Website",
            description: "A modern portfolio website with glass morphism effects, animations, and responsive design.",
            category: "web",
            tech: ["React", "Three.js", "CSS3", "Vanta.js"],
            github: "https://github.com",
            live: "https://live-demo.com",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600",
            featured: true
        },
        {
            id: 2,
            title: "E-Commerce Platform",
            description: "Full-featured e-commerce platform with payment integration, admin dashboard, and real-time updates.",
            category: "fullstack",
            tech: ["Html", "Css", "Bootstrap", "JavaScript", "PHP", "MySQL" ],
            github: "https://github.com",
            live: "https://live-demo.com",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600",
            featured: true
        },
        {
            id: 3,
            title: "POS",
            description: "Collaborative POS management application with drag-drop functionality and team features.",
            category: "web",
            tech: ["Html", "Css", "Bootstrap", "JavaScript", "PHP", "MySQL" ],
            github: "https://github.com",
            live: "https://live-demo.com",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w-600",
            featured: false
        },
        {
            id: 4,
            title: "Hotel Management",
            description: "Hotel website with booking system, room management, and customer reviews.",
            category: "web",
            tech: ["Html", "Css", "Bootstrap", "JavaScript", "PHP", "MySQL" ],
            github: "https://github.com",
            live: "https://live-demo.com",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w-600",
            featured: true
        },
    ];

    // Filter projects
    const filteredProjects = activeFilter === "all" 
        ? projectsData 
        : projectsData.filter(project => project.category === activeFilter);

    // Filter options
    const filters = [
        { id: "all", label: "All Projects" },
        { id: "web", label: "Web Apps" },
        { id: "fullstack", label: "Full Stack" },
    ];

    return (
        <section id="projects" className="projects-section" ref={projectsRef}>
            <div className="projects-container">
                {/* Section Header */}
                <div className={`section-header ${visible ? 'visible' : ''}`}>
                    <h2 className="section-title">Featured Projects</h2>
                    <div className="section-line"></div>
                    <p className="section-subtitle">
                        A showcase of my recent work, from concept to deployment
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className={`projects-filter ${visible ? 'visible' : ''}`}>
                    {filters.map(filter => (
                        <button
                            key={filter.id}
                            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter.id)}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className={`projects-grid ${visible ? 'visible' : ''}`}>
                    {filteredProjects.map((project, index) => (
                        <div 
                            key={project.id} 
                            className={`project-card ${project.featured ? 'featured' : ''}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Project Image */}
                            <div className="project-image-container">
                                <div 
                                    className="project-image"
                                    style={{ backgroundImage: `url(${project.image})` }}
                                >
                                    <div className="image-overlay"></div>
                                    {project.featured && (
                                        <div className="featured-badge">
                                            <span>⭐ Featured</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className="project-content">
                                <div className="project-header">
                                    <h3 className="project-title">{project.title}</h3>
                                    <span className={`project-category ${project.category}`}>
                                        {project.category}
                                    </span>
                                </div>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="project-tech">
                                    {project.tech.map(tech => (
                                        <span key={tech} className="tech-tag">{tech}</span>
                                    ))}
                                </div>

                                {/* Project Links */}
                                <div className="project-links">
                                    <a 
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link github"
                                    >
                                        <svg className="link-icon" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                        </svg>
                                        <span>Code</span>
                                    </a>
                                    <a 
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link live"
                                    >
                                        <svg className="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M15 3h6v6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M10 14L21 3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>Live Demo</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* GitHub Stats */}
                <div className={`github-stats ${visible ? 'visible' : ''}`}>
                    <div className="stats-card">
                        <h3 className="stats-title">GitHub Activity</h3>
                        <div className="stats-grid">
                            <div className="stat-box">
                                <div className="stat-icon">📊</div>
                                <div className="stat-info">
                                    <div className="stat-value">100+</div>
                                    <div className="stat-label">Commits</div>
                                </div>
                            </div>
                            <div className="stat-box">
                                <div className="stat-icon">📁</div>
                                <div className="stat-info">
                                    <div className="stat-value">15+</div>
                                    <div className="stat-label">Repositories</div>
                                </div>
                            </div>
                            <div className="stat-box">
                                <div className="stat-icon">👥</div>
                                <div className="stat-info">
                                    <div className="stat-value">10+</div>
                                    <div className="stat-label">Contributions</div>
                                </div>
                            </div>
                        </div>
                        <a 
                            href="https://github.com/BADREDDINE-1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-btn"
                        >
                            View GitHub Profile
                            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Background Elements */}
                <div className="bg-blur-element blur-1"></div>
                <div className="bg-blur-element blur-2"></div>
            </div>
        </section>
    );
}

export default Projects;