'use strict';
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fps = document.querySelector('.fps');
  const engine = fps.querySelector('.engine');
  const run = fps.querySelector('.run-engine');
  const smile = document.querySelector('.smile');
  const automatic = () => !reduced.matches && !navigator.connection?.saveData && !document.hidden;
  const duration = 2880; // 72 Blender frames, 25 fps, one cycle.
  let asset, sequence, visible = false, attempted = false, raf, end, generation = 0;

  // Follow the page when the animation is idle. Match all plates to the
  // first and last frames before switching between the two renders.
  function separate() {
    raf = 0;
    if (!visible || sequence || run.hasAttribute('aria-busy') || reduced.matches) return;
    const box = fps.getBoundingClientRect();
    const t = (box.top + box.height/2)/innerHeight - .5;
    fps.style.setProperty('--spread', Math.min(1, Math.abs(t)*1.7).toFixed(3));
  }
  function scroll() {
    if (!raf && visible && !sequence && !reduced.matches) raf = requestAnimationFrame(separate);
  }
  function stop() {
    generation++;
    clearTimeout(end);
    if (sequence) {
      URL.revokeObjectURL(sequence.src);
      sequence.remove();
      sequence = null;
    }
    fps.classList.remove('running','winding');
    run.removeAttribute('aria-busy');
    scroll();
  }
  async function animate() {
    attempted = true;
    stop();
    const turn = generation;
    run.setAttribute('aria-busy','true');
    fps.style.setProperty('--spread',0);
    fps.classList.add('winding');
    try {
      asset ||= fetch(run.dataset.src).then(r => {
        if (!r.ok) throw Error('Animation unavailable');
        return r.blob();
      });
      const blob = await asset;
      if (generation !== turn) return;
      // A fresh URL gives animated WebP a fresh timeline, including in Safari.
      const image = sequence = new Image();
      image.alt = '';
      image.src = URL.createObjectURL(blob);
      await image.decode();
      if (generation !== turn) return;
      engine.append(image);
      fps.classList.replace('winding','running');
      run.removeAttribute('aria-busy');
      run.setAttribute('aria-label','重播帧律分解动画');
      end = setTimeout(stop,duration);
    } catch {
      if (generation !== turn) return;
      asset = null;
      stop();
      cancelAnimationFrame(raf);
      raf = 0;
      // Keep a local exploded view usable even if the motion asset is offline.
      fps.style.setProperty('--spread',1);
      end = setTimeout(() => fps.style.removeProperty('--spread'),1200);
    }
  }
  run.addEventListener('click',animate);
  fps.addEventListener('pointerenter',event=>{
    if (event.pointerType === 'mouse' && automatic() && !sequence && !run.hasAttribute('aria-busy')) animate();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && (sequence || run.hasAttribute('aria-busy'))) stop();
      else if (entry.intersectionRatio >= .56 && !attempted && automatic()) animate();
      scroll();
    },{threshold:[0,.56]}).observe(fps);
    window.addEventListener('scroll',scroll,{passive:true});
    window.addEventListener('resize',scroll);

    // One sweep on arrival. Leave the text and controls in place throughout.
    const appear = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .43 && automatic()) entry.target.classList.add('in-view');
        else if (!entry.isIntersecting) entry.target.classList.remove('in-view');
      }
    },{threshold:[0,.43]});
    appear.observe(document.querySelector('.recall'));
    appear.observe(document.querySelector('.walk'));
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  reduced.addEventListener('change', () => {
    stop();
    fps.style.removeProperty('--spread');
  });
  smile.addEventListener('click', () => {
    smile.setAttribute('aria-pressed', String(smile.getAttribute('aria-pressed') !== 'true'));
  });
})();
