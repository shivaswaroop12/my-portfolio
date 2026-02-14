import { motion } from 'framer-motion';

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message = 'Initializing cluster...' }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[var(--bg-primary)] z-50">
      {/* Spinning hexagons */}
      <div className="relative w-24 h-24 mb-8">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 rounded-sm"
            style={{
              backgroundColor: 'var(--k8s-blue)',
              left: `${50 + 35 * Math.cos((i * Math.PI) / 3 - Math.PI / 2)}%`,
              top: `${50 + 35 * Math.sin((i * Math.PI) / 3 - Math.PI / 2)}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
              rotate: [0, 60, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
        <motion.div
          className="absolute w-5 h-5 rounded-sm left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ backgroundColor: 'var(--k8s-blue)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Terminal text */}
      <motion.div
        className="font-mono text-sm"
        style={{ color: 'var(--text-secondary)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span style={{ color: 'var(--accent-teal)' }}>$ </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {message}
        </motion.span>
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          _
        </motion.span>
      </motion.div>
    </div>
  );
}
