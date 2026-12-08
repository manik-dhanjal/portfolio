/**
 * Turns the Remix build into plain static files for hosts without a server,
 * like Netlify. Run it through `npm run build:netlify`, which builds with
 * VITE_STATIC_EXPORT=true first. The Cloudflare build is untouched.
 *
 * Output: build/netlify
 *   - every page rendered to HTML (index.html per route, plus 404.html)
 *   - loader data as JSON for client side navigation, wired up in _redirects
 *   - __forms.html so Netlify Forms picks up the contact form
 *   - Netlify friendly _headers
 *
 * Needs `node --conditions=worker` so react-dom resolves to its web streams build,
 * the same one Cloudflare uses.
 */
import { createRequestHandler } from '@remix-run/cloudflare';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const clientDir = path.join(root, 'build/client');
const outDir = path.join(root, 'build/netlify');
const origin = 'https://manikdhanjal.com';

// Keep deploy previews and branch deploys out of search engines. Netlify sets
// CONTEXT during its builds; set NOINDEX=true to force it for a manual deploy.
const noindex =
  process.env.NOINDEX === 'true' ||
  (Boolean(process.env.CONTEXT) && process.env.CONTEXT !== 'production');

const build = await import(pathToFileURL(path.join(root, 'build/server/index.js')).href);
const handleRequest = createRequestHandler(build, 'production');
const loadContext = {
  cloudflare: {
    env: {},
    cf: {},
    ctx: { waitUntil() {}, passThroughOnException() {} },
  },
};

function fullPath(route) {
  const segments = [];
  let current = route;

  while (current) {
    if (current.path) segments.unshift(current.path.replace(/^\/|\/$/g, ''));
    current = current.parentId ? build.routes[current.parentId] : null;
  }

  return `/${segments.filter(Boolean).join('/')}`;
}

// Every route that renders a page and has no dynamic segments
const pagePaths = new Set(['/']);
for (const route of Object.values(build.routes)) {
  if (route.id === 'root' || !route.module.default) continue;
  if (route.id === 'routes/home') continue; // same page as "/", served at /home
  const routePath = fullPath(route);
  if (routePath.includes(':') || routePath.includes('*')) continue;
  pagePaths.add(routePath);
}

async function render(url) {
  return handleRequest(new Request(new URL(url, origin)), loadContext);
}

function htmlFileFor(pagePath) {
  return pagePath === '/'
    ? path.join(outDir, 'index.html')
    : path.join(outDir, pagePath, 'index.html');
}

async function writeFile(file, contents) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, contents);
}

await fs.rm(outDir, { recursive: true, force: true });
await fs.cp(clientDir, outDir, { recursive: true });

const redirects = [];

const contextMarker = 'window.__remixContext = ';

// Remix reloads the page if the URL it rendered for differs from the one in the
// address bar. A static file can be served at /page/, or as 404.html at any
// path, so point the hydration context at the current URL instead.
function patchHydrationUrl(html) {
  const start = html.indexOf(contextMarker);
  const end = html.indexOf('</script>', start);
  if (start === -1 || end === -1) throw new Error('No Remix context in rendered HTML');
  return `${html.slice(
    0,
    end
  )};window.__remixContext.url = window.location.pathname;${html.slice(end)}`;
}

// Route ids whose loaders ran for this page, read from the hydration context
function loaderRoutesIn(html) {
  const start = html.indexOf(contextMarker) + contextMarker.length;
  const end = html.indexOf(';</script>', start);
  const context = JSON.parse(html.slice(start, end));
  return Object.keys(context.state?.loaderData || {}).filter(
    id => id !== 'root' && build.routes[id]?.module.loader
  );
}

for (const pagePath of [...pagePaths].sort()) {
  const response = await render(pagePath);

  if (response.status !== 200) {
    throw new Error(`Rendering ${pagePath} returned ${response.status}`);
  }

  const html = await response.text();
  await writeFile(htmlFileFor(pagePath), patchHydrationUrl(html));

  // Client side navigation asks for `?_data=<routeId>`. Static hosts ignore the
  // query string, so save each matching loader's JSON and rewrite to it.
  const matched = [];
  for (const routeId of loaderRoutesIn(html)) {
    const dataResponse = await render(`${pagePath}?_data=${encodeURIComponent(routeId)}`);
    const isJson = dataResponse.headers.get('Content-Type')?.includes('json');
    if (dataResponse.status === 200 && isJson) {
      matched.push({ routeId, body: await dataResponse.text() });
    }
  }

  if (matched.length > 1) {
    console.warn(
      `  ${pagePath} has more than one loader, only ${matched[0].routeId} is saved`
    );
  }

  if (matched.length) {
    const name = pagePath === '/' ? 'index' : pagePath.slice(1).replaceAll('/', '--');
    await writeFile(path.join(outDir, '__data', `${name}.json`), matched[0].body);
    for (const from of new Set([pagePath, `${pagePath.replace(/\/$/, '')}/`])) {
      redirects.push(`${from} _data=:route /__data/${name}.json 200!`);
    }
  }

  console.log(`  ${pagePath}${matched.length ? ' (+ data)' : ''}`);
}

// Anything else gets the 404 page
const notFound = await render('/__not-found__');
await writeFile(path.join(outDir, '404.html'), patchHydrationUrl(await notFound.text()));
console.log('  404.html');

// Netlify Forms finds forms by scanning the deployed HTML. The contact page is
// rendered by React, so this hidden copy registers the form for it.
await writeFile(
  path.join(outDir, '__forms.html'),
  `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex" />
    <title>Forms</title>
  </head>
  <body>
    <form name="contact" method="POST" netlify netlify-honeypot="name" hidden>
      <input type="text" name="name" />
      <input type="email" name="email" />
      <textarea name="message"></textarea>
    </form>
  </body>
</html>
`
);

// Cloudflare's _headers has a pages.dev rule Netlify doesn't understand
const cloudflareHeaders = await fs.readFile(path.join(clientDir, '_headers'), 'utf8');
const headerRules = cloudflareHeaders
  .split(/\n(?=\S)/)
  .filter(rule => !rule.startsWith('https://'));
if (noindex) headerRules.push('/*\n  X-Robots-Tag: noindex');
await writeFile(path.join(outDir, '_headers'), `${headerRules.join('\n').trim()}\n`);

await writeFile(path.join(outDir, '_redirects'), `${redirects.join('\n')}\n`);

console.log(
  `Static site written to ${path.relative(root, outDir)}${noindex ? ' (noindex)' : ''}`
);
