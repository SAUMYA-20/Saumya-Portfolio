import { motion } from 'framer-motion'
import { FaTrophy, FaCertificate, FaCode, FaAward } from 'react-icons/fa'
import './Achievements.css'

const Achievements = () => {
  const achievements = [
    {
      icon: <FaCode />,
      title: '1000+ Problems Solved',
      description: 'Solved 1000+ problems collectively on Leetcode, Codeforces, Atcoders, CodeChef, GeeksForGeeks',
      links: [
        { name: 'Leetcode', url: 'https://leetcode.com/u/SaumyaKharwar' },
        { name: 'Codeforces', url: 'https://codeforces.com/profile/saumya20personal' },
        { name: 'Atcoders', url: 'https://atcoder.jp/users/SAUMYA_20' },
        { name: 'CodeChef', url: 'https://www.codechef.com/users/alphaqueen' },
        { name: 'GeeksForGeeks', url: 'https://www.geeksforgeeks.org/user/saumya20p3aqs/' }
      ]
    },
    {
      icon: <FaTrophy />,
      title: '1st Runner Up - Aurathon 2025',
      description: 'Achieved 1st Runner Up position in Aurathon 2025 held in Guru Tegh Bahadur Institute of Technology'
    },
    {
      icon: <FaCertificate />,
      title: 'Hack2Skill Google GenAI Exchange Program',
      description: 'Certificate Of Completion for Google GenAI Exchange Program'
    },
    {
      icon: <FaAward />,
      title: 'Open Source Contributions',
      description: 'GirlScript Summer Of Code 2024, 2025 & Open Source Connect India 2025'
    },
    {
      icon: <FaCertificate />,
      title: 'Indian CP Summer Camp',
      description: 'Certificate ID: AZ243713770128344'
    },
    {
      icon: <FaAward />,
      title: 'Top Ranker',
      description: 'Among Top Rankers of GGSIPU'
    },
    {
      icon: <FaAward />,
      title: 'SKILL UP Competition',
      description: 'Graphic Designing Competition'
    },
    {
      icon: <FaCertificate />,
      title: 'Physics Project Exhibition',
      description: 'Certificate ID: YGI5OC-CE000140'
    },
    {
      icon: <FaTrophy />,
      title: 'Hackathon Participation',
      description: 'Participated in 10+ hackathons'
    }
  ]

  return (
    <section id="achievements" className="section achievements-section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Achievements & Certificates
      </motion.h2>

      <div className="achievements-container">
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            className="achievement-card glossy-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="achievement-icon">
              {achievement.icon}
            </div>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
            {achievement.links && (
              <div className="achievement-links">
                {achievement.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Achievements

