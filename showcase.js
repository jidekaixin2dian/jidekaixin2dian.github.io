'use strict';
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fps = document.querySelector('.fps');
  const smile = document.querySelector('.smile');
  const orbit = document.querySelector('.orbit');
  const clip = orbit.querySelector('video');
  const play = orbit.querySelector('button');
  const connection = navigator.connection;

  // Each optical plate is an independent render of the same lit model.
  // Its movement is coupled to the natural scroll, including reverse scrolling.
  let visible = false;
  let frame;
  function separate() {
    frame = null;
    if (!visible || reduced.matches) return;
    const r = fps.getBoundingClientRect();
    const t = (r.top + r.height / 2) / innerHeight - .48;
    fps.style.setProperty('--spread', Math.min(1, Math.max(0, Math.abs(t) * 1.65)).toFixed(3));
  }
  function requestFrame() {
    if (!frame && visible && !reduced.matches) frame = requestAnimationFrame(separate);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      requestFrame();
    }).observe(fps);
    window.addEventListener('scroll',requestFrame,{passive:true});
    window.addEventListener('resize',requestFrame);
  }
  smile.addEventListener('click', () => {
    smile.setAttribute('aria-pressed', String(smile.getAttribute('aria-pressed') !== 'true'));
  });

  // Only fetch the close-up near its actual viewing position. The primary still
  // and the two navigation links work even if playback is blocked.
  let attempted = false;
  function updateControl() {
    const playing = !clip.paused && !clip.ended;
    const label = playing ? '暂停三叶结特写' : clip.ended ? '重播三叶结特写' : '播放三叶结特写';
    play.setAttribute('aria-label',label);
    play.title = label;
    play.querySelector('path').setAttribute('d',playing
      ? 'M6 5H10V19H6ZM14 5H18V19H14Z'
      : 'M7 4.8v14.4L19 12Z');
  }
  function start() {
    attempted = true;
    if (!clip.getAttribute('src')) clip.src = clip.dataset.src;
    clip.play().catch(updateControl);
  }
  play.addEventListener('click', () => {
    if (clip.paused || clip.ended) start();
    else clip.pause();
  });
  clip.addEventListener('playing', () => {
    orbit.classList.add('playing');
    updateControl();
  });
  clip.addEventListener('pause', updateControl);
  clip.addEventListener('ended', () => {
    orbit.classList.remove('playing');
    updateControl();
  });
  clip.addEventListener('error', () => {
    orbit.classList.remove('playing');
    play.hidden = true;
  });
  if (clip.canPlayType('video/mp4')) {
    play.hidden = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= .54 && !attempted && !reduced.matches &&
            !connection?.saveData && !document.hidden) start();
        if (!entry.isIntersecting && !clip.paused) clip.pause();
      }, {threshold:[0,.54]}).observe(orbit);
    }
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      clip.pause();
      fps.style.removeProperty('--spread');
    } else requestFrame();
  });
})();
