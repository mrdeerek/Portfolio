import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll, Stars, RoundedBox, Text } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import Navbar from './Navbar';
import ProjectCard from './ProjectCard';
import type { ProjectCardProps } from './ProjectCard';

function GreetingRobot() {
  const robotGroup = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // 1. Robot Floating (More complex motion)
    if (robotGroup.current) {
      robotGroup.current.position.y = -0.5 + Math.sin(t * 1) * 0.15;
      // Continuous slow rotation for 3D effect
      robotGroup.current.rotation.y = Math.sin(t * 0.5) * 0.2;
    }

    // 2. Halo/Ring Animation
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t) * 0.1;
      ringRef.current.rotation.z += 0.01;
    }

    // 3. Head gentle look around
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
      headRef.current.rotation.x = Math.sin(t * 0.2) * 0.05;
    }

    // 4. Waving Animation (Right Arm)
    if (rightArmRef.current) {
      // Continuous wave
      rightArmRef.current.rotation.z = Math.PI / 4 + Math.sin(t * 6) * 0.3;
    }
  });

  return (
    <group position={[2.5, -0.8, 0]} scale={1.7}>
      <group ref={robotGroup}>

        {/* Futuristic Halo Ring */}
        <mesh ref={ringRef} position={[0, -0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.3, 0.02, 16, 100]} />
          <meshStandardMaterial color="#00cec9" emissive="#00cec9" emissiveIntensity={2} />
        </mesh>

        {/* BODY */}
        <mesh position={[0, -0.6, 0]}>
          <capsuleGeometry args={[0.45, 0.9, 4, 16]} />
          <meshStandardMaterial color="#2d3436" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* BELLY SCREEN / PANEL */}
        <mesh position={[0, -0.6, 0.42]}>
          <planeGeometry args={[0.4, 0.3]} />
          <meshBasicMaterial color="#00cec9" opacity={0.8} transparent />
        </mesh>

        {/* HEAD */}
        <group position={[0, 0.6, 0]} ref={headRef}>
          {/* Main Head: Metallic White */}
          <RoundedBox args={[1.2, 1, 1]} radius={0.25} smoothness={4}>
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={0.2}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </RoundedBox>

          {/* Face Screen: Deep Black Glass */}
          <mesh position={[0, 0, 0.51]}>
            <planeGeometry args={[0.95, 0.7]} />
            <meshPhysicalMaterial color="#000000" roughness={0.0} metalness={0.8} />
          </mesh>

          {/* Eyes: Glowing Orbs */}
          <mesh position={[-0.25, 0.05, 0.52]}>
            <circleGeometry args={[0.12, 32]} />
            <meshBasicMaterial color="#00cec9" toneMapped={false} />
          </mesh>
          <mesh position={[0.25, 0.05, 0.52]}>
            <circleGeometry args={[0.12, 32]} />
            <meshBasicMaterial color="#00cec9" toneMapped={false} />
          </mesh>

          {/* Friendly Smile */}
          <mesh position={[0, -0.15, 0.52]} rotation={[0, 0, Math.PI]}>
            <ringGeometry args={[0.15, 0.18, 32, 1, 0, Math.PI]} />
            <meshBasicMaterial color="#00cec9" side={THREE.DoubleSide} toneMapped={false} />
          </mesh>

          {/* Antenna */}
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.4]} />
            <meshStandardMaterial color="#6c5ce7" metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <sphereGeometry args={[0.12]} />
            <meshStandardMaterial color="#ff0055" emissive="#ff0055" emissiveIntensity={3} toneMapped={false} />
          </mesh>

          {/* Ears */}
          <mesh position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.25, 0.2]} />
            <meshStandardMaterial color="#6c5ce7" metalness={0.5} roughness={0.2} />
          </mesh>
          <mesh position={[-0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.25, 0.2]} />
            <meshStandardMaterial color="#6c5ce7" metalness={0.5} roughness={0.2} />
          </mesh>
        </group>

        {/* LEFT ARM (Static/Neutral) */}
        <group position={[-0.7, -0.2, 0]} rotation={[0, 0, -0.3]}>
          <mesh position={[0, -0.4, 0]}>
            <capsuleGeometry args={[0.12, 0.8, 4, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.1} />
          </mesh>
          <mesh position={[0, -0.9, 0]}>
            <sphereGeometry args={[0.18]} />
            <meshStandardMaterial color="#6c5ce7" metalness={0.5} />
          </mesh>
        </group>

        {/* RIGHT ARM (Waving) */}
        <group position={[0.7, -0.2, 0]} ref={rightArmRef}>
          <mesh position={[0, 0.4, 0]}> {/* Forearm */}
            <capsuleGeometry args={[0.12, 0.8, 4, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0.9, 0]}> {/* Hand */}
            <sphereGeometry args={[0.18]} />
            <meshStandardMaterial color="#6c5ce7" metalness={0.5} />
          </mesh>
        </group>

        {/* Greeting Text - Floating more dynamically */}
        <group position={[1.4, 1.4, 0.5]}>
          <Text
            fontSize={0.4}
            color="#fff"
            font="https://fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxM.woff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#6c5ce7"
          >
            Hello!
          </Text>
          <mesh position={[0, -0.05, -0.05]}>
            <planeGeometry args={[1.5, 0.6]} />
            <meshBasicMaterial color="#000" transparent opacity={0.6} />
          </mesh>
        </group>

      </group>
    </group>
  );
}

