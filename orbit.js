'use strict';
(() => {
  // Four one-second filmstrips from the same 3D render. No video decoder,
  // autoplay permission or keyframe seeking is needed on a phone.
  const sources = ['./images/orbit-1.webp','./images/orbit-2.webp',
                   './images/orbit-3.webp','./images/orbit-4.webp'];
  const orbit = document.querySelector('.orbit');
  const button = orbit.querySelector('.play');
  const hint = orbit.querySelector('#orbit-hint');
  const progress = button.querySelector('circle');
  const context = orbit.querySelector('canvas').getContext('2d', { alpha: false });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = navigator.connection?.saveData;
  const size = 512, fps = 24, frames = fps * sources.length;
  let index = 0, playing = false, tried = false, timer = 0, wanted = false;
  let drag, ignoreClick = false, lastFrame = -1, startTime = 0;
  let strips, loading;
  const instructions = '轻点播放，左右拖动旋转';

  function load() {
    if (!loading) {
      loading = Promise.all(sources.map(async src => {
        const image = new Image();
        image.src = src;
        await image.decode();
        return image;
      })).then(images => {
        strips = images;
        return true;
      }).catch(() => {
        loading = null;
        return false;
      });
    }
    return loading;
  }

  function render(step) {
    index = ((step % frames) + frames) % frames;
    const frame = Math.floor(index);
    if (!strips || frame === lastFrame) return;
    lastFrame = frame;
    const strip = Math.floor(frame / fps), cell = frame % fps;
    context.drawImage(strips[strip], cell % 6 * size, Math.floor(cell / 6) * size,
                      size, size, 0, 0, size, size);
    orbit.classList.toggle('show-frame',frame > 0);
    progress.style.strokeDashoffset = 1 - frame / frames;
  }
  function setPlaying(state) {
    playing = state;
    cancelAnimationFrame(timer);
    button.setAttribute('aria-label', state ? '暂停三叶结特写' : '播放三叶结特写');
    button.querySelector('path').setAttribute('d',state ? 'M6 5H10V19H6ZM14 5H18V19H14Z' : 'M7 4.8v14.4L19 12Z');
  }
  function tick(now) {
    if (!playing) return;
    const next = Math.max(0,now-startTime)*fps/1000;
    if (next >= frames) {
      render(0);
      stop();
      return;
    }
    render(next);
    timer = requestAnimationFrame(tick);
  }
  function stop() {
    wanted = false;
    if (orbit.classList.contains('loading')) {
      orbit.classList.remove('loading', 'failed');
      hint.textContent = instructions;
    }
    setPlaying(false);
  }
  async function start() {
    tried = wanted = true;
    orbit.classList.remove('failed');
    orbit.classList.toggle('loading', !strips);
    hint.textContent = strips ? instructions : '正在加载动画…';
    const loaded = await load();
    if (!wanted) return;
    orbit.classList.remove('loading');
    if (!loaded) {
      stop();
      hint.textContent = '加载未完成，轻点重试';
      orbit.classList.add('failed');
      return;
    }
    hint.textContent = instructions;
    // Always give a full turn when tapped near the end.
    if (index > frames - 5) render(0);
    startTime = performance.now() - index*1000/fps;
    setPlaying(true);
    timer = requestAnimationFrame(tick);
  }
  function toggle() {
    if (playing) stop();
    else if (!wanted) start();
  }
  button.addEventListener('click', event => {
    if (!ignoreClick || !event.detail) toggle();
  });
  button.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick = false;
    drag = {x:event.clientX, y:event.clientY, id:event.pointerId, width:button.clientWidth};
  });
  button.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!ignoreClick) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
      ignoreClick = tried = true;
      button.setPointerCapture(event.pointerId);
      stop();
      drag.start = index;
      if (!strips) {
        orbit.classList.add('loading');
        hint.textContent = '正在加载动画…';
        load().then(ok => {
          if (wanted) return;
          orbit.classList.remove('loading');
          hint.textContent = ok ? instructions : '加载未完成，轻点重试';
          orbit.classList.toggle('failed', !ok);
          if (ok) render(index);
        });
      }
    }
    render(drag.start + dx / drag.width * frames * .95);
  });
  // After a scrub some touch browsers dispatch pointerup without a click.
  // Handle taps here exactly once, leaving synthetic keyboard clicks intact.
  button.addEventListener('pointerup', event => {
    if (event.pointerId !== drag?.id) return;
    const tap = !ignoreClick && Math.hypot(event.clientX-drag.x, event.clientY-drag.y) < 9;
    drag = null;
    if (event.pointerType === 'touch') {
      ignoreClick = true;
      if (tap) toggle();
    }
  });
  for (const type of ['pointercancel','lostpointercapture']) {
    button.addEventListener(type, event => { if (event.pointerId === drag?.id) drag = null; });
  }
  button.addEventListener('keydown', async event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    tried = true;
    stop();
    if (await load() && !wanted) render(index + (event.key === 'ArrowRight' ? 4 : -4));
  });

  if ('IntersectionObserver' in window) {
    const auto = () => !reduce.matches && !saveData && !document.hidden;
    const warm = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !auto()) return;
      load();
      warm.disconnect();
    },{rootMargin:'280px'});
    warm.observe(orbit);
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
      // Touch screens wait for an explicit tap so the first tap never pauses
      // an animation that just started while the page was scrolling.
      else if (entry.intersectionRatio >= .58 && !tried && auto() && matchMedia('(hover:hover)').matches) start();
    },{threshold:[0,.58]}).observe(orbit);
  }
  reduce.addEventListener('change',stop);
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) stop(); });
})();
