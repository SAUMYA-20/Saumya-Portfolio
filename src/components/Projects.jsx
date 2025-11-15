import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'MedVoSi - AI Medical Agent SaaS Platform',
      tech: ['Next.js', 'Clerk', 'Vapi', 'Neon+Drizzle', 'Shadcn', 'TypeScript'],
      description: 'Built a medical SaaS platform with 30 specialized GenAI agents for medical condition-specific queries. Integrated Clerk for OAuth-auth-based secure authentication and Vapi for AI voice assistant features. Added automated consultation reports, history logs, and managed data using Neon + Drizzle.',
      github: 'https://github.com/SAUMYA-20/ai-med-assistant',
      link: null,
      featured: true
    },
    {
      title: 'CartBuyUse - Ecommerce App',
      tech: ['MERN Stack', 'JWT', 'Razorpay', 'Bootstrap'],
      description: 'Developed secure user authentication, Cart & Wishlist features, admin/user separate dashboards and product CRUD operations. Integrated Razorpay for payments and implemented country/state total delivery-based analytics dashboard. Built advanced product filtering, SEO-friendly URLs, and scalable RESTful APIs.',
      github: 'https://github.com/SAUMYA-20/Ecommerce-App',
      link: null,
      featured: true
    },
    {
        title: 'Cropify – Bio-Driven Agri-Tech System',
        tech: ['Aurathon 2025', 'YOLO v8', 'Machine Learning', 'Python', 'Firebase', 'ESP32 BLE', 'IoT', 'React.js'],
        description: 'Developed a biology-integrated agri-tech solution combining plant physiology, phytochemistry, AI, and IoT. Built a system that reads real-time environmental and biochemical signals—temperature, humidity, VOC emissions, and Methyl Jasmonate (MeJa) levels—to detect plant stress before visible symptoms appear. Implemented live sensor streaming using ESP32 BLE and Firebase, with a real-time dashboard website. Integrated ML models to interpret plant stress responses biologically rather than solely technologically.',
        github: 'https://github.com/SAUMYA-20/my-zod-app',
        link: null,
        featured: true
    },      
    {
      title: 'RAG Workflow for Document Queries Automation',
      tech: ['n8n', 'Docker', 'Pinecone', 'Google Cloud', 'OpenAI'],
      description: 'Automated RAG pipeline using n8n for file upload, chunking, and vector storage in Pinecone. Deployed a file-restricted chatbot ensuring query responses are grounded only in provided content.',
      github: null,
      link: 'https://www.linkedin.com/posts/saumya-kharwar_ai-n8n-ragpipeline-activity-7333554026388635648-IIqw',
      featured: false
    },
    {
      title: 'Telegram Chatbot - Scraping Automation',
      tech: ['n8n', 'Javascript', 'Pinecone', 'OpenRouter'],
      description: 'Developed a document-driven Q&A Telegram bot leveraging Pinecone for vector embeddings and retrieval. The backend pipeline was built in n8n and custom JavaScript logic.',
      github: null,
      link: 'https://web.telegram.org/k/#@Techtelebbot',
      featured: false
    },
    {
      title: 'ScrapeNexus - Scraping Platform',
      tech: ['React.js+Vite', 'Tailwind', 'TypeScript', 'Supabase'],
      description: 'Developed a responsive scraping dashboard with 6 tools, forms, and download support (CSV/JSON). Handled DNS setup and live deployment; managed database with Supabase.',
      github: null,
      link: 'https://scrape.yourethicalai.com/',
      featured: false
    }
  ]

  return (
    <section id="projects" className="section projects-section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className={`project-card glossy-card ${project.featured ? 'featured' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            {project.featured && <span className="featured-badge">Featured</span>}
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaGithub /> GitHub
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaExternalLinkAlt /> View Project
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects

