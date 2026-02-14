import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import KubernetesLogo from '@/components/shared/KubernetesLogo';
import ParticleBackground from '@/components/shared/ParticleBackground';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { trackModeSelection } from '@/utils/analytics';

type Phase = 'boot' | 'choice';

export default function SplashScreen() {
  const navigate = useNavigate();
  const webglSupported = useWebGLSupport();
  const [phase, setPhase] = useState<Phase>('boot');
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [progressWidth, setProgressWidth] = useState(0);
  const [rememberChoice, setRememberChoice] = useState(() => {
    return localStorage.getItem('portfolio-remember') === 'true';
  });

  // Check for saved preference
  useEffect(() => {
    const savedMode = localStorage.getItem('portfolio-mode');
    const remember = localStorage.getItem('portfolio-remember') === 'true';
    if (savedMode && remember) {
      navigate(savedMode === '3d' ? '/cluster' : '/legacy', { replace: true });
    }
  }, [navigate]);

  // Boot animation
  useEffect(() => {
    const lines = [
      '> kubectl cluster-info',
      'Kubernetes control plane is running at https://shivu.io',
      '> kubectl get namespaces',
      'NAME                    STATUS   AGE',
      'professional-experience Active   3y',
      'education               Active   8y',
      'projects                Active   4y',
      'skills                  Active   3y',
      'community               Active   2y',
      '',
      '> All systems operational. Cluster ready.',
    ];

    let lineIndex = 0;
    let cleared = false;
    const timer = setInterval(() => {
      if (cleared) return;
      if (lineIndex < lines.length) {
        const currentLine = lines[lineIndex];
        setBootLines((prev) => [...prev, currentLine]);
        setProgressWidth(((lineIndex + 1) / lines.length) * 100);
        lineIndex++;
      } else {
        clearInterval(timer);
        cleared = true;
        setTimeout(() => setPhase('choice'), 600);
      }
    }, 180);

    return () => {
      clearInterval(timer);
      cleared = true;
    };
  }, []);

  const handleModeSelect = useCallback(
    (mode: '3d' | 'legacy') => {
      if (rememberChoice) {
        localStorage.setItem('portfolio-mode', mode);
        localStorage.setItem('portfolio-remember', 'true');
      }
      trackModeSelection(mode);
      navigate(mode === '3d' ? '/cluster' : '/legacy');
    },
    [navigate, rememberChoice]
  );

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <ParticleBackground particleCount={40} />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <AnimatePresence mode="wait">
          {phase === 'boot' && (
            <motion.div
              key="boot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl"
            >
              {/* K8s Logo */}
              <div className="flex justify-center mb-8">
                <KubernetesLogo size={80} animate />
              </div>

              {/* Terminal */}
              <div
                className="rounded-xl overflow-hidden border"
                style={{
                  background: 'rgba(10, 14, 39, 0.9)',
                  borderColor: 'var(--border-color)',
                }}
              >
                {/* Terminal header */}
                <div
                  className="flex items-center gap-2 px-4 py-3 border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span
                    className="text-xs font-mono ml-2"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    kubectl — cluster-init
                  </span>
                </div>

                {/* Terminal body */}
                <div className="p-4 h-64 overflow-hidden font-mono text-sm">
                  {bootLines.map((line, i) => {
                    const text = line ?? '';
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                        className="leading-relaxed"
                        style={{
                          color: text.startsWith('>')
                            ? 'var(--accent-teal)'
                            : text.startsWith('NAME')
                            ? 'var(--k8s-blue-light)'
                            : 'var(--text-secondary)',
                        }}
                      >
                        {text || '\u00A0'}
                      </motion.div>
                    );
                  })}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    style={{ color: 'var(--accent-teal)' }}
                  >
                    █
                  </motion.span>
                </div>

                {/* Progress bar */}
                <div className="px-4 pb-4">
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ background: 'var(--bg-secondary)' }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, var(--k8s-blue), var(--accent-teal))',
                      }}
                      animate={{ width: `${progressWidth}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === 'choice' && (
            <motion.div
              key="choice"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full max-w-4xl"
            >
              {/* Title */}
              <div className="text-center mb-12">
                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  <KubernetesLogo size={60} animate={false} />
                </motion.div>
                <motion.h1
                  className="text-4xl md:text-5xl font-bold mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="gradient-text">Shivaswaroop N K</span>
                </motion.h1>
                <motion.p
                  className="text-lg font-mono"
                  style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Cloud-Native Engineer · Kubernetes Specialist · KTH Student
                </motion.p>
              </div>

              {/* Mode Cards */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* 3D Mode */}
                <motion.button
                  onClick={() => handleModeSelect('3d')}
                  className="group relative text-left rounded-2xl p-8 border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--k8s-blue)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                  }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{
                    y: -8,
                    boxShadow: '0 0 40px rgba(50, 108, 229, 0.3)',
                    borderColor: 'var(--k8s-blue)',
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={!webglSupported}
                  aria-label="Enter Interactive 3D Cluster mode"
                >
                  {/* Recommended badge */}
                  {webglSupported && (
                    <div
                      className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: 'linear-gradient(135deg, var(--k8s-blue), var(--accent-teal))',
                        color: 'white',
                      }}
                    >
                      Recommended
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, rgba(50, 108, 229, 0.2), rgba(0, 217, 192, 0.2))',
                      boxShadow: 'var(--glow-blue)',
                    }}
                  >
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--k8s-blue-light)"
                      strokeWidth="1.5"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  </div>

                  <h2
                    className="text-2xl font-bold mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Interactive Cluster
                  </h2>
                  <p
                    className="mb-4"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Explore my experience as a living Kubernetes cluster in 3D
                    space. Navigate namespaces, inspect pods, and discover the
                    infrastructure behind my career.
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="tag">
                      <span
                        className="w-1.5 h-1.5 rounded-full mr-1.5"
                        style={{ background: 'var(--success-green)' }}
                      />
                      WebGL {webglSupported ? 'Ready' : 'Not Supported'}
                    </span>
                    <span className="tag">3D Interactive</span>
                    <span className="tag">Desktop Optimized</span>
                  </div>
                </motion.button>

                {/* Legacy Mode */}
                <motion.button
                  onClick={() => handleModeSelect('legacy')}
                  className="group relative text-left rounded-2xl p-8 border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--k8s-blue)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                  }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{
                    y: -8,
                    boxShadow: '0 0 40px rgba(139, 92, 246, 0.3)',
                    borderColor: 'var(--accent-purple)',
                  }}
                  whileTap={{ scale: 0.98 }}
                  aria-label="Enter Classic Portfolio mode"
                >
                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:shadow-lg"
                    style={{
                      background: 'rgba(139, 92, 246, 0.15)',
                      boxShadow: 'var(--glow-purple)',
                    }}
                  >
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--accent-purple)"
                      strokeWidth="1.5"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>

                  <h2
                    className="text-2xl font-bold mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Classic Portfolio
                  </h2>
                  <p
                    className="mb-4"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Traditional portfolio with beautiful animations, clean
                    typography, and all my experience presented in a
                    responsive, accessible format.
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="tag">Accessible</span>
                    <span className="tag">Mobile-Friendly</span>
                    <span className="tag">Fast</span>
                  </div>
                </motion.button>
              </div>

              {/* Remember choice */}
              <motion.div
                className="flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberChoice}
                      onChange={(e) => {
                        setRememberChoice(e.target.checked);
                        if (!e.target.checked) {
                          localStorage.removeItem('portfolio-mode');
                          localStorage.removeItem('portfolio-remember');
                        }
                      }}
                      className="sr-only peer"
                    />
                    <div
                      className="w-5 h-5 rounded border-2 transition-all peer-checked:border-[var(--k8s-blue)] peer-checked:bg-[var(--k8s-blue)] peer-focus:ring-2 peer-focus:ring-[var(--k8s-blue)]/50 flex items-center justify-center"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      {rememberChoice && (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span
                    className="text-sm"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Remember my choice
                  </span>
                </label>
              </motion.div>

              {/* Keyboard hint */}
              <motion.p
                className="text-center mt-4 text-xs font-mono"
                style={{ color: 'var(--text-muted)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
              >
                Navigate with Tab + Enter · Press 1 or 2 to quick-select
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
