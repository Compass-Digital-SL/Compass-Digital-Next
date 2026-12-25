/**
 * 410 Gone for old WordPress URLs that have no replacement (COMDIGIT-157.3).
 * next.config.ts rewrites those URLs here; the list is in
 * src/lib/seo/redirects.ts.
 */
const BODY = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page removed | Compass Digital</title>
</head>
<body>
<main>
<h1>This page has been removed</h1>
<p><a href="/">Go to the Compass Digital home page</a></p>
</main>
</body>
</html>
`;

export function GET(): Response {
  return new Response(BODY, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
