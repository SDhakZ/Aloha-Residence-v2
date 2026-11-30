// Retain the v2 SDK across route changes; each form owns its widget instance.
let sdkPromise;
export function loadContactCaptcha() {
  if (sdkPromise) return sdkPromise;
  sdkPromise = new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) { resolve(window.grecaptcha); return; }
    let script = document.getElementById('aloha-recaptcha');
    const timer = setTimeout(() => {
      if (!window.grecaptcha?.render) script?.remove();
      reject(new Error('Verification timed out'));
    }, 15000);
    window.alohaCaptchaLoaded = () => {
      clearTimeout(timer);
      if (window.grecaptcha?.render) resolve(window.grecaptcha);
      else reject(new Error('Verification unavailable'));
    };
    if (!script) {
      script = document.createElement('script');
      script.id = 'aloha-recaptcha';
      script.src = 'https://www.google.com/recaptcha/api.js?onload=alohaCaptchaLoaded&render=explicit';
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        clearTimeout(timer);
        script.remove();
        reject(new Error('Verification could not load'));
      };
      document.head.appendChild(script);
    }
  }).catch(error => { sdkPromise = undefined; throw error; });
  return sdkPromise;
}
