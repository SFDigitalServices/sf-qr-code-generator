// Serves the static QR code generator. It has no database, no cookies, and
// accepts no input: only GET and HEAD, plus /health-check for Cloud Run.
import { createServer } from "node:http";
import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PUBLIC_DIR = fileURLToPath(new URL("./public/", import.meta.url));

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
};

// Fonts come from Google Fonts through et-theme.css. Nothing else is external.
const SECURITY_HEADERS = {
  "Content-Security-Policy": [
    "default-src 'self'",
    "style-src 'self' https://fonts.googleapis.com",
    "font-src https://fonts.gstatic.com",
    "img-src 'self' data:",
    "base-uri 'self'",
    "form-action 'none'",
    "object-src 'none'",
  ].join("; "),
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

/** Reads every file under public/ once, so only those files can ever be served. */
function loadRoutes(directory, prefix = "") {
  const routes = new Map();
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const route = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      for (const [path, file] of loadRoutes(join(directory, entry.name), route)) {
        routes.set(path, file);
      }
    } else if (CONTENT_TYPES[extname(entry.name)]) {
      routes.set(route, {
        body: readFileSync(join(directory, entry.name)),
        type: CONTENT_TYPES[extname(entry.name)],
      });
    }
  }
  return routes;
}

export function createApp(routes = loadRoutes(PUBLIC_DIR)) {
  routes.set("/", routes.get("/index.html"));
  routes.delete("/index.html");

  return createServer((request, response) => {
    const headers = { ...SECURITY_HEADERS };
    const send = (status, type, body) => {
      response.writeHead(status, { ...headers, "Content-Type": type });
      response.end(request.method === "HEAD" ? undefined : body);
    };

    if (request.method !== "GET" && request.method !== "HEAD") {
      headers.Allow = "GET, HEAD";
      return send(405, "text/plain; charset=utf-8", "Method not allowed");
    }
    // The query string is ignored on purpose and never logged.
    const path = request.url.split("?")[0];
    if (path === "/health-check") {
      return send(200, "text/plain; charset=utf-8", "ok");
    }
    const file = routes.get(path);
    if (!file) {
      return send(404, "text/plain; charset=utf-8", "Not found");
    }
    headers["Cache-Control"] = "no-cache";
    return send(200, file.type, file.body);
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 8080;
  createApp().listen(port, () => console.log(`Listening on port ${port}`));
}
