// Ping IndexNow with the URLs given as arguments (or read from stdin, one per line).
// Usage: node scripts/indexnow.mjs https://amiowedcompensation.com/news/x/ ...
// The key file must be live at https://<host>/<key>.txt (see public/).
const HOST = process.env.INDEXNOW_HOST || "amiowedcompensation.com";
const KEY = process.env.INDEXNOW_KEY || "27b337cb940f4e7fa3bc1981827950a7";
let urls = process.argv.slice(2);
if (!urls.length && !process.stdin.isTTY) {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  urls = Buffer.concat(chunks).toString().split(/\s+/).filter(Boolean);
}
if (!urls.length) { console.log("indexnow: no URLs, nothing to do"); process.exit(0); }
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`indexnow: ${res.status} for ${urls.length} URL(s)`);
if (res.status >= 400) process.exit(1);
