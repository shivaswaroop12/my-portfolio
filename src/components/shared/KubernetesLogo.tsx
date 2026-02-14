import { motion } from 'framer-motion';

interface KubernetesLogoProps {
  size?: number;
  animate?: boolean;
  className?: string;
}

export default function KubernetesLogo({
  size = 80,
  animate = true,
  className = '',
}: KubernetesLogoProps) {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.5, ease: 'easeInOut' },
    },
  };

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 722 702"
      width={size}
      height={size}
      className={className}
      initial={animate ? { rotate: -10, scale: 0.8, opacity: 0 } : undefined}
      animate={animate ? { rotate: 0, scale: 1, opacity: 1 } : undefined}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <motion.path
        d="M358.986 1.406c-10.237.2-20.17 4.214-27.7 11.744L51.07 233.362C35.7 248.2 35.116 273.1 49.953 288.47l220.21 228.216c14.838 15.37 39.097 15.953 54.467 1.115L604.844 297.59c15.37-14.838 15.954-39.098 1.116-54.467L385.75 14.906c-7.685-7.96-17.452-12.696-26.764-13.5z"
        fill="none"
        stroke="var(--k8s-blue)"
        strokeWidth="16"
        variants={animate ? pathVariants : undefined}
        initial={animate ? 'hidden' : undefined}
        animate={animate ? 'visible' : undefined}
      />
      <motion.g
        fill="var(--k8s-blue)"
        initial={animate ? { opacity: 0, scale: 0.5 } : undefined}
        animate={animate ? { opacity: 1, scale: 1 } : undefined}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {/* K8s wheel spokes simplified */}
        <circle cx="361" cy="170" r="18" />
        <circle cx="450" cy="250" r="18" />
        <circle cx="450" cy="380" r="18" />
        <circle cx="361" cy="460" r="18" />
        <circle cx="272" cy="380" r="18" />
        <circle cx="272" cy="250" r="18" />
        {/* Center circle */}
        <circle cx="361" cy="315" r="30" />
      </motion.g>
    </motion.svg>
  );
}
