export function trackEvent(eventName: string, props?: Record<string, string | number | boolean>) {
  try {
    if (typeof window !== 'undefined' && (window as any).plausible) {
      (window as any).plausible(eventName, { props });
    }
  } catch {
    // Silently fail - analytics should never break the app
  }
}

export function trackModeSelection(mode: '3d' | 'legacy') {
  trackEvent('Mode Selected', { mode });
}

export function trackPodClick(namespace: string, pod: string) {
  trackEvent('Pod Clicked', { namespace, pod });
}

export function trackNamespaceView(namespace: string) {
  trackEvent('Namespace Viewed', { namespace });
}

export function trackResumeDownload() {
  trackEvent('Resume Downloaded');
}

export function trackExternalLink(destination: string) {
  trackEvent('External Link', { destination });
}
