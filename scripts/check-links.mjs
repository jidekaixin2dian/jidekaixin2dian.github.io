import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const context = { window: {} };
vm.runInNewContext(await readFile(path.join(root, 'projects.js'), 'utf8'), context);
const projects = context.window.PORTFOLIO_PROJECTS;
const errors = [], ids = new Set(), urls = new Set();
async function localAsset(ref, owner) {
  if (/^(?:[a-z]+:|#|\/\/)/i.test(ref)) return;
  const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (!pathname) return;
  try { await access(path.resolve(root, pathname)); }
  catch { errors.push(`${owner}: missing local resource ${ref}`); }
}
for (const project of projects) {
  if (!/^[a-z]+$/.test(project.id) || ids.has(project.id)) errors.push(`Invalid/duplicate project ID: ${project.id}`);
  ids.add(project.id);
  for (const key of ['name', 'repo', 'role', 'category', 'tags', 'description', 'subtitle', 'problem', 'approach', 'result', 'boundary']) {
    if (typeof project[key] !== 'string' || !project[key].trim()) errors.push(`${project.id}: missing ${key}`);
  }
  if (project.image) {
    await localAsset(project.image, project.id);
    await localAsset(project.image.replace('.png', '-2x.webp'), project.id);
  }
  const repository = `https://github.com/${project.owner || 'jidekaixin2dian'}/${project.repo}`;
  urls.add(repository);
  if (project.release) {
    urls.add(`${repository}/releases/tag/v${project.release.version}`);
    if (!project.release.summary) errors.push(`${project.id}: missing release summary`);
  }
  for (const [label, link] of project.links) {
    try {
      const url = new URL(link);
      if (!label || url.protocol !== 'https:') throw new Error();
      url.hash = '';
      urls.add(url.href);
    } catch { errors.push(`${project.id}: invalid link ${link}`); }
  }
}
vm.runInNewContext(await readFile(path.join(root, 'activity.js'), 'utf8'), context);
const contributions = context.window.PORTFOLIO_ACTIVITY.prs;
const recordedPRs = new Set();
for (const pr of contributions) {
  const url = `https://github.com/${pr.repo}/pull/${pr.number}`;
  if (recordedPRs.has(url) || !pr.title || pr.status !== 'merged') errors.push(`Invalid PR record: ${url}`);
  recordedPRs.add(url);
  urls.add(url);
}
// Check detail sheets against the same list of accepted upstream contributions.
for (const url of urls) {
  if (/^https:\/\/github\.com\/(?!jidekaixin2dian\/)[^/]+\/[^/]+\/pull\/\d+$/i.test(url) && !recordedPRs.has(url)) {
    errors.push(`Missing merged upstream PR record: ${url}`);
  }
}
for (const file of ['index.html', 'classic.html', 'studio.html', 'journey.html']) {
  const source = await readFile(path.join(root, file), 'utf8');
  for (const match of source.matchAll(/(?:src|href)=["']([^"']+)["']/g)) await localAsset(match[1], file);
}
const orbit = await readFile(path.join(root, 'orbit.js'), 'utf8');
for (const [,asset] of orbit.matchAll(/['"](\.\/images\/[^'"]+\.webp)['"]/g)) await localAsset(asset, 'orbit.js');
await localAsset('images/orbit.mp4', 'orbit source');
const routes = await readFile(path.join(root, 'go/index.html'), 'utf8');
for (const [,asset] of routes.matchAll(/(?:src|href)=["'](\.\/[^"']+)["']/g)) {
  await localAsset('go/' + asset, 'go/index.html');
}
await localAsset('go/出去一下-离线版.html', 'go');
// The home page also loads its project galleries dynamically and hosts its own fonts.
vm.runInNewContext(await readFile(path.join(root, 'project-icons.js'), 'utf8'), context);
for (const id of ids) {
  const icon = context.window.projectIcon(id);
  for (const [,asset] of icon.matchAll(/src="([^"]+)"/g)) await localAsset(asset, 'project-icons.js');
}
const home = await readFile(path.join(root, 'home.js'), 'utf8');
for (const [,asset] of home.matchAll(/['"]((?:images\/)?[\w-]+\.(?:png|webp))['"]/g)) await localAsset(asset, 'home.js');
for (const [,id] of (await readFile(path.join(root, 'index.html'), 'utf8')).matchAll(/data-project="([^"]+)"/g)) {
  if (!ids.has(id)) errors.push(`Unknown home project: ${id}`);
}
const css = await readFile(path.join(root, 'home.css'), 'utf8');
for (const [,asset] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) await localAsset(asset, 'home.css');
await localAsset('share-cover.png','Open Graph');

// Old screenshots stay available at their public URLs. Active galleries must use the published version.
const fps = projects.find(project => project.id === 'fps');
const fpsImagePrefix = 'images/fps-' + fps.release.version.replaceAll('.', '') + '-';
for (const file of ['projects.js', 'home.js', 'site.js', 'studio.js']) {
  const source = await readFile(path.join(root, file), 'utf8');
  for (const [asset] of source.matchAll(/images\/fps-[\w-]+\.webp/g)) {
    if (!asset.startsWith(fpsImagePrefix)) errors.push(`${file}: outdated FpsTune screenshot ${asset}`);
    await localAsset(asset, file);
  }
}

function githubEndpoint(link) {
  const url = new URL(link);
  if (url.hostname !== 'github.com') return null;
  const [owner, repo, kind, ref, ...rest] = url.pathname.split('/').filter(Boolean);
  const base = `https://api.github.com/repos/${owner}/${repo}`;
  if (!kind) return base;
  if (kind === 'blob') return `${base}/contents/${rest.join('/')}?ref=${encodeURIComponent(ref)}`;
  if (kind === 'pull') return `${base}/pulls/${ref}`;
  if (kind === 'releases') {
    if (ref === 'tag') return `${base}/releases/tags/${encodeURIComponent(rest.join('/'))}`;
    return ref === 'latest' ? `${base}/releases/latest` : `${base}/releases?per_page=1`;
  }
  return null;
}
if (process.argv.includes('--online')) {
  for (const url of urls) {
    const endpoint = githubEndpoint(url);
    const headers = { 'User-Agent': 'portfolio-link-check' };
    if (endpoint && process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    let failure;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(endpoint || url, { headers, signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        if (endpoint?.includes('/pulls/')) {
          const pr = await response.json();
          const state = pr.merged_at ? 'merged' : pr.state;
          if (state !== 'merged') throw new Error(`PR status changed to ${state}`);
        }
        if (endpoint?.includes('releases?') && !(await response.json()).length) throw new Error('No published releases');
        failure = null;
        break;
      } catch (error) { failure = error.message; }
    }
    if (failure) errors.push(`${url}: ${failure}`);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${projects.length} projects, ${contributions.length} upstream PRs, local page resources and ${urls.size} external URLs${process.argv.includes('--online') ? ' (online)' : ' (syntax only; use --online to check destinations)'}.`);
}
