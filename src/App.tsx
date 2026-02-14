import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoadingScreen from '@/components/shared/LoadingScreen';

const SplashScreen = lazy(() => import('@/pages/SplashScreen'));
const K8sPortfolio = lazy(() => import('@/pages/K8sPortfolio'));
const LegacyPortfolio = lazy(() => import('@/pages/LegacyPortfolio'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/cluster" element={<K8sPortfolio />} />
          <Route path="/legacy" element={<LegacyPortfolio />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
