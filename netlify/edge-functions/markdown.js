const PAGES = { "/": "/index.md", "/index.html": "/index.md" };
for (const p of ["about", "contact", "privacy", "work"]) {
  for (const path of [`/${p}`, `/${p}/`, `/${p}.html`]) PAGES[path] = `/${p}.md`;
}

function quality(accept, type) {
  for (const part of accept.split(",")) {
    const [name, ...params] = part.trim().toLowerCase().split(";");
    if (name !== type) continue;
    const q = params.map((x) => x.trim()).find((x) => x.startsWith("q="));
    return q ? Number(q.slice(2)) : 1;
  }
  return 0;
}

export default async (request, context) => {
  const url = new URL(request.url);
  if (!["GET", "HEAD"].includes(request.method) || /\.(md|txt|xml)$/.test(url.pathname)) return;
  const accept = request.headers.get("accept") || "";
  const md = quality(accept, "text/markdown");
  const wantsMd = md > 0 && md >= quality(accept, "text/html");

  const send = async (file, status) => {
    const source = await fetch(new URL(file, url));
    if (!source.ok) return;
    return new Response(request.method === "HEAD" ? null : await source.text(), {
      status,
      headers: { "content-type": "text/markdown; charset=utf-8", vary: "Accept" },
    });
  };

  if (wantsMd && PAGES[url.pathname]) return send(PAGES[url.pathname], 200);

  const response = await context.next();
  if (wantsMd && response.status === 404) return (await send("/404.md", 404)) || response;
  const copy = new Response(response.body, response);
  copy.headers.append("vary", "Accept");
  return copy;
};

export const config = {
  path: "/*",
  excludedPath: ["/css/*", "/js/*", "/images/*", "/videos/*", "/fonts/*"],
};

