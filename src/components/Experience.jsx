import { motion as Motion } from 'framer-motion';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const experiences = [
  {
    role: "Development & Manual Testing",
    company: "Tech Acentria",
    date: "July – Present",
    badge: "Current",
    description: "Working on VIVERA AI, a life management app, alongside manual testing for Claimo and InviteHive."
  },
  {
    role: "Full Stack MERN Developer",
    company: "Freelance & Production Projects",
    date: "2024 - Present",
    badge: "Active",
    description: "Built MERN applications with login flows, REST APIs, MongoDB databases, and admin dashboards. Worked on appointment booking, order management, and Razorpay payment integration."
  },
  {
    role: "Frontend Engineer",
    company: "Modern Web & UI Systems",
    date: "2023 - 2024",
    badge: "Completed",
    description: "Built responsive interfaces with React, Tailwind CSS, and JavaScript. Worked on reusable components, forms, navigation, state management, and animations with Framer Motion."
  }
];

const Experience = () => (
  <section id="experience" className="experience-section relative">
    <div className="container mx-auto">
      <div className="experience-heading">
        <span className="section-kicker"><Briefcase size={13} aria-hidden="true" /> MY EXPERIENCE</span>
        <h2>Work <span className="bg-clip-text text-transparent">experience</span></h2>
      </div>
      <div className="experience-list">
        {experiences.map((exp, index) => (
          <Motion.article
            key={exp.company}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className={'experience-entry' + (index === 0 ? ' experience-current' : '')}
          >
            <div className="experience-meta">
              <span className="experience-date">{exp.date}</span>
              <h3>{exp.company}</h3>
              <span className="experience-status">{index === 0 && <i aria-hidden="true" />}{exp.badge}</span>
            </div>
            <div className="experience-detail">
              <h4>{exp.role}</h4>
              <p>{exp.description}</p>
              {index === 0 && <div className="experience-work">
                {[
                  { title: 'VIVERA AI', id: 'vivera-ai' },
                  { title: 'Claimo', id: 'claimo-testing' },
                  { title: 'InviteHive', id: 'invitehive-testing' }
                ].map(project => (
                  <Link key={project.id} to={'/project/' + project.id}>
                    {project.title}<ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>}
            </div>
          </Motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
