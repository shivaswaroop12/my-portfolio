import { motion } from 'framer-motion';
import resumeData from '@/data/resume.json';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 relative"
      style={{ background: 'var(--bg-secondary)' }}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(var(--k8s-blue) 1px, transparent 1px), linear-gradient(90deg, var(--k8s-blue) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div {...fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-sm font-mono mb-12" style={{ color: 'var(--text-muted)' }}>
            kubectl get deployments -n professional-experience
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-0 md:left-8 top-0 bottom-0 w-px"
            style={{ background: 'var(--border-color)' }}
          />

          {resumeData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              {...fadeInUp}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative pl-8 md:pl-20 pb-16 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-0 md:left-8 top-2 -translate-x-1/2 w-4 h-4 rounded-full border-2"
                style={{
                  borderColor: exp.current ? 'var(--success-green)' : 'var(--k8s-blue)',
                  background: exp.current ? 'var(--success-green)' : 'var(--k8s-blue)',
                  boxShadow: exp.current
                    ? '0 0 12px rgba(16, 185, 129, 0.5)'
                    : '0 0 12px rgba(50, 108, 229, 0.3)',
                }}
              >
                {exp.current && (
                  <span className="absolute inset-0 rounded-full animate-ping opacity-30"
                    style={{ background: 'var(--success-green)' }}
                  />
                )}
              </div>

              {/* Card */}
              <div className="k8s-card">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3
                        className="text-xl font-bold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{
                            background: 'rgba(16, 185, 129, 0.15)',
                            color: 'var(--success-green)',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <p style={{ color: 'var(--k8s-blue-light)' }}>
                      {exp.company}, {exp.location}
                    </p>
                  </div>
                  <span
                    className="text-sm font-mono shrink-0"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {exp.period}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="space-y-3 mb-5">
                  {exp.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: 'var(--k8s-blue)' }}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.techStack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                {exp.metrics && (
                  <div
                    className="flex items-center gap-2 pt-4 border-t"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-teal)" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-sm font-semibold" style={{ color: 'var(--accent-teal)' }}>
                      {exp.metrics.label}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div {...fadeInUp} className="mt-16">
          <h3 className="text-2xl font-bold mb-8">
            <span className="gradient-text">Education</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {resumeData.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="k8s-card"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="font-bold" style={{ color: 'var(--text-primary)' }}>
                      {edu.degree}
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--accent-purple)' }}>
                      {edu.institution}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {edu.location}
                    </p>
                  </div>
                  <span
                    className="text-xs font-mono shrink-0 px-2 py-1 rounded"
                    style={{
                      color: edu.current ? 'var(--success-green)' : 'var(--text-muted)',
                      background: edu.current
                        ? 'rgba(16, 185, 129, 0.1)'
                        : 'rgba(100, 116, 139, 0.1)',
                    }}
                  >
                    {edu.period}
                  </span>
                </div>

                {edu.coursework.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {edu.coursework.map((course) => (
                      <span key={course} className="tag text-xs">
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
