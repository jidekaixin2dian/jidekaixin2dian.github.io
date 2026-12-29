'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const projects = window.PORTFOLIO_PROJECTS;
  const {asOf} = window.PORTFOLIO_ACTIVITY;
  const prs = window.PORTFOLIO_ACTIVITY.prs.filter(pr => pr.status === 'merged');
  const account = 'https://github.com/jidekaixin2dian';
  const repository = p => `https://github.com/${p.owner || 'jidekaixin2dian'}/${p.repo}`;
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
  const external = (label, href) =>
    `<a href="${href}" target="_blank" rel="noopener" class="link">${label}${icon('out')}</a>`;
  const feedback = new WeakMap();

  async function copy(button, text, label, fallback) {
    clearTimeout(feedback.get(button));
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = '已复制';
    } catch {
      button.textContent = fallback;
    }
    feedback.set(button, setTimeout(() => { button.textContent = label; }, 2500));
  }

  const root = document.documentElement;
  const appearance = $('.appearance');
  function applyNight(enabled) {
    root.toggleAttribute('data-night', enabled);
    appearance.setAttribute('aria-pressed', String(enabled));
    appearance.innerHTML = icon(enabled ? 'sun' : 'moon');
    $('meta[name="theme-color"]').content = enabled ? '#000000' : '#ffffff';
  }
  applyNight(root.hasAttribute('data-night'));
  appearance.addEventListener('click', () => {
    const night = !root.hasAttribute('data-night');
    applyNight(night);
    try { localStorage.setItem('jk-night', String(night)); } catch {}
  });

  const menu = $('.menu');
  const nav = $('#nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    if (open) nav.querySelector('a').focus({preventScroll: true});
  }
  menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
  });
  $('.bar').addEventListener('focusout', event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => toggleMenu(false));
  const greeting = $('.greeting');
  const canTilt = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
  greeting.addEventListener('pointermove', event => {
    if (!canTilt.matches) return;
    const box = greeting.getBoundingClientRect();
    greeting.style.setProperty('--ry', `${((event.clientX-box.left)/box.width-.5)*12}deg`);
    greeting.style.setProperty('--rx', `${(.5-(event.clientY-box.top)/box.height)*10}deg`);
  });
  greeting.addEventListener('pointerleave', () => {
    greeting.style.removeProperty('--rx');
    greeting.style.removeProperty('--ry');
  });

  const search = $('#search');
  const expand = $('#expand');
  const filterButtons = all('[data-filter]');
  const initialRows = 6;
  const captions = {
    fps:'在同一台电脑上对比调校前后的帧率',
    recall:'搜旧会话，把原话引用到当前草稿',
    factmesh:'把幻灯片里的数字和 Excel 逐项核对',
    receipt:'查定时任务有没有交出约定的报告',
    context:'按会话选择 AI 能用的工具',
    team:'团队还在工作，你也能随时插话',
    files:'预览聊天里的文件和代码出处',
    todo:'说一句话，记下待办和日期',
    desktop:'让桌面控制开关只影响当前会话',
    walk:'按出发时间和预算挑一条上海散步路线',
    desk:'用快捷键唤起桌面上的 AI 编码会话',
    handoff:'换个会话，接着上次的进度做',
    storage:'看清磁盘空间都花在哪里',
    codex:'让发送按钮在不同主题下都清晰可见',
    pi:'修复选择模型和复制路径时的问题',
    restart:'修复宿主更新后变灰的重启按钮',
    wallpaper:'调整表格底色，修复场景壁纸加载'
  };
  let filter = 'all', expanded = false;
  function renderDirectory() {
    const query = search.value.trim().toLowerCase();
    const matches = projects.filter(p =>
      (filter === 'all' || p.category === filter) &&
      [p.name,p.repo,p.owner,p.role,p.tags,p.description,p.subtitle,captions[p.id]].join(' ').toLowerCase().includes(query));
    const limit = filter === 'all' && !query && matches.length > initialRows;
    const visible = limit && !expanded ? matches.slice(0,initialRows) : matches;
    $('#count').textContent = `共 ${matches.length} 项`;
    expand.hidden = !limit;
    expand.setAttribute('aria-expanded', String(expanded));
    expand.setAttribute('aria-controls', 'projects');
    expand.innerHTML = (expanded ? '收起项目' : `全部 ${matches.length} 个项目`) + icon(expanded ? 'up' : 'plus');
    $('#projects').innerHTML = visible.map(p => `
      <button class="row" data-project="${p.id}" aria-haspopup="dialog">
        ${window.projectIcon(p.id)}
        <span class="row-text"><strong>${p.name.split(' · ')[0]}${p.owner || p.id === 'storage' ? `<small>${p.role.split(' · ')[0]}</small>` : ''}</strong><span class="summary">${captions[p.id] || p.description}</span></span>
        <span class="row-open" aria-hidden="true">${icon('plus')}</span>
      </button>`).join('') || `<div class="empty"><p>没有匹配的项目</p><button class="link" id="reset">清除搜索和筛选</button></div>`;
  }
  function selectFilter(button) {
    filter = button.dataset.filter;
    for (const b of filterButtons) b.setAttribute('aria-pressed', String(b===button));
    expanded = false;
    renderDirectory();
  }
  filterButtons.forEach(button => button.addEventListener('click', () => selectFilter(button)));
  $('#projects').addEventListener('click', event => {
    if (!event.target.closest('#reset')) return;
    search.value = '';
    selectFilter(filterButtons[0]);
    search.focus();
  });
  search.addEventListener('input', () => { expanded = false; renderDirectory(); });
  expand.addEventListener('click', () => {
    expanded = !expanded;
    renderDirectory();
    if (expanded) {
      const firstNew = all('#projects .row')[initialRows];
      firstNew.focus({preventScroll:true});
      firstNew.scrollIntoView({block:'nearest'});
    } else {
      $('#work').scrollIntoView();
      filterButtons[0].focus({preventScroll:true});
    }
  });
  renderDirectory();

  // Show a short, dated selection with the complete lists in native disclosures.
  $('#updated').dateTime = asOf;
  $('#updated').textContent = asOf.replaceAll('-', '.');
  const releases = projects.filter(p => p.release).sort((a,b) => b.release.date.localeCompare(a.release.date));
  function stream(target, records, label, extra = '') {
    const index = 3;
    $(target).innerHTML = records.slice(0,index).join('') +
      (records.length > index ? `<details><summary>其余 ${records.length-index} 条${label}</summary>
       ${extra}${records.slice(index).join('')}</details>` : extra);
  }
  function entry(title, description, href, date) {
    return `<a class="entry" href="${href}" target="_blank" rel="noopener">
      <span class="meta"><span>${title}</span><time datetime="${date}">${date.replaceAll('-', '.')}</time></span>
      <strong>${description}</strong></a>`;
  }
  stream('#releases',releases.map(p => entry(
    `${p.name.split(' · ')[0]} v${p.release.version}`,p.release.summary,
    `${repository(p)}/releases/tag/v${p.release.version}`,p.release.date
  )), '发布记录');
  const catalogMerges = prs.filter(pr => pr.repo === 'awesome-dsh-plugin/awesome-dsh-plugin').length;
  stream('#prs',prs.map(pr => entry(
    `${pr.repo.split('/')[1]} #${pr.number} · 已合入`,pr.title,
    `https://github.com/${pr.repo}/pull/${pr.number}`,pr.date
  )), '贡献记录', `<p class="stats">共 ${prs.length} 条已合入的 PR，其中 ${catalogMerges} 条为插件目录更新。</p>`);

  // One facet per PR, ordered from oldest to latest. The silhouette is decorative.
  function buildSpectrum() {
    const records = [...prs].reverse();
    const scrub = $('#scrub');
    const wave = $('.glass');
    const link = $('.pr-title');
    const last = records.length - 1;
    $('#merged').textContent = records.length;
    $('#upstreams').textContent = new Set(records.map(pr => pr.repo)).size;
    scrub.style.setProperty('--facet-width', 100 / records.length + '%');
    scrub.max = last;
    // Start in the middle, leaving room to explore in either direction.
    scrub.value = Math.floor(last / 2);
    const facets = records.map((_, i) => {
      const t = i / Math.max(1,last);
      const el = document.createElement('i');
      const phase = t * 2 * Math.PI;
      const size = 14 + 46 * Math.sin(phase - .25)**2 + 18 * Math.sin(phase / 2);
      const shift = -Math.sin(phase * 1.55 - 1.6) * 10;
      el.style.height = size + '%';
      el.style.top = shift + '%';
      el.style.setProperty('--hue', 176 + 215*t);
      wave.append(el);
      return el;
    });

    let previous;
    function show(index) {
      if (previous === index) return;
      facets[previous]?.classList.remove('selected');
      facets[index].classList.add('selected');
      previous = index;
      const pr = records[index];
      const label = `${pr.repo.split('/')[1]} #${pr.number} · 已合入`;
      scrub.setAttribute('aria-valuetext', `${index+1} / ${records.length}，${pr.date}，${label}，${pr.title}`);
      $('#current-pr').textContent = `${pr.date.replaceAll('-', '.')} · ${label}`;
      link.href = `https://github.com/${pr.repo}/pull/${pr.number}`;
      link.querySelector('span').textContent = pr.title;
    }
    // Keep the last deliberate hover when the mouse crosses the strip to the link.
    let settled, timer, beforeGesture;
    let pinned = false;
    function select(index) {
      scrub.value = index;
      show(scrub.valueAsNumber);
    }
    function resetHover() {
      clearTimeout(timer);
      settled = undefined;
    }
    scrub.addEventListener('input', () => {
      resetHover();
      show(scrub.valueAsNumber);
    });
    scrub.addEventListener('pointerdown', () => {
      beforeGesture = scrub.valueAsNumber;
      resetHover();
      pinned = true;
    });
    scrub.addEventListener('pointercancel', () => {
      // A vertical touch scroll cancels the native slider after its first input.
      if (beforeGesture !== undefined) select(beforeGesture);
      pinned = false;
    });
    scrub.addEventListener('pointerleave', () => {
      if (!pinned && settled !== undefined) select(settled);
      resetHover();
      pinned = false;
    });
    scrub.addEventListener('pointermove', event => {
      if (pinned || event.pointerType !== 'mouse' || event.buttons) return;
      const rect = scrub.getBoundingClientRect();
      const index = Math.floor((event.clientX - rect.left) * records.length / rect.width);
      select(index);
      clearTimeout(timer);
      timer = setTimeout(() => { settled = scrub.valueAsNumber; }, 100);
    });
    show(scrub.valueAsNumber);
    $('.spectrum').hidden = false;
  }
  if (prs.length) buildSpectrum();

  const galleries = {
    fps: {
      dimensions: [1700,1075],
      shots: [
        ['images/fps-200-home.webp','运行控制台'],
        ['images/fps-200-session.webp','性能会话'],
        ['images/fps-200-optimize.webp','优化设置'],
        ['images/fps-200-settings.webp','设置']
      ],
      caption: 'v2.0.0 界面使用示例配置，未采集游戏性能数据。'
    },
    recall: {dimensions:[900,637], shots:[['images/recall-020.png','按关键词检索和引用会话']], caption:'v0.2.0 项目文档中的搜索示例。'},
    files: {dimensions:[1280,720], shots:[['images/files-040.png','查看引用上下文']], caption:'v0.4.0 项目文档中的代码预览示例。'},
    desk: {dimensions:[1361,901], shots:[['piweb-desk.png','桌面会话']], caption:'PiWeb Desk 桌面界面。'}
  };
  const dialog = $('#detail');
  const content = $('#content');
  let current, opener, returnY;
  function setShot(index) {
    const gallery = galleries[current.id];
    const [path,label] = gallery.shots[index];
    const img = $('.shot img');
    img.alt = `${current.name}，${label}`;
    img.src = './'+path;
    $('.shot').setAttribute('aria-label', `放大查看${label}原图`);
    all('[data-shot]').forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)));
  }
  function renderGallery(gallery) {
    if (!gallery) return '';
    const [width,height] = gallery.dimensions;
    return `<figure class="gallery" data-image-container>
      <button class="shot" data-view-image><img width="${width}" height="${height}" alt="">
        <span class="round">${icon('find')}</span></button>
      ${gallery.shots.length > 1 ? `<div class="choices" role="group" aria-label="选择截图">
        ${gallery.shots.map(([,label],i) => `<button data-shot="${i}">${label}</button>`).join('')}
      </div>` : ''}
      <figcaption>${gallery.caption}</figcaption>
    </figure>`;
  }
  function openProject(project, trigger) {
    if (!dialog.open) {
      opener = trigger || all('[data-project]').find(el => el.dataset.project === project.id && el.id === history.state?.triggerId);
      returnY = trigger ? window.scrollY : history.state?.returnY;
    }
    current = project;
    const gallery = galleries[project.id];
    const primary = project.id === 'walk' ? ['./go/','挑一条路线'] :
      [repository(project), project.owner ? '查看上游仓库' : '查看项目'];
    const links = project.id === 'walk' ? project.links.slice(1) : project.links;
    const notes = [['遇到的问题',project.problem],['怎么做',project.approach],['结果',project.result]];
    content.innerHTML = `
      <div class="product-heading">
        ${window.projectIcon(project.id)}
        <div>
          <h2 id="detail-title">${project.name}</h2>
          <p class="byline">${project.role} · ${project.tags}</p>
        </div>
        <a class="button" href="${primary[0]}" target="_blank" rel="noopener">${primary[1]}${icon('out')}</a>
      </div>
      <p class="lead">${project.subtitle}</p>
      ${renderGallery(gallery)}
      <div class="story-notes">${notes.map(([title,text]) => `<section><h3>${title}</h3><p>${text}</p></section>`).join('')}</div>
      <p class="note">${project.boundary}</p>
      <div class="sources">${links.map(([label,url]) => external(label,url)).join('')}</div>`;
    if (gallery) setShot(0);
    $('#share').textContent = '复制项目链接';
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('#close').focus({preventScroll:true});
  }
  function syncRoute() {
    const project = projects.find(p => location.hash === '#project/' + p.id);
    if (project) {
      if (!dialog.open || project !== current) openProject(project);
    } else if (dialog.open) {
      if ($('.image-viewer')?.open) $('.image-viewer').close();
      dialog.close();
    }
  }
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-project]');
    if (!trigger) return;
    const project = projects.find(p => p.id === trigger.dataset.project);
    if (!project) return;
    trigger.id ||= 'open-' + project.id + '-' + (trigger.closest('#projects') ? 'row' : trigger.closest('#abilities') ? 'method' : 'feature');
    history.pushState({project:project.id, triggerId:trigger.id, returnY:window.scrollY},'', '#project/'+project.id);
    openProject(project, trigger);
  });
  content.addEventListener('click', event => {
    const btn = event.target.closest('[data-shot]');
    if (btn) setShot(Number(btn.dataset.shot));
  });
  $('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target!==dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    const trigger = opener;
    const top = returnY;
    const restoreFocus = () => {
      if (dialog.open || !trigger?.isConnected) return;
      trigger.focus({preventScroll:true});
      // Returning to #work otherwise sends a long, expanded list to its start.
      if (Number.isFinite(top)) window.scrollTo({top,behavior:'instant'});
      const rect = trigger.getBoundingClientRect();
      if (rect.bottom < $('.bar').offsetHeight || rect.top > innerHeight) {
        trigger.scrollIntoView({block:'center', behavior:'instant'});
      }
    };
    if (location.hash === '#project/' + current.id) {
      if (history.state?.project === current.id) {
        // Fragment navigation can clear focus after the native dialog closes.
        window.addEventListener('popstate', () => requestAnimationFrame(restoreFocus), {once:true});
        history.back();
      } else {
        history.replaceState(null,'','#work');
        $('#work').scrollIntoView({behavior:'instant'});
        search.focus({preventScroll:true});
      }
    } else requestAnimationFrame(restoreFocus);
    current = opener = returnY = null;
  });
  $('#share').addEventListener('click', event =>
    copy(event.currentTarget, 'https://jidekaixin2dian.github.io/#project/'+current.id, '复制项目链接', '请复制地址栏链接'));
  $('#copy-profile').addEventListener('click', event =>
    copy(event.currentTarget,account,'复制主页链接','请复制 GitHub 链接'));
  window.addEventListener('hashchange', syncRoute);
  window.addEventListener('popstate', syncRoute);
  syncRoute();
})();
