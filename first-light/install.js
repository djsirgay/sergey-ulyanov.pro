(() => {
  'use strict';
  let invitation = null;
  let added = false;
  const display = window.matchMedia('(display-mode: standalone)');
  const installed = () => added || display.matches || navigator.standalone === true;
  const canPrompt = () => !installed() && !!invitation;
  const changed = () => window.dispatchEvent(new Event('breathinstallchange'));

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    invitation = event;
    changed();
  });
  window.addEventListener('appinstalled', () => {
    invitation = null;
    added = true;
    changed();
  });
  display.addEventListener?.('change', changed);

  async function prompt() {
    if (!canPrompt()) return false;
    const current = invitation;
    invitation = null;
    try {
      await current.prompt();
      return (await current.userChoice).outcome === 'accepted';
    } catch {
      return false;
    } finally {
      changed();
    }
  }

  // A registration alone is not proof of a complete shell (e.g. evicted data).
  const active = (async () => {
    try {
      if (!navigator.serviceWorker) return null;
      const workers = navigator.serviceWorker;
      workers.addEventListener('controllerchange', changed);
      const registration = await workers.register('./sw.js', {
        scope: './', updateViaCache: 'none'
      }).catch(() => workers.getRegistration('./'));
      if (!registration || registration.scope !== new URL('./',location.href).href) return null;
      const ready = await workers.ready;
      return ready.scope === registration.scope ? ready : null;
    } catch {
      return null;
    }
  })();

  function offlineReady() {
    return new Promise(resolve => {
      let channel, finished = false;
      function finish(ok) {
        finished = true;
        clearTimeout(timer);
        channel?.port1.close();
        resolve(ok === true);
      }
      const timer = setTimeout(() => finish(false), 6000);
      active.then(registration => {
        if (finished) return;
        if (!registration?.active) return finish(false);
        channel = new MessageChannel();
        channel.port1.onmessage = event => finish(event.data);
        registration.active.postMessage('breath:ready', [channel.port2]);
      }).catch(() => finish(false));
    });
  }
  window.BreathInstall = {canPrompt, prompt, installed, offlineReady};
})();
