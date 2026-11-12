import type { APIRoute } from 'astro';

// dev.bruno-rg.dev must never be indexed (CloudFront also sends X-Robots-Tag there).
export const GET: APIRoute = ({ site }) => {
  const isDev = site?.hostname.startsWith('dev.') ?? false;
  const body = isDev
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
