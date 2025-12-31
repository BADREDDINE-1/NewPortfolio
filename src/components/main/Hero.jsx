import { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);
    
    const roles = [
        "Full Stack Developer.",
        "Tech Lover.",
        "Gamer.",
        "Lifelong Learner."
    ];

    useEffect(() => {
        const handleType = () => {
            const i = loopNum % roles.length;
            const fullText = roles[i];
            
            setText(isDeleting 
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );
            
            setTypingSpeed(isDeleting ? 30 : 150);
            
            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };
        
        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, roles, typingSpeed]);

    return (
        <section id="home" className="hero-section">
            <div className="hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Hi, I'm <span className="highlight">Badreddine</span>
                    </h1>
                    
                    <div className="hero-subtitle">
                        <span className="typed-text">{text}</span>
                        <span className="cursor">|</span>
                    </div>
                    
                </div>
            </div>
        </section>
    );
}

export default Hero;