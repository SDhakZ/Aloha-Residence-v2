import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { loadContactCaptcha } from '../../utils/contactCaptcha';

export default function ContactCaptcha({ ref, onVerified }) {
  const container = useRef(null);
  const widget = useRef(null);
  const valid = useRef(false);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('Loading verification…');
  const [failed, setFailed] = useState(false);
  useImperativeHandle(ref, () => ({
    getToken: () => !valid.current || widget.current === null ? '' : window.grecaptcha?.getResponse(widget.current) || '',
    reset: () => { valid.current = false; if (widget.current !== null) window.grecaptcha?.reset(widget.current); },
  }), []);
  useEffect(() => {
    let active = true;
    const element = container.current;
    loadContactCaptcha().then(sdk => {
      if (!active) return;
      const key = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;
      if (!key) throw new Error('Verification is not configured');
      widget.current = sdk.render(element, {
        sitekey: key,
        size: matchMedia('(max-width: 359px)').matches ? 'compact' : 'normal',
        callback: () => { if (active) { valid.current = true; setStatus(''); setFailed(false); onVerified(); } },
        'expired-callback': () => { valid.current = false; if (active) setStatus('Verification expired. Please complete the checkbox again.'); },
        'error-callback': () => { valid.current = false; if (active) { setStatus('Verification couldn’t load. Retry or email us directly.'); setFailed(true); } },
      });
      setStatus('');
    }).catch(() => {
      if (active) { setStatus('Verification couldn’t load. Retry or email us directly.'); setFailed(true); }
    });
    return () => {
      active = false;
      valid.current = false;
      if (widget.current !== null) {
        try { window.grecaptcha?.reset(widget.current); } catch { /* Already removed by the SDK. */ }
      }
      widget.current = null;
      element.replaceChildren();
    };
  }, [attempt, onVerified]);
  return <div>
    <div key={attempt} ref={container} />
    {status && <p role={failed ? 'alert' : 'status'} className="text-sm text-body">{status}</p>}
    {failed && <button type="button" className="site-text-link" onClick={() => { setStatus('Loading verification…'); setFailed(false); setAttempt(value => value + 1); }}>Retry verification</button>}
  </div>;
}
