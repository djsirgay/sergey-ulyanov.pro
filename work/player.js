(() => {
  const players = document.querySelectorAll('.folio-movie video, video[data-click-play]');
  for (const video of players) {
    if (video.closest('.work-player')) continue;
    const frame = document.createElement('div');
    frame.className = 'work-player';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'work-play';
    button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 64 64" width="64" height="64" fill="currentColor">
      <path class="start" d="M25 19 45 32 25 45Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <path class="replay" d="M23 16v11h11M23 27a12 12 0 1 1-2 11" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    video.before(frame);
    frame.append(button, video);

    function sync() {
      const action = video.ended ? 'Replay' : video.currentTime > 0 ? 'Resume' : 'Play';
      button.setAttribute('aria-label', action + ' ' + (video.getAttribute('aria-label') || 'video'));
      button.classList.toggle('is-ended', video.ended);
      if (!video.paused && document.activeElement === button) video.focus({ preventScroll: true });
      button.hidden = !video.paused || Boolean(video.error);
    }

    button.addEventListener('click', () => {
      video.play().catch(() => {
        // Keep the native controls available if playback was blocked or interrupted.
        sync();
      });
    });
    video.addEventListener('play', () => {
      for (const other of players) if (other !== video && !other.paused) other.pause();
      sync();
    });
    for (const type of ['pause', 'ended', 'seeked', 'emptied', 'error']) video.addEventListener(type, sync);
    sync();
  }
})();
