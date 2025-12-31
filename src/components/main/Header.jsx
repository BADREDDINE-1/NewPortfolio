import { useState } from "react";
import "./Header.css";

function Header() {
    const [activeLink, setActiveLink] = useState("Home");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

    return (
        <header className="header">
            <div className="header-container">
                {/* Logo/Brand - Left side */}
                <div className="header-logo">
                    <span className="logo-text">portfolio</span>
                </div>

                {/* Desktop Navigation - Center aligned */}
                <nav className="header-nav">
                    <ul className="nav-list">
                        {navItems.map((item) => (
                            <li key={item} className="nav-item">
                                <a 
                                    href={`#${item.toLowerCase()}`}
                                    className={`nav-link ${activeLink === item ? 'active' : ''}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setActiveLink(item);
                                        setIsMenuOpen(false);
                                        const element = document.getElementById(item.toLowerCase());
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }}
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Mobile Menu Button */}
                <button 
                    className="mobile-menu-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                </button>

                {/* Mobile Menu Overlay */}
                <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
                    <div className="mobile-menu-header">
                        <div className="mobile-logo">portfolio</div>
                        <button 
                            className="close-menu"
                            onClick={() => setIsMenuOpen(false)}
                            aria-label="Close menu"
                        >
                            ✕
                        </button>
                    </div>
                    <ul className="mobile-nav-list">
                        {navItems.map((item) => (
                            <li key={item} className="mobile-nav-item">
                                <a 
                                    href={`#${item.toLowerCase()}`}
                                    className={`mobile-nav-link ${activeLink === item ? 'active' : ''}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setActiveLink(item);
                                        setIsMenuOpen(false);
                                        // Smooth scroll to section
                                        const element = document.getElementById(item.toLowerCase());
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }}
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
}

export default Header;