// WEM Demo JS (formal pedagogical comments)
// This script implements the WEM activation API and illustrative effects.
// The effects are non‑normative and serve to demonstrate categories of savings.
//
// Components included:
// 1) Motion reduction: stops a CSS animation when Eco‑Mode is ON
// 2) Image quality swap: lowers resolution to reduce transferred bytes
// 3) Video autoplay pause: suspends media playback in Eco‑Mode
// 4) Network polling stop: halts a simulated polling loop
// 5) Persistence: remembers the user's choice in localStorage
//
// Spec references (v0.1):
// - Discovery: <meta name="web-eco-mode" content="supported; v=0.1">
// - Activation API: window.enableWebEcoMode / window.disableWebEcoMode
// - Constraints: must not remove essential content; must maintain WCAG 2.1 AA

(function(){
  // ----- References to DOM and state ----------------------------------------
  const root = document.documentElement;
  const toggleBtn = document.getElementById('toggleBtn');
  const statusBadge = document.getElementById('statusBadge');
  const img = document.getElementById('demoImg');
  const imgQual = document.getElementById('imgQual');
  const video = document.getElementById('demoVideo');
  const videoStatus = document.getElementById('videoStatus');
  const logEl = document.getElementById('log');
  const pollStatus = document.getElementById('pollStatus');

  let wemOn = false;
  let pollingInterval = null;

  // ----- Utility: logging to the demo panel ---------------------------------
  function logLine(s){
    const t = new Date().toLocaleTimeString();
    logEl.textContent += `[${t}] ${s}\n`;
    logEl.scrollTop = logEl.scrollHeight;
  }

  // ----- Polling simulation --------------------------------------------------
  function startPolling(){
    if (pollingInterval) return;
    pollingInterval = setInterval(()=>{
      // This emulates a periodic network call which would consume
      // bandwidth and CPU both on client and server over time.
      logLine('GET /status (simulated)');
    }, 2000);
    pollStatus.textContent = 'Polling: On';
  }
  function stopPolling(){
    if (pollingInterval){
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
    pollStatus.textContent = 'Polling: Off';
  }

  // ----- Image quality management -------------------------------------------
  function setImageQuality(low){
    // In practice, implementers would select an appropriate lower‑resolution
    // or more compressed variant. Here we toggle between two SVG placeholders.
    img.src = low ? img.dataset.srcLow : img.dataset.srcHigh;
    imgQual.textContent = 'Image: ' + (low ? 'Low‑res' : 'High‑res');
  }

  // ----- Video autoplay management ------------------------------------------
  function playVideo(){
    // Attempt to start playback; browsers may prevent autoplay in some cases.
    videoStatus.textContent = 'Video: Playing';
    if (typeof video.play === 'function'){
      video.play().catch(()=>{/* Autoplay may be blocked; status badge remains illustrative. */});
    }
  }
  function pauseVideo(){
    if (typeof video.pause === 'function') video.pause();
    videoStatus.textContent = 'Video: Paused';
  }

  // ----- WEM Activation API (Spec v0.1) -------------------------------------
  window.enableWebEcoMode = function(){
    if (wemOn) return;
    wemOn = true;
    root.classList.add('wem-on');

    // Illustrative effects (non‑normative, for demonstration only):
    setImageQuality(true);  // swap to low‑res images
    pauseVideo();           // pause autoplay media
    stopPolling();          // stop simulated network polling

    localStorage.setItem('wem','on');
    statusBadge.textContent = 'Status: On';
    toggleBtn.textContent = 'Disable Eco‑Mode';
    logLine('Eco‑Mode enabled');
  };

  window.disableWebEcoMode = function(){
    if (!wemOn) return;
    wemOn = false;
    root.classList.remove('wem-on');

    // Revert demo effects to default (non‑Eco) state:
    setImageQuality(false); // use high‑res images
    playVideo();            // resume autoplay
    startPolling();         // resume simulated polling

    localStorage.setItem('wem','off');
    statusBadge.textContent = 'Status: Off';
    toggleBtn.textContent = 'Enable Eco‑Mode';
    logLine('Eco‑Mode disabled');
  };

  // ----- UI wiring -----------------------------------------------------------
  toggleBtn.addEventListener('click', ()=> wemOn ? disableWebEcoMode() : enableWebEcoMode());

  // ----- Boot sequence -------------------------------------------------------
  (function boot(){
    // Initial conditions when Eco‑Mode is OFF:
    setImageQuality(false);
    playVideo();
    startPolling();

    // Apply stored preference if available and supported:
    if (localStorage.getItem('wem') === 'on'){
      enableWebEcoMode();
    }

    // Optional: note OS hints (reduced motion). No automatic activation here.
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) logLine('Hint: OS prefers reduced motion.');

    logLine('Demo initialized.');
  })();
})();
