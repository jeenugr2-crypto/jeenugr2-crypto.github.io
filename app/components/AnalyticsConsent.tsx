'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const measurementId = 'G-4B7V4K55RM';
const choiceKey = 'pragyan-analytics-choice';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadAnalytics() {
  if (typeof window === 'undefined') return;
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    send_page_view: false,
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(tag);
}

export function AnalyticsConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<string | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    let saved = window.localStorage.getItem(choiceKey);
    const hasSavedChoice = saved === 'accepted' || saved === 'rejected';
    if (!hasSavedChoice) {
      saved = 'accepted';
      window.localStorage.setItem(choiceKey, saved);
    }
    setChoice(saved);
    if (saved === 'accepted') loadAnalytics();

    const openSettings = () => setShowBanner(true);
    window.addEventListener('pragyan:analytics-settings', openSettings);
    return () => window.removeEventListener('pragyan:analytics-settings', openSettings);
  }, []);

  useEffect(() => {
    if (choice !== 'accepted') return;
    loadAnalytics();
    window.gtag?.('event', 'page_view', {
      page_location: window.location.href,
      page_title: document.title,
      page_path: pathname,
    });
  }, [choice, pathname]);

  function choose(value: 'accepted' | 'rejected') {
    window.localStorage.setItem(choiceKey, value);
    setChoice(value);
    setShowBanner(false);
    if (value === 'accepted') loadAnalytics();
    else window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  }

  if (!showBanner) return null;

  return <aside className="analytics-notice" aria-label="Analytics choice">
    <p>Google Analytics is on by default to help us understand site visits. You can turn it off now or change your choice later in the privacy settings. We do not use it for advertising.</p>
    <div className="analytics-notice__actions">
      <button type="button" onClick={() => choose('accepted')}>Keep analytics on</button>
      <button type="button" className="analytics-notice__secondary" onClick={() => choose('rejected')}>Turn analytics off</button>
    </div>
  </aside>;
}

export function AnalyticsSettingsButton() {
  return <button className="analytics-settings" type="button" onClick={() => window.dispatchEvent(new Event('pragyan:analytics-settings'))}>Change analytics choice</button>;
}
