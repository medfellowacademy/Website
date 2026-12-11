'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { analytics } from '@/lib/analytics';

/**
 * Mounts once in the root layout.
 * Wires up scroll-depth tracking automatically — no per-component setup needed.
 */
export default function AnalyticsProvider() {
  useEffect(() => {
    analytics.initScrollDepth();
    return () => analytics.destroyScrollDepth();
  }, []);

  // Meta Pixel: the base code fires PageView on first load; fire it again on client-side route changes.
  const pathname = usePathname();
  const firstLoad = useRef(true);
  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === 'function') fbq('track', 'PageView');
  }, [pathname]);

  return null;
}
