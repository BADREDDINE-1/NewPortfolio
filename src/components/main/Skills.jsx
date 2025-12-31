import { useEffect, useRef, useState } from "react";
import "./Skills.css";

function Skills() {
    const skillsRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [activeCategory, setActiveCategory] = useState("all");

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

        if (skillsRef.current) {
            observer.observe(skillsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Skills data
    const skillsData = {
        frontend: [
            { name: "React", level: 85, icon: "⚛️" },
            { name: "JavaScript", level: 95, icon: "🟨" },
            { name: "HTML5", level: 100, icon: "🌐" },
            { name: "CSS3", level: 95, icon: "🎨" },
            { name: "Tailwind CSS", level: 90, icon: "🌀" },
            { name: "Redux", level: 85, icon: "📦" },
            { name: "Bootstrap", level: 95, icon: "🎨" }
        ],
        backend: [
            { name: "Python", level: 85, icon: "🐍" },
            { name: "MySQL", level: 90, icon: "📋" },
            { name: "PHP", level: 90, icon: "💻" },
            { name: "Laravel", level: 85, icon: "🌐" },
            { name: "MongoDB", level: 87, icon: "🍃" },
            { name: "REST API", level: 92, icon: "🔗" }
        ],
        devops: [
            { name: "Git", level: 93, icon: "📊" },
            { name: "Docker", level: 75, icon: "🐳" },
            { name: "CI/CD", level: 80, icon: "⚡" },
            { name: "Linux", level: 85, icon: "🐧" },
            { name: "Jenkins", level: 65, icon: "🤖" }
        ],
        tools: [
            { name: "VS Code", level: 95, icon: "💻" },
            { name: "Figma", level: 88, icon: "🎨" },
            { name: "GitHub", level: 92, icon: "🐙" },
            { name: "GitLab", level: 80, icon: "🔗" },
            { name: "Jira", level: 85, icon: "📋" },
            { name: "Photoshop", level: 75, icon: "🖼️" }
        ]
    };

    const allSkills = Object.values(skillsData).flat();

    const displaySkills = activeCategory === "all" 
        ? allSkills 
        : skillsData[activeCategory];

    return (
        <section id="skills" className="skills-section" ref={skillsRef}>
            <div className="skills-container">
                {/* Section Header */}
                <div className={`section-header ${visible ? 'visible' : ''}`}>
                    <h2 className="section-title">Skills & Expertise</h2>
                    <div className="section-line"></div>
                    <p className="section-subtitle">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </div>

                {/* Category Filter */}
                <div className={`skills-filter ${visible ? 'visible' : ''}`}>
                    <button 
                        className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('all')}
                    >
                        All Skills
                    </button>
                    <button 
                        className={`filter-btn ${activeCategory === 'frontend' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('frontend')}
                    >
                        Frontend
                    </button>
                    <button 
                        className={`filter-btn ${activeCategory === 'backend' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('backend')}
                    >
                        Backend
                    </button>
                    <button 
                        className={`filter-btn ${activeCategory === 'devops' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('devops')}
                    >
                        DevOps
                    </button>
                    <button 
                        className={`filter-btn ${activeCategory === 'tools' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('tools')}
                    >
                        Tools
                    </button>
                </div>

                {/* Skills Grid */}
                <div className={`skills-grid ${visible ? 'visible' : ''}`}>
                    {displaySkills.map((skill, index) => (
                        <div 
                            key={`${skill.name}-${index}`} 
                            className="skill-card"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="skill-header">
                                <div className="skill-icon">{skill.icon}</div>
                                <div className="skill-info">
                                    <h3 className="skill-name">{skill.name}</h3>
                                    <span className="skill-level">{skill.level}%</span>
                                </div>
                            </div>
                            
                            <div className="progress-container">
                                <div 
                                    className="progress-bar"
                                    style={{ 
                                        width: `${skill.level}%`,
                                        background: `linear-gradient(90deg, 
                                            rgba(207, 223, 255, 0.9), 
                                            rgba(155, 184, 255, 0.9)
                                        )`
                                    }}
                                ></div>
                            </div>
                            
                            <div className="skill-description">
                                Proficient in {skill.name} with extensive experience in real-world projects.
                            </div>
                        </div>
                    ))}
                </div>

                {/* Skills Summary */}
                <div className={`skills-summary ${visible ? 'visible' : ''}`}>
                    <div className="summary-card">
                        <h3 className="summary-title">Technical Proficiencies</h3>
                        
                        <div className="summary-stats">
                            <div className="stat-item">
                                <div className="stat-value">20+</div>
                                <div className="stat-label">Technologies</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">10+</div>
                                <div className="stat-label">Projects</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">1+</div>
                                <div className="stat-label">Years</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-value">∞</div>
                                <div className="stat-label">Learning</div>
                            </div>
                        </div>
                        
                        <div className="summary-text">
                            Continuously expanding my skill set and staying updated with 
                            the latest technologies and best practices in web development.
                        </div>
                    </div>
                </div>

                {/* Background Elements */}
                <div className="bg-blur-element blur-1"></div>
                <div className="bg-blur-element blur-2"></div>
            </div>
        </section>
    );
}

export default Skills;