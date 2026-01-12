import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import './ProjectCard.css';

interface ProjectCardProps {
    title: string;
    description: string;
    techStack: string[];
    gradient: string; // Background gradient for the thumbnail placeholder
    link?: string;
    github?: string;
    imageUrl?: string;
}

const ProjectCard = ({ title, description, techStack, gradient, link, github, imageUrl }: ProjectCardProps) => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <motion.div
            ref={ref}
            className="project-card-container"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
        >
            <div className="card-image" style={{ background: gradient }}>
                {imageUrl && (
                    <img
                        src={imageUrl}
                        alt={title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                )}
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="card-title">{title}</h3>
                    <div className="card-links">
                        {github && (
                            <a href={github} target="_blank" rel="noreferrer" className="icon-link" title="View Source">
                                <FiGithub />
                            </a>
                        )}
                        {link && (
                            <a href={link} target="_blank" rel="noreferrer" className="icon-link" title="Live Demo">
                                <FiExternalLink />
                            </a>
                        )}
                    </div>
                </div>

                <p className="card-description">
                    {description}
                </p>

                <div className="tech-stack">
                    {techStack.map((tech) => (
                        <span key={tech} className="tech-tag" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
