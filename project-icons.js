// Artwork for the portfolio directory. Upstream projects are identified by role
// alongside their name. These drawings are category illustrations, not their logos.
'use strict';
(() => {
  const graphics = {
    recall: ['#68caff','#244bdd','<circle cx="26" cy="26" r="14" fill="#fff" fill-opacity=".22"/><path d="m37 37 12 12" stroke-width="7"/><path d="M20 24h12m-12 6h8" stroke-width="2.5"/>'],
    factmesh: ['#6ae5bf','#008561','<path d="M11 18h27v31H11z" fill="#fff" opacity=".44"/><path d="M17 26h13m-13 7h7" stroke-width="2.5"/><path d="M29 15h23v28H29Z" fill="#fff"/><path d="m34 30 4 4 9-10" stroke="#06a47a"/>'],
    receipt: ['#ffb558','#e84b35','<path d="M17 13h30v39l-7-5-8 5-8-5-7 5Z" fill="#fff"/><path d="M24 22h16M24 28h10m-9 9 4 4 9-9" stroke="#ee6738" stroke-width="3"/>'],
    context: ['#535687','#111333','<path d="M14 28V15h28m-6-6 7 6-7 6" opacity=".9" stroke-width="3"/><path d="M15 48V37m11 11V28m22 20V35" stroke="#72dffa" stroke-width="7"/><path d="M37 48V27" stroke="#c39bff" stroke-width="7"/>'],
    team: ['#b28dfc','#6030ce','<path fill="#fff" opacity=".48" d="M33 27h12a10 10 0 0 1 6 18v7l-8-5H32Z"/><path fill="#fff" d="M20 14h14a11 11 0 1 1 0 22H24l-10 7v-9a11 11 0 0 1 6-20Z"/><path d="M19 25h.1m8 0h.1m8 0h.1" stroke="#8c59df"/>'],
    files: ['#66d4fb','#096fcf','<path d="M11 24v-7h15l5 5h21v22H13" fill="white" opacity=".55"/><path d="M10 27h44l-4 21H14Z" fill="white"/>'],
    todo: ['#ff897c','#cf2d58','<path d="m12 22 4 4 7-9m-11 22 4 4 7-9"/><path d="M31 22h20M31 40h15" opacity=".85"/>'],
    desktop: ['#6296ff','#2154c0','<rect x="10" y="13" width="44" height="32" rx="4"/><path d="M24 52h16m-8-6v5M19 25h2m5 0h19m-26 8h2m5 0h8"/>'],
    walk: ['#fbb24e','#de4156','<circle cx="35" cy="26" r="13" fill="#ffe9b6" stroke="none"/><path d="M10 37h43M17 44h25M24 51h10"/><path d="m9 24 5 2 6-4" stroke-width="2.5"/>'],
    desk: ['#63dfda','#2152bf','<path d="M11 15h42v31H11Z" fill="#fff" opacity=".3"/><path d="M11 22h42M32 47v6m-9 0h18m-20-24 5 5-5 5m11-1h9"/>'],
    handoff: ['#898d9c','#23252c','<path d="M13 23h35m-9-9 10 9-10 9"/><path d="M51 41H16m9-9-10 9 10 9" stroke="#a6e3ff"/>'],
    storage: ['#fbbe4e','#d97700','<ellipse cx="32" cy="19" rx="18" ry="7" fill="white"/><path d="M14 19v25c0 10 36 10 36 0V19M14 32c0 9 36 9 36 0"/>'],
    codex: ['#588098','#29354a','<path d="m23 20-12 12 12 12m18-24 12 12-12 12M36 15l-8 34"/>'],
    pi: ['#968fff','#4143ba','<circle cx="32" cy="32" r="20"/><ellipse cx="32" cy="32" rx="9" ry="20" opacity=".7"/><path d="M12 32h40"/>'],
    restart: ['#98dd77','#14845a','<path d="M48 19a20 20 0 1 0 3 22M49 10v14H35M32 24v10l7 5"/>'],
    wallpaper: ['#ff92af','#694bcf','<circle cx="41" cy="21" r="7" stroke="none" fill="#fff5cd"/><path d="m10 45 15-18 14 14 6-6 10 12H10Z" fill="#fff" opacity=".9"/>']
  };
  window.projectIcon = id => {
    if (id === 'fps') return '<img class="app-icon" src="./images/fps.svg" width="56" height="56" alt="">';
    const [top,bottom,ink] = graphics[id] || graphics.desktop;
    return `<span class="app-icon" style="--top:${top};--bottom:${bottom}" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${ink}</svg>
    </span>`;
  };
})();
