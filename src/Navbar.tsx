import './Navbar.css';
import { useState } from 'react';


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setIsOpen(false); // Close mobile menu when a link is clicked
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <span className="brand-logo">❖</span>
                <span>Kunal</span>
            </div>

            <div className="hamburger" onClick={toggleMenu}>
                <div className={`bar ${isOpen ? 'open' : ''}`}></div>
                <div className={`bar ${isOpen ? 'open' : ''}`}></div>
                <div className={`bar ${isOpen ? 'open' : ''}`}></div>
            </div>

            <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                <li><a href="#home" className="nav-link" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
                <li><a href="#about" className="nav-link" onClick={(e) => handleNavClick(e, 'about')}>About Me</a></li>
                <li><a href="#services" className="nav-link" onClick={(e) => handleNavClick(e, 'services')}>Services</a></li>
                <li><a href="#projects" className="nav-link" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a></li>
                <li><a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a></li>
                <li>
                    <a
                        href="https://drive.google.com/file/d/1ui4swcW8ANurS08GWfPwfQSKPh_EpYqZ/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-cta mobile-cta"
                    >
                        Resume
                    </a>
                </li>
            </ul>

            <a
                href="https://drive.google.com/file/d/1ui4swcW8ANurS08GWfPwfQSKPh_EpYqZ/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-cta desktop-cta"
            >
                Resume
            </a>
        </nav>
    );
};

export default Navbar;
