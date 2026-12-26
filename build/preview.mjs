import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { extname } from "node:path";
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
for (const [dir, port] of [
  ["apps/vue/dist", 4316],
  ["apps/uni/dist/build/h5", 4317],
]) {
  const server = createServer((request, response) => {
    const path = request.url.split("?")[0];
    const file = path === "/" ? "/index.html" : path;
    if (
      !["GET", "HEAD"].includes(request.method) ||
      (file !== "/index.html" && !/^\/assets\/[\w.-]+\.(css|js)$/.test(file))
    )
      return response.writeHead(404).end();
    try {
      const data = readFileSync(dir + file);
      response.writeHead(200, {
        "Content-Type": mime[extname(file)] + "; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      response.end(data);
    } catch {
      response.writeHead(404).end();
    }
  });
  server.listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
}
