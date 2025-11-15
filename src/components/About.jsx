import { motion } from 'framer-motion'
import './About.css'

const About = () => {
    const skills = {
        programming: ['C/C++', 'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'SQL'],
        techStacksAndFrameworks: ['MERN Stack', 'Next.js', 'Bootstrap', 'Tailwind', 'RESTful API', 'Shadcn UI', 'Aceternity UI', 'Gradienty', 'React Bits'],
        aiSkills: ['GenAI', 'Prompt Engineering', 'Data Manipulation', 'API Mastery', 'JavaScript Automation', 'Low Code/No-Code'],
        cloud: ['Google Cloud Platform', 'Docker', 'Firebase'],
        databases: ['MySQL', 'MongoDB', 'Neon', 'Supabase', 'Firebase'],
        tools: ['Git/GitHub', 'Postman', 'n8n', 'Figma', 'Visily', 'Uizard', 'Draw.io', 'Eraser.io', 'StarUML'],
        systemDesignAndEngineeringPrinciples: [
            'System Design Fundamentals',
            'Scalability & Load Handling',
            'Microservices Basics',
            'Event-Driven Architecture',
            'API Design Principles',
            'Caching Strategies',
            'Database Indexing & Optimization',
            'OOP Principles',
            'SOLID Principles',
            'Clean Code Practices',
            'Design Patterns'
        ],
        softSkillsAndBusinessFundamentals: [
            'Critical Thinking',
            'Decision Making',
            'Requirement Analysis',
            'Project Planning',
            'Time Management',
            'Cross-Functional Team Collaboration',
            'Business Communication',
            'Presentation Skills',
            'User-Centric Thinking',
            'Basic Business Analytics',
            'Documentation & Reporting'
        ]
    }



    const education = [
        {
            institution: 'Guru Gobind Singh Indraprastha University',
            degree: 'Bachelor of Technology in Information Technology',
            year: '2023-2027',
            details: 'Third Year (CGPA-9.294)'
        },
        {
            institution: 'Mayur Public School',
            degree: '12th Grade',
            year: '2023',
            details: '85.6%'
        },
        {
            institution: 'Mayur Public School',
            degree: '10th Grade',
            year: '2021',
            details: '93%'
        }
    ]

    const workExperience = [
        {
            company: 'Your Ethical AI',
            location: 'London, United Kingdom',
            position: 'AI Developer/AI Automation Intern/AI Researcher',
            period: 'June 2025 - August 2025',
            website: 'https://scrape.yourethicalai.com',
            responsibilities: [
                'Designed and deployed web applications using React + Vite and Supabase',
                'Built AI-driven automation workflows using n8n',
                'Conducted toolchain research for software development',
                'Performed comprehensive functional and system-level testing',
                'Collaborated across teams to align AI solutions with client use cases'
            ]
        },
        {
            company: 'FiscalForum',
            location: 'Pune, Maharashtra',
            position: 'Software Development Engineer Intern',
            period: 'August 2025 - October 2025',
            website: 'https://fiscalforum.in',
            responsibilities: [
                'Led a small team of developers',
                'Built a fully functional SaaS web application with Admin panel and CRM Dashboard',
                'Designed database architecture using Neon with Drizzle ORM',
                'Deployed on Vercel and configured DNS',
                'Optimized performance, responsiveness and handled SEO of each page'
            ]
        }
    ]

    return (
        <section id="about" className="section about-section">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                About Me
            </motion.h2>

            <div className="about-container">
                <motion.div
                    className="about-card glossy-card"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3>Education</h3>
                    {education.map((edu, index) => (
                        <div key={index} className="education-item">
                            <h4>{edu.institution}</h4>
                            <p className="degree">{edu.degree}</p>
                            <p className="details">{edu.details} • {edu.year}</p>
                        </div>
                    ))}
                </motion.div>

                <motion.div
                    className="about-card glossy-card"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3>Work Experience</h3>
                    {workExperience.map((exp, index) => (
                        <div key={index} className="experience-item">
                            <div className="exp-header">
                                <h4>{exp.position}</h4>
                                <span className="period">{exp.period}</span>
                            </div>
                            <p className="company">
                                @{exp.company} • {exp.location}
                            </p>
                            <a href={exp.website} target="_blank" rel="noopener noreferrer" className="website-link">
                                {exp.website}
                            </a>
                            <ul className="responsibilities">
                                {exp.responsibilities.map((resp, i) => (
                                    <li key={i}>{resp}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </motion.div>
            </div>

            <motion.div
                className="skills-container"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <h3 className="skills-title">Skills & Technologies</h3>
                <div className="skills-grid">
                    {Object.entries(skills).map(([category, items]) => (
                        <div key={category} className="skill-category glossy-card">
                            <h4>{category.charAt(0).toUpperCase() + category.slice(1).replace(/([A-Z])/g, ' $1')}</h4>
                            <div className="skill-tags">
                                {items.map((skill, index) => (
                                    <span key={index} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}

export default About

