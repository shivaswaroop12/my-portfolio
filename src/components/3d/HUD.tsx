import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { K8sCluster, Namespace, Deployment, Pod } from '@/utils/k8sMetaphor';
import { getStatusColor } from '@/utils/k8sMetaphor';

interface HUDProps {
  cluster: K8sCluster;
  activeNamespace: Namespace | null;
  selectedPod: { podId: string; nsId: string } | null;
  onNamespaceSelect: (ns: Namespace | null) => void;
  onResetView: () => void;
  onClosePod: () => void;
}

export default function HUD({
  cluster,
  activeNamespace,
  selectedPod,
  onNamespaceSelect,
  onResetView,
  onClosePod,
}: HUDProps) {
  // Find selected pod details
  let selectedPodData: Pod | null = null;
  let selectedDeployment: Deployment | null = null;
  if (selectedPod) {
    const ns = cluster.namespaces.find((n) => n.id === selectedPod.nsId);
    if (ns?.deployments) {
      for (const dep of ns.deployments) {
        const pod = dep.pods.find((p) => p.id === selectedPod.podId);
        if (pod) {
          selectedPodData = pod;
          selectedDeployment = dep;
          break;
        }
      }
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Top-left: Cluster Info */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-6 left-6 pointer-events-auto"
      >
        <div
          className="rounded-xl p-4 min-w-[240px]"
          style={{
            background: 'rgba(10, 14, 39, 0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(50, 108, 229, 0.2)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#326CE5" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            <span className="text-sm font-bold text-white">
              Cluster: {cluster.name}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-xs" style={{ color: '#10B981' }}>
              {cluster.status}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-lg font-bold" style={{ color: '#5A8FFF' }}>
                {cluster.namespaces.length}
              </div>
              <div className="text-[10px]" style={{ color: '#94A3B8' }}>
                Namespaces
              </div>
            </div>
            <div>
              <div className="text-lg font-bold" style={{ color: '#00D9C0' }}>
                {cluster.totalDeployments}
              </div>
              <div className="text-[10px]" style={{ color: '#94A3B8' }}>
                Deployments
              </div>
            </div>
            <div>
              <div className="text-lg font-bold" style={{ color: '#8B5CF6' }}>
                {cluster.totalPods}
              </div>
              <div className="text-[10px]" style={{ color: '#94A3B8' }}>
                Pods
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top-right: Navigation */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute top-6 right-6 pointer-events-auto flex gap-2"
      >
        <Link
          to="/"
          className="px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2"
          style={{
            background: 'rgba(10, 14, 39, 0.85)',
            border: '1px solid rgba(50, 108, 229, 0.2)',
            color: '#94A3B8',
            backdropFilter: 'blur(20px)',
          }}
          onClick={() => {
            localStorage.removeItem('portfolio-mode');
            localStorage.removeItem('portfolio-remember');
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Home
        </Link>
        <Link
          to="/legacy"
          className="px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2"
          style={{
            background: 'rgba(10, 14, 39, 0.85)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            color: '#8B5CF6',
            backdropFilter: 'blur(20px)',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          Classic View
        </Link>
      </motion.div>

      {/* Bottom-left: Controls */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-6 left-6 pointer-events-auto"
      >
        <div className="flex gap-2">
          <button
            onClick={onResetView}
            className="px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 hover:bg-white/5"
            style={{
              background: 'rgba(10, 14, 39, 0.85)',
              border: '1px solid rgba(50, 108, 229, 0.2)',
              color: '#94A3B8',
              backdropFilter: 'blur(20px)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            Reset View
          </button>
        </div>
      </motion.div>

      {/* Bottom-right: Namespace quick nav */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 right-6 pointer-events-auto"
      >
        <div
          className="rounded-xl p-3"
          style={{
            background: 'rgba(10, 14, 39, 0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(50, 108, 229, 0.2)',
          }}
        >
          <p className="text-[10px] font-mono mb-2" style={{ color: '#64748B' }}>
            NAMESPACES
          </p>
          <div className="flex flex-col gap-1.5">
            {cluster.namespaces.map((ns) => (
              <button
                key={ns.id}
                onClick={() => onNamespaceSelect(ns)}
                className="flex items-center gap-2 px-2 py-1.5 rounded-md text-left transition-all hover:bg-white/5 text-xs"
                style={{
                  color:
                    activeNamespace?.id === ns.id
                      ? ns.color
                      : '#94A3B8',
                  background:
                    activeNamespace?.id === ns.id
                      ? `${ns.color}15`
                      : 'transparent',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: ns.color }}
                />
                <span className="truncate max-w-[120px]">{ns.displayName}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Pod Detail Modal */}
      <AnimatePresence>
        {selectedPodData && selectedDeployment && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-auto"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50"
              onClick={onClosePod}
            />

            {/* Modal */}
            <motion.div
              initial={{ y: 30 }}
              animate={{ y: 0 }}
              exit={{ y: 30 }}
              className="relative w-full max-w-lg mx-4 rounded-2xl p-6"
              style={{
                background: 'rgba(10, 14, 39, 0.95)',
                border: '1px solid rgba(50, 108, 229, 0.3)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 60px rgba(50, 108, 229, 0.15)',
              }}
            >
              {/* Close button */}
              <button
                onClick={onClosePod}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 transition-all"
                style={{ color: '#94A3B8' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Status badge */}
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    background: getStatusColor(selectedPodData.status),
                    boxShadow: `0 0 8px ${getStatusColor(selectedPodData.status)}`,
                  }}
                />
                <span
                  className="text-xs font-mono"
                  style={{ color: getStatusColor(selectedPodData.status) }}
                >
                  {selectedPodData.status}
                </span>
                <span className="text-xs font-mono" style={{ color: '#64748B' }}>
                  · pod/{selectedPodData.id}
                </span>
              </div>

              {/* Pod label */}
              <h3 className="text-xl font-bold text-white mb-2">
                {selectedPodData.label}
              </h3>

              {/* Deployment info */}
              <p className="text-sm mb-4" style={{ color: '#5A8FFF' }}>
                Deployment: {selectedDeployment.displayName}
              </p>

              {selectedDeployment.period && (
                <p className="text-xs font-mono mb-4" style={{ color: '#94A3B8' }}>
                  {selectedDeployment.period}
                </p>
              )}

              {selectedDeployment.description && (
                <p className="text-sm mb-4" style={{ color: '#94A3B8' }}>
                  {selectedDeployment.description}
                </p>
              )}

              {/* Tech stack */}
              {selectedPodData.techStack && (
                <div className="mb-4">
                  <p className="text-xs font-mono mb-2" style={{ color: '#64748B' }}>
                    TECH STACK
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPodData.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: 'rgba(50, 108, 229, 0.1)',
                          border: '1px solid rgba(50, 108, 229, 0.3)',
                          color: '#5A8FFF',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Metrics */}
              {selectedDeployment.metrics && (
                <div
                  className="p-3 rounded-lg"
                  style={{
                    background: 'rgba(0, 217, 192, 0.05)',
                    border: '1px solid rgba(0, 217, 192, 0.2)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00D9C0" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-xs font-semibold" style={{ color: '#00D9C0' }}>
                      {selectedDeployment.metrics.label}
                    </span>
                  </div>
                </div>
              )}

              {/* Keyboard hint */}
              <p className="text-[10px] font-mono mt-4 text-center" style={{ color: '#475569' }}>
                Press ESC or click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard shortcut hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <p className="text-[10px] font-mono" style={{ color: '#475569' }}>
          Scroll to zoom · Drag to rotate · Click namespace or pod to inspect
        </p>
      </motion.div>
    </div>
  );
}
