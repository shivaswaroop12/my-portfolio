import { motion } from 'framer-motion';
import resumeData from '@/data/resume.json';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-sm font-mono mb-12" style={{ color: 'var(--text-muted)' }}>
            kubectl describe pod/shivaswaroop
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main bio */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            {...fadeInUp}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I'm a Cloud Infrastructure Engineer based in Stockholm, Sweden, with over 3 years of
              experience designing and optimizing large-scale cloud systems. My passion lies at the
              intersection of platform engineering and cloud-native technologies.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              At <span style={{ color: 'var(--k8s-blue-light)' }}>Youmoni</span>, I'm leading the
              migration from Docker Swarm to EKS and implementing GitOps pipelines with ArgoCD.
              Previously at <span style={{ color: 'var(--k8s-blue-light)' }}>Infinite Computer Solutions</span>,
              I reduced infrastructure provisioning time by 30% and improved deployment efficiency by 35%.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I'm passionate about cloud-native technologies and actively contribute to the community as a
              co-organizer of the Stockholm CNCF group, where I host meetups and speak at events across Scandinavia.
            </p>
          </motion.div>

          {/* Info card */}
          <motion.div
            className="k8s-card space-y-6"
            {...fadeInUp}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--k8s-blue-light)" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Location</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {resumeData.personal.location}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 1 4 3 6 3s6-2 6-3v-5" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Education</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                MSc Communication Systems
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                KTH Royal Institute of Technology
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-teal)" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Focus Areas</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {['Cloud Infrastructure', 'Kubernetes & GitOps', 'Network Security', 'Platform Engineering'].map((area) => (
                  <span key={area} className="tag text-xs">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success-green)" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Community</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Stockholm CNCF Co-organizer
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
