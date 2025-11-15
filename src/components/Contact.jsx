import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'saumya20personal@gmail.com',
      link: 'mailto:saumya20personal@gmail.com'
    },
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '+91-8178946072',
      link: 'tel:+918178946072'
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'New Delhi-110091, India',
      link: null
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      value: 'saumya-kharwar',
      link: 'https://www.linkedin.com/in/saumya-kharwar'
    },
    {
      icon: <FaGithub />,
      label: 'GitHub',
      value: 'SAUMYA-20',
      link: 'https://github.com/SAUMYA-20'
    }
  ]

  return (
    <section id="contact" className="section contact-section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Get In Touch
      </motion.h2>

      <motion.p
        className="contact-subtitle"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        I'm always open to discussing new opportunities, interesting projects, or just having a chat!
      </motion.p>

      <div className="contact-container">
        {contactInfo.map((info, index) => (
          <motion.div
            key={index}
            className="contact-card glossy-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="contact-icon">
              {info.icon}
            </div>
            <h3>{info.label}</h3>
            {info.link ? (
              <a href={info.link} target={info.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                {info.value}
              </a>
            ) : (
              <p>{info.value}</p>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="contact-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <p>© 2025 Saumya Kharwar. Built with React, Three.js, and lots of ☕</p>
      </motion.div>
    </section>
  )
}

export default Contact