function ParticlesBackground() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.02
      ref.current.rotation.x -= delta * 0.01
    }
  });

  return (
    <group ref={ref}>
      <Stars radius={120} depth={50} count={6000} factor={4} saturation={0} fade speed={1.5} />
    </group>
  )
}

function Scene() {
  useScroll();

  useFrame(() => {
    // Optional: Parallax or scroll-based animations
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#afeeee" />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#ff00ff" />
      <GreetingRobot />
      <ParticlesBackground />
    </>
  );
}

const baseProjects: ProjectCardProps[] = [
  {
    title: "AI World Routes",
    description: "AI-powered travel planner that generates personalized itineraries using user preferences. Built with a modern stack for high performance and scalability.",
    techStack: ["Next.js", "TypeScript", "Neon (Postgres)", "Clerk", "Stripe"],
    gradient: "linear-gradient(135deg, #00cec9 0%, #2d3436 100%)",
    link: "#",
    github: "#",
    imageUrl: "/ai-world-routes.png"
  },
  {
    title: "Organic Connect",
    description: "A comprehensive e-commerce platform for organic products. Features a seamless buy/sell workflow, automated email notifications, and an intuitive UI.",
    techStack: ["React", "Tailwind CSS", "EmailJS", "Node.js"],
    gradient: "linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)",
    link: "#",
    github: "#",
    imageUrl: "/organic-connect.png"
  },
  {
    title: "Ignite-fence",
    description: "IoT-based electric fence monitoring system. Uses ESP32 for real-time sensing and a PHP backend for secure data logging and alerts.",
    techStack: ["IoT (ESP32)", "Flutter", "PHP", "MySQL"],
    gradient: "linear-gradient(135deg, #e17055 0%, #fab1a0 100%)",
    link: "#",
    github: "#",
    imageUrl: "/ignite-fence.png"
  },
  {
    title: "Raj Sweets",
    description: "Full-stack e-commerce application for ordering traditional sweets. Features include product catalog, cart management, and user authentication.",
    techStack: ["React", "Express", "MySQL", "Node.js"],
    gradient: "linear-gradient(135deg, #800000 0%, #d4af37 100%)",
    link: "https://raj-sweets-project-3fly.vercel.app/",
    github: "https://github.com/mrdeerek/Raj-Sweets-Project",
    imageUrl: "/raj-sweets.png"
  },
  {
    title: "AbleSpace",
    description: "Smart Workspace Management System. Streamline your tasks, collaborate with your team, and never miss a deadline again.",
    techStack: ["React", "Express", "MongoDB", "Node.js"],
    gradient: "linear-gradient(135deg, #2d3436 0%, #a29bfe 100%)",
    link: "https://able-space.vercel.app/",
    github: "https://github.com/mrdeerek/AbleSpace",
    imageUrl: "/able-space.png"
  },
  {
    title: "Hire Orbit",
    description: "Your Gateway to Stellar Careers. A comprehensive job portal connecting candidates with top companies. Features job search, application tracking, and company profiles.",
    techStack: ["React", "Express", "MongoDB", "Node.js"],
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    link: "https://hire-orbit.vercel.app/",
    github: "https://github.com/mrdeerek/Hire-Orbit",
    imageUrl: "/hire-orbit.png"
  },
  {
    title: "Love Calculator",
    description: "A fun and interactive relationship compatibility calculator. Enter names to find out the love percentage! Built with a cute and engaging UI.",
    techStack: ["React", "CSS", "JavaScript"],
    gradient: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)",
    link: "https://love-calculator-sepia-one.vercel.app/",
    github: "https://github.com/mrdeerek/love-calculator",
    imageUrl: "/love-calculator.png"
  }
];

