import { motion } from 'framer-motion';
import resumeData from '@/data/resume.json';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

const projectColors = [
  'var(--k8s-blue)',
  'var(--accent-teal)',
  'var(--accent-purple)',
  'var(--accent-orange)',
  'var(--success-green)',
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-sm font-mono mb-12" style={{ color: 'var(--text-muted)' }}>
            kubectl get deployments -n projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              {...fadeInUp}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group k8s-card flex flex-col"
            >
              {/* Color accent bar */}
              <div
                className="h-1 rounded-full mb-5 transition-all duration-300 group-hover:h-1.5"
                style={{
                  background: `linear-gradient(90deg, ${projectColors[index % projectColors.length]}, transparent)`,
                }}
              />

              {/* Status */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: project.current
                      ? 'var(--success-green)'
                      : 'var(--k8s-blue)',
                    boxShadow: project.current
                      ? '0 0 8px rgba(16, 185, 129, 0.5)'
                      : 'none',
                  }}
                />
                <span
                  className="text-xs font-mono"
                  style={{
                    color: project.current
                      ? 'var(--success-green)'
                      : 'var(--text-muted)',
                  }}
                >
                  {project.current ? 'Running' : 'Completed'}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.name}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-4 flex-grow"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.description}
              </p>

              {/* Meta */}
              <div className="space-y-3">
                {'institution' in project && project.institution && (
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {project.institution}
                  </p>
                )}
                <p
                  className="text-xs font-mono"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {project.period}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
