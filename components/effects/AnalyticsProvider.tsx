'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { analytics } from '@/lib/analytics';
import { trackPixel } from '@/lib/meta-pixel';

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
    trackPixel('PageView');
  }, [pathname]);

  // Meta Pixel: count clicks on any WhatsApp link as Contact (WhatsAppWidget fires its own).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href*="wa.me/"]')) trackPixel('Contact');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