// Use only the real projects (7 items), leaving the last 2 spots in the 3x3 grid blank
const projects: ProjectCardProps[] = baseProjects;

function PortfolioContent() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Replace with your actual SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY from EmailJS
    // NOTE: Configure your EmailJS Template to send email to "kunalraj845454@gmail.com"
    emailjs.sendForm('service_id', 'template_id', form.current!, 'public_key')
      .then(() => {
        setLoading(false);
        alert("Message sent! I'll get back to you soon.");
        (e.target as HTMLFormElement).reset();
      }, (error) => {
        setLoading(false);
        console.error(error.text);
        alert("Something went wrong. Please try again later or contact me directly.");
      });
  };

  return (
    <>
      {/* Section 1: Intro */}
      {/* Section 1: Intro */}
      <section id="home" className="section section-left" style={{ paddingLeft: '10vw' }}>
        <h1 style={{ color: '#fff' }}>
          Hi, I'm <span style={{ color: '#00cec9' }}>Kunal Raj</span>
        </h1>
        <h2 style={{ fontSize: '2rem', marginTop: '10px', fontWeight: 400, color: '#aaa' }}>
          Frontend Developer <br /> <span style={{ fontSize: '1.5rem', opacity: 0.8 }}>& Business Development Associate</span>
        </h2>
        <p style={{ maxWidth: '600px', fontSize: '1.2rem', marginTop: '30px', lineHeight: '1.6' }}>
          Specializing in React.js and modern web ecosystems, I bridge the gap between technical innovation and strategic growth.
          I transform complex challenges into elegant, high-performance interactive solutions that drive tangible business value.
        </p>
      </section>

      {/* Section: About */}
      <section id="about" className="section" style={{ padding: '0 10vw', alignItems: 'center', justifyContent: 'center' }}>
        <div className="about-container">
          {/* Text Content */}
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
              About <span style={{ color: '#00cec9' }}>Me</span>
            </h1>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#ccc', marginBottom: '30px' }}>
              I am a Frontend Developer and <b style={{ color: '#fff' }}>Business Development Associate</b> dedicated to crafting seamless digital experiences that accelerate business growth.
              My work is fueled by a deep passion for <b style={{ color: '#fff' }}>React.js</b>, <b style={{ color: '#fff' }}>3D Web Design</b>, and scalable innovation strategies.
              <br /><br />
              Beyond the code, I focus on analyzing market trends, cultivating strong client relationships, and refining design aesthetics to deliver comprehensive, impact-driven digital solutions.
            </p>

            {/* Stats / Highlights */}
            <div className="about-stats">
              <div>
                <h2 style={{ fontSize: '2.5rem', color: '#6c5ce7', margin: 0 }}>5+</h2>
                <span style={{ color: '#888' }}>Projects Completed</span>
              </div>
              <div>
                <h2 style={{ fontSize: '2.5rem', color: '#00cec9', margin: 0 }}>1+</h2>
                <span style={{ color: '#888' }}>Years Experience</span>
              </div>
            </div>
          </motion.div>

          {/* Visual / Skills Card - Right side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="about-glass-card about-right"
          >
            {['React', 'TypeScript', 'Three.js', 'Next.js', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Business Dev', 'Strategy', 'CRM', 'Comm.'].map((tech, i) => (
              <span key={i} style={{
                padding: '10px 20px',
                background: 'rgba(0, 206, 201, 0.1)',
                color: '#00cec9',
                borderRadius: '20px',
                fontSize: '1rem',
                border: '1px solid rgba(0, 206, 201, 0.3)'
              }}>
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section: Experience (linked to #services) */}
      <section id="services" className="section" style={{ padding: '0 10vw', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', marginBottom: '60px', textAlign: 'center' }}
        >
          Professional <span style={{ color: '#a29bfe' }}>Experience</span>
        </motion.h1>

        <div className="experience-container">

          {/* Experience 1: Ecomlancers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="experience-card"
            style={{ borderTop: '4px solid #00cec9' }} // Changed to Top border for card look
          >
            <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '5px' }}>Frontend Developer Intern</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: '#00cec9', fontWeight: 500 }}>
              <span style={{ fontSize: '1.1rem' }}>@Ecomlancers</span>
              <span>May 2025 - July 2025</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, color: '#aaa', lineHeight: '1.7' }}>
              <li style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <span style={{ color: '#00cec9' }}>▹</span> Developing responsive web applications using React.js and modern CSS frameworks.
              </li>
              <li style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <span style={{ color: '#00cec9' }}>▹</span> Collaborating with senior developers to implement clean and efficient code.
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#00cec9' }}>▹</span> Participating in code reviews and contributing to agile development cycles.
              </li>
            </ul>
          </motion.div>

          {/* Experience 2: Pregrad */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
            className="experience-card"
            style={{ borderTop: '4px solid #a29bfe' }} // Changed to Top border for card look
          >
            <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '5px' }}>Campus Ambassador</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: '#a29bfe', fontWeight: 500 }}>
              <span style={{ fontSize: '1.1rem' }}>@Pregrad</span>
              <span>June 2024</span>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, color: '#aaa', lineHeight: '1.7' }}>
              <li style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <span style={{ color: '#a29bfe' }}>▹</span> Mentored <strong style={{ color: '#fff' }}>70+ students</strong> through workshops and sales-oriented courses.
              </li>
              <li style={{ marginBottom: '10px', display: 'flex', gap: '10px' }}>
                <span style={{ color: '#a29bfe' }}>▹</span> Achieved a <strong style={{ color: '#fff' }}>20% improvement</strong> in academic performance for mentored students.
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <span style={{ color: '#a29bfe' }}>▹</span> Contributed to a <strong style={{ color: '#fff' }}>15% increase</strong> in internship placements.
              </li>
            </ul>
          </motion.div>

        </div>
      </section>

      {/* Section 2: Projects */}
      <section id="projects" className="section" style={{
        alignItems: 'center',
        padding: '0 5vw',
        height: 'auto',        // Allow it to grow
        minHeight: '100vh',    // But at least take up a screen
        paddingTop: '10vh',
        paddingBottom: '10vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <h1 style={{ marginBottom: '50px', fontSize: '3rem', textAlign: 'center' }}>Projects</h1>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        <button
          onClick={() => setShowAll(!showAll)}
          style={{
            padding: '12px 30px',
            fontSize: '1.1rem',
            fontWeight: 600,
            borderRadius: '30px',
            border: '2px solid #00cec9',
            background: 'transparent',
            color: '#00cec9',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#00cec9';
            e.currentTarget.style.color = '#000';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#00cec9';
          }}
        >
          {showAll ? 'Show Less' : 'See More'}
        </button>

      </section>

      {/* Section 3: Contact */}
      <section id="contact" className="section" style={{ padding: '0 10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="contact-wrapper" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'start' }}>

          {/* Left Column: Text & Info */}
          <div style={{ textAlign: 'left' }}>
            <h1 style={{
              fontSize: '4rem',
              fontWeight: '900',
              marginBottom: '20px',
              background: 'linear-gradient(to right, #8e2de2, #4a00e0, #e1306c, #f77f00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.1
            }}>
              Let's<br />talk
            </h1>

            <p style={{ fontSize: '1.1rem', color: '#ccc', lineHeight: '1.6', marginBottom: '40px' }}>
              I'm currently available to take on new projects and jobs, so feel free to
              send a message about anything that you want me to work on. You
              can contact anytime.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#fff', fontSize: '1.1rem' }}>
                <FaEnvelope style={{ color: '#ccc', fontSize: '1.3rem' }} />
                <span>kunalraj845454@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#fff', fontSize: '1.1rem' }}>
                <FaPhone style={{ color: '#ccc', fontSize: '1.3rem' }} />
                <span>+91 75648-25637</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#fff', fontSize: '1.1rem' }}>
                <FaMapMarkerAlt style={{ color: '#ccc', fontSize: '1.3rem' }} />
                <span>Bihar, India</span>
              </div>
            </div>

            {/* Social Links (Moved from bottom) */}
            <div style={{ marginTop: '50px', display: 'flex', gap: '25px' }}>
              <a href="mailto:kunalraj845454@gmail.com" style={{ color: '#ea4335', fontSize: '1.8rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                <FaEnvelope />
              </a>
              <a href="https://www.instagram.com/k_kunalraj12/" target="_blank" style={{ color: '#e1306c', fontSize: '1.8rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                <FaInstagram />
              </a>
              <a href="https://linkedin.com/in/kunal-raj-107704263/" target="_blank" style={{ color: '#0077b5', fontSize: '1.8rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                <FaLinkedin />
              </a>
              <a href="https://github.com/mrdeerek" target="_blank" style={{ color: '#fff', fontSize: '1.8rem', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right Column: Form */}
          <form ref={form} style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: 'rgba(0,0,0,0.2)', padding: '30px', borderRadius: '20px' }} onSubmit={sendEmail}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>Name</label>
              <input name="user_name" type="text" required placeholder="Your Name" style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '1rem', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>Email ID</label>
              <input name="user_email" type="email" required placeholder="your@email.com" style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '1rem', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>Issue / Message</label>
              <textarea name="message" required rows={5} placeholder="How can I help you?" style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '1rem', outline: 'none', resize: 'vertical' }} />
            </div>
            <button type="submit" disabled={loading} style={{
              padding: '16px',
              background: loading ? '#555' : 'linear-gradient(90deg, #00cec9, #6c5ce7)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1.1rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '10px',
              transition: 'transform 0.2s',
              boxShadow: '0 10px 20px rgba(108, 92, 231, 0.3)'
            }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>

        </div>
      </section >
    </>
  );
}

function App() {
  const [pages, setPages] = useState(4.2);

  useEffect(() => {
    const handleResize = () => {
      // Mobile needs significantly more scroll space due to stacked layout
      setPages(window.innerWidth < 768 ? 10 : 5.5);
    };

    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <Navbar />
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <color attach="background" args={['#050510']} />
        <ScrollControls pages={pages} damping={0.25}>
          <Scene />
          <Scroll html style={{ width: '100%' }}>
            <PortfolioContent />
          </Scroll>
        </ScrollControls>
      </Canvas>
    </>
  );
}

export default App;
