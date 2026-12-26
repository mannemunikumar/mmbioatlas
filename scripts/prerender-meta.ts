import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITEMAP_LASTMOD,
  SITEMAP_VIEWS,
  SITE_ORIGIN,
  VALID_VIEWS,
  getPageSeo,
  type PageSeoMeta,
} from '../src/data/seo';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceRequired(
  html: string,
  pattern: RegExp,
  replacement: string,
  label: string
): string {
  if (!pattern.test(html)) {
    throw new Error(`Expected ${label} tag in dist/index.html but did not find it.`);
  }
  return html.replace(pattern, replacement);
}

function assertAbsoluteAssetPaths(html: string, fileLabel: string): void {
  const relativePatterns = [
    /(?:src|href)=["']assets\//i,
    /(?:src|href)=["']\.\//i,
  ];
  for (const pattern of relativePatterns) {
    if (pattern.test(html)) {
      throw new Error(`Found relative asset path matching ${pattern} in ${fileLabel}`);
    }
  }
}

const GTAG_ID = 'G-RXPKMTQS94';
const GTAG_LOADER_PATTERN =
  /<script\s+async\s+src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-RXPKMTQS94"><\/script>/g;
const GTAG_CONFIG_PATTERN = /gtag\('config',\s*'G-RXPKMTQS94'\);/g;

function assertSingleGtagSnippet(html: string, fileLabel: string): void {
  const loaderMatches = html.match(GTAG_LOADER_PATTERN)?.length ?? 0;
  const configMatches = html.match(GTAG_CONFIG_PATTERN)?.length ?? 0;
  if (loaderMatches !== 1 || configMatches !== 1) {
    throw new Error(
      `Expected ${GTAG_ID} gtag tag exactly once in ${fileLabel}, found loader=${loaderMatches}, config=${configMatches}.`
    );
  }
}

function injectPageSeo(template: string, seo: PageSeoMeta): string {
  let out = template;
  out = replaceRequired(
    out,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`,
    '<title>'
  );
  out = replaceRequired(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    'meta[name="description"]'
  );
  out = replaceRequired(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    'link[rel="canonical"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(seo.ogTitle)}" />`,
    'meta[property="og:title"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(seo.ogDescription)}" />`,
    'meta[property="og:description"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(seo.ogUrl)}" />`,
    'meta[property="og:url"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage || DEFAULT_OG_IMAGE)}" />`,
    'meta[property="og:image"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:width" content="${escapeHtml(DEFAULT_OG_IMAGE_WIDTH)}" />`,
    'meta[property="og:image:width"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:height" content="${escapeHtml(DEFAULT_OG_IMAGE_HEIGHT)}" />`,
    'meta[property="og:image:height"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(DEFAULT_OG_IMAGE_ALT)}" />`,
    'meta[property="og:image:alt"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:card" content="${escapeHtml(seo.twitterCard)}" />`,
    'meta[name="twitter:card"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.twitterTitle)}" />`,
    'meta[name="twitter:title"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.twitterDescription)}" />`,
    'meta[name="twitter:description"]'
  );
  out = replaceRequired(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(seo.twitterImage || DEFAULT_OG_IMAGE)}" />`,
    'meta[name="twitter:image"]'
  );
  return out;
}

function build404Html(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-RXPKMTQS94"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-RXPKMTQS94');
    </script>

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Not Found – M &amp; M BioATLAS</title>
    <meta name="description" content="The requested page could not be found on M &amp; M BioATLAS." />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" href="/favicon-48.png" sizes="48x48" />
    <link rel="icon" type="image/png" href="/favicon-192.png" sizes="192x192" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8fafc;
        color: #1e293b;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        padding: 24px;
        box-sizing: border-box;
      }
      .card {
        max-width: 520px;
        width: 100%;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 20px;
        padding: 40px 32px;
        text-align: center;
        box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
      }
      .logo {
        height: 64px;
        width: auto;
        object-fit: contain;
        margin-bottom: 20px;
      }
      .code {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #0b3b70;
        margin: 0 0 8px;
      }
      h1 {
        font-size: 28px;
        line-height: 1.25;
        margin: 0 0 12px;
        color: #0f172a;
      }
      p {
        font-size: 15px;
        line-height: 1.6;
        color: #475569;
        margin: 0 0 28px;
      }
      a.home {
        display: inline-block;
        padding: 12px 24px;
        border-radius: 12px;
        background: #0b3b70;
        color: #ffffff;
        text-decoration: none;
        font-size: 14px;
        font-weight: 600;
      }
      a.home:hover {
        background: #082e59;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <img
        src="/assets/aistudio/MMBioATLAS_gmail_profile_512_5b96c27f.jpg"
        alt="M &amp; M BioATLAS"
        class="logo"
      />
      <p class="code">Error 404</p>
      <h1>Page not found</h1>
      <p>The address you opened does not match an available page on M &amp; M BioATLAS.</p>
      <a href="/" class="home">Return to Home</a>
    </main>
  </body>
</html>
`;
}

function buildSitemapXml(): string {
  const entries = SITEMAP_VIEWS.map((view) => {
    const seo = getPageSeo(view);
    const priority = view === 'overview' ? '1.0' : '0.8';
    return `  <url>
    <loc>${SITE_ORIGIN}${seo.path}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
}

function main(): void {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  assertAbsoluteAssetPaths(template, 'dist/index.html');

  // Generate per-view static HTML files
  for (const view of VALID_VIEWS) {
    const seo = getPageSeo(view);
    const html = injectPageSeo(template, seo);
    const fileLabel = view === 'overview' ? 'dist/index.html' : `dist/${view}/index.html`;
    assertAbsoluteAssetPaths(html, fileLabel);
    assertSingleGtagSnippet(html, fileLabel);

    if (view === 'overview') {
      fs.writeFileSync(templatePath, html, 'utf8');
    } else {
      const viewDir = path.join(DIST_DIR, view);
      fs.mkdirSync(viewDir, { recursive: true });
      fs.writeFileSync(path.join(viewDir, 'index.html'), html, 'utf8');
    }
  }

  // Generate 404.html
  const notFoundHtml = build404Html();
  assertAbsoluteAssetPaths(notFoundHtml, 'dist/404.html');
  assertSingleGtagSnippet(notFoundHtml, 'dist/404.html');
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  // Generate sitemap.xml in both public/ and dist/
  const sitemapXml = buildSitemapXml();
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(
    `Generated SEO HTML for ${VALID_VIEWS.length} views, dist/404.html, and sitemap.xml (${SITEMAP_VIEWS.length} URLs).`
  );
}

main();
