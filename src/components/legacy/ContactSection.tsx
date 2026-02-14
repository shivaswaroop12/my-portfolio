import { motion } from 'framer-motion';
import resumeData from '@/data/resume.json';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

const contactLinks = [
  {
    label: 'Email',
    value: resumeData.personal.email,
    href: `mailto:${resumeData.personal.email}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    color: 'var(--accent-teal)',
  },
  {
    label: 'LinkedIn',
    value: 'Connect with me',
    href: resumeData.personal.linkedin,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: 'var(--k8s-blue)',
  },
  {
    label: 'GitHub',
    value: '@shivaswaroop40',
    href: resumeData.personal.github,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: 'var(--text-primary)',
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 relative"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Get in Touch</span>
          </h2>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            I'm always interested in discussing cloud infrastructure,
            speaking opportunities, or collaboration on interesting projects.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              {...fadeInUp}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="k8s-card flex flex-col items-center text-center group"
              whileHover={{ y: -8 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-lg"
                style={{
                  color: link.color,
                  background: `${link.color}15`,
                }}
              >
                {link.icon}
              </div>
              <h3
                className="font-bold mb-1"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {link.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          {...fadeInUp}
          className="text-center mt-20 pt-8 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} {resumeData.personal.name}. Built with React,
            Three.js, and a lot of kubectl commands.
          </p>
          <p
            className="text-xs mt-2 font-mono"
            style={{ color: 'var(--text-muted)' }}
          >
            Cloud Infrastructure Engineer &middot; Stockholm, Sweden
          </p>
        </motion.div>
      </div>
    </section>
  );
}
