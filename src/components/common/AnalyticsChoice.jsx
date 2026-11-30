import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { analyticsChoice, saveAnalyticsChoice, trackPage } from '../../utils/analytics';

export default function AnalyticsChoice() {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState(analyticsChoice);
  const [open, setOpen] = useState(!choice);
  const [error, setError] = useState(false);
  useEffect(() => { if (choice === 'granted') trackPage(pathname); }, [choice, pathname]);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('aloha-cookie-settings', show);
    return () => window.removeEventListener('aloha-cookie-settings', show);
  }, []);
  function choose(value) {
    if (!saveAnalyticsChoice(value)) { setError(true); return; }
    setChoice(value);
    setOpen(false);
    setError(false);
  }
  if (!open) return null;
  return (
    <aside className="analytics-choice" aria-label="Analytics preferences">
      <div><strong>A little insight helps us improve.</strong><p>Allow optional Google Analytics cookies to help us understand page visits and enquiries. <Link to="/privacy-policy/">Privacy policy</Link></p></div>
      <div className="analytics-choice-actions">
        <button type="button" onClick={() => choose('denied')}>Essential only</button>
        <button type="button" onClick={() => choose('granted')}>Allow analytics</button>
        {choice && <button type="button" onClick={() => setOpen(false)}>Close</button>}
      </div>
      {error && <p role="alert">Your browser couldn’t save this choice. Analytics will remain off.</p>}
    </aside>
  );
}
