const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const host = "127.0.0.1";
const port = Number(process.env.PORT || 8765);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function normalizeUrl(urlPath) {
  const raw = urlPath === "/" ? "/index.html" : urlPath;
  const clean = path.normalize(decodeURIComponent(raw)).replace(/^(\.\.[/\\])+/, "");
  return path.join(root, clean);
}

const server = http.createServer((req, res) => {
  try {
    const file = normalizeUrl(req.url || "/");
    if (!file.startsWith(root)) {
      res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
      res.end("forbidden");
      return;
    }
    fs.readFile(file, (error, data) => {
      if (error) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("not found");
        return;
      }
      const ext = path.extname(file).toLowerCase();
      res.writeHead(200, { "content-type": mime[ext] || "application/octet-stream" });
      res.end(data);
    });
  } catch {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end("server error");
  }
});

server.listen(port, host);
