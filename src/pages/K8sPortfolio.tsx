import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { buildCluster } from '@/utils/k8sMetaphor';
import type { Namespace } from '@/utils/k8sMetaphor';
import HUD from '@/components/3d/HUD';
import LoadingScreen from '@/components/shared/LoadingScreen';
import { trackNamespaceView, trackPodClick } from '@/utils/analytics';

const ClusterScene = lazy(() => import('@/components/3d/ClusterScene'));

export default function K8sPortfolio() {
  const [cluster] = useState(() => buildCluster());
  const [activeNamespace, setActiveNamespace] = useState<Namespace | null>(null);
  const [selectedPod, setSelectedPod] = useState<{
    podId: string;
    nsId: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for 3D assets
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleNamespaceSelect = useCallback((ns: Namespace | null) => {
    setActiveNamespace(ns);
    if (ns) {
      trackNamespaceView(ns.id);
    }
  }, []);

  const handlePodSelect = useCallback((podId: string, nsId: string) => {
    setSelectedPod({ podId, nsId });
    trackPodClick(nsId, podId);
  }, []);

  const handleResetView = useCallback(() => {
    setActiveNamespace(null);
    setSelectedPod(null);
  }, []);

  const handleClosePod = useCallback(() => {
    setSelectedPod(null);
  }, []);

  // ESC key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPod) {
          setSelectedPod(null);
        } else if (activeNamespace) {
          setActiveNamespace(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPod, activeNamespace]);

  if (isLoading) {
    return <LoadingScreen message="kubectl apply -f cluster.yaml" />;
  }

  return (
    <div className="fixed inset-0">
      {/* 3D Scene */}
      <Suspense fallback={<LoadingScreen message="Loading 3D assets..." />}>
        <ClusterScene
          cluster={cluster}
          activeNamespace={activeNamespace?.id || null}
          onNamespaceSelect={handleNamespaceSelect}
          onPodSelect={handlePodSelect}
        />
      </Suspense>

      {/* HUD Overlay */}
      <HUD
        cluster={cluster}
        activeNamespace={activeNamespace}
        selectedPod={selectedPod}
        onNamespaceSelect={handleNamespaceSelect}
        onResetView={handleResetView}
        onClosePod={handleClosePod}
      />
    </div>
  );
}
