import { motion } from 'framer-motion';
import resumeData from '@/data/resume.json';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

export default function CommunitySection() {
  const speakers = resumeData.community.filter((c) => c.type === 'speaker');
  const organizer = resumeData.community.find((c) => c.type === 'organizer');

  return (
    <section
      id="community"
      className="py-24"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Community & Speaking</span>
          </h2>
          <p className="text-sm font-mono mb-12" style={{ color: 'var(--text-muted)' }}>
            kubectl get services -n community
          </p>
        </motion.div>

        {/* Organizer role */}
        {organizer && (
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-10"
          >
            <div
              className="k8s-card gradient-border relative overflow-hidden"
              style={{ padding: '2rem' }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: 'var(--success-green)',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded-full mb-2 inline-block"
                    style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: 'var(--success-green)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                    }}
                  >
                    LoadBalancer
                  </span>
                  <h3
                    className="text-xl font-bold mt-1"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {organizer.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    {organizer.organization}
                  </p>
                  <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
                    {organizer.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Speaking events */}
        <div className="grid md:grid-cols-3 gap-6">
          {speakers.map((event, index) => (
            <motion.div
              key={event.id}
              {...fadeInUp}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              className="k8s-card"
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: 'rgba(139, 92, 246, 0.15)',
                    color: 'var(--accent-purple)',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="23" />
                    <line x1="8" y1="23" x2="16" y2="23" />
                  </svg>
                </div>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(139, 92, 246, 0.1)',
                    color: 'var(--accent-purple)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                  }}
                >
                  NodePort
                </span>
              </div>

              <h4 className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                {event.title}
              </h4>
              <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                {event.organization}
              </p>
              {'date' in event && (
                <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  {event.date}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
