/*
 * المكتبة الأدبية — PDF download proxy (Cloudflare Worker)
 *
 * Deploy this file as a Cloudflare Worker, then set its public URL in
 * js/data/pdf-downloads.js:  window.PDF_PROXY_BASE_URL = 'https://...workers.dev';
 *
 * Request:  GET /?url=<encoded direct PDF URL>&name=<encoded Arabic filename.pdf>
 * Only allowlisted source hosts are fetched. The file is streamed back as an
 * attachment so the visitor downloads it without leaving the library site.
 */

const ALLOWED_HOSTS = new Set([
  'archive.org',
  'downloads.hindawi.org',
  'ar.wikisource.org',
  'en.wikisource.org',
  'upload.wikimedia.org',
  'alfredasis.cl',
  'www.q8castle.com',
  'q8castle.com',
  'bookleaks.com',
  'www.bookleaks.com',
  'book-shadow.com',
  'foulabook.com',
  'drive.google.com',
  'drive.usercontent.google.com',
]);

function isAllowedHost(hostname) {
  const host = String(hostname || '').toLowerCase();
  if (ALLOWED_HOSTS.has(host)) return true;
  // Archive.org file servers: ia*.us.archive.org, dn*.ca.archive.org, etc.
  return host.endsWith('.archive.org');
}

function safeFilename(raw) {
  let name = String(raw || 'book.pdf').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').trim();
  if (!name) name = 'book.pdf';
  if (!/\.pdf$/i.test(name)) name += '.pdf';
  return name.slice(0, 180);
}

function contentDisposition(filename) {
  const ascii = filename.replace(/[^\x20-\x7e]/g, '_').replace(/"/g, "'");
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 });
    }

    const targetRaw = url.searchParams.get('url');
    if (!targetRaw) return new Response('Missing url parameter', { status: 400 });

    let target;
    try {
      target = new URL(targetRaw);
    } catch {
      return new Response('Invalid url parameter', { status: 400 });
    }
    if (target.protocol !== 'https:' || !isAllowedHost(target.hostname)) {
      return new Response('Source host is not allowed', { status: 403 });
    }

    const headers = new Headers();
    const range = request.headers.get('Range');
    if (range) headers.set('Range', range);
    headers.set('Accept', 'application/pdf,*/*;q=0.8');
    headers.set('User-Agent', 'LiteraryLibraryPDFProxy/1.0');

    let upstream;
    try {
      upstream = await fetch(target.toString(), {
        method: request.method,
        headers,
        redirect: 'follow',
      });
    } catch {
      return new Response('Could not fetch the PDF source', { status: 502 });
    }

    if (!upstream.ok && upstream.status !== 206) {
      return new Response('PDF source returned an error', { status: 502 });
    }

    const filename = safeFilename(url.searchParams.get('name'));
    const responseHeaders = new Headers();
    responseHeaders.set('Content-Type', 'application/pdf');
    responseHeaders.set('Content-Disposition', contentDisposition(filename));
    responseHeaders.set('Cache-Control', 'public, max-age=86400');
    responseHeaders.set('X-Content-Type-Options', 'nosniff');

    for (const name of ['Content-Length', 'Content-Range', 'Accept-Ranges', 'ETag', 'Last-Modified']) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    if (!responseHeaders.has('Accept-Ranges')) responseHeaders.set('Accept-Ranges', 'bytes');

    return new Response(request.method === 'HEAD' ? null : upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  },
};
