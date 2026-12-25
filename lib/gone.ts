// Retired photography pages: "410 Gone", with a way on for people who still follow an old link.
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page removed — MEOCY</title></head>
<body style="margin:0;font-family:system-ui,sans-serif;background:#f7f7f3;color:#0b0b0b;padding:48px 20px;text-align:center">
<h1>This page has been removed.</h1><p>MEOCY is now a digital creative agency and no longer offers this service.</p>
<p><a href="/" style="display:inline-block;padding:14px 24px;border-radius:99px;background:#c6ff00;color:#0b0b0b;font-weight:600;text-decoration:none">Go to MEOCY</a></p></body></html>`;

export const gone = () => new Response(html, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
