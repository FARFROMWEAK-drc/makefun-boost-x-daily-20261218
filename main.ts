import fs from "node:fs";

type PostsFile = { posts: unknown };

const file = new URL("./POSTS.json", import.meta.url);
const raw = fs.readFileSync(file, "utf8");
const data = JSON.parse(raw) as PostsFile;

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must contain a posts array with 1-4 URLs");
}

const seen = new Set<string>();
const normalized: string[] = [];

for (const value of data.posts) {
  if (typeof value !== "string") throw new Error("Each post entry must be a URL string");
  const url = new URL(value.trim());
  const host = url.hostname.toLowerCase();
  const okHost = host === "x.com" || host === "www.x.com" || host === "twitter.com" || host === "www.twitter.com";
  const okPath = /^\/[A-Za-z0-9_]+\/status\/\d+$/.test(url.pathname);
  if (!okHost || !okPath) throw new Error(`Invalid X post URL: ${value}`);

  const key = url.pathname.toLowerCase();
  if (seen.has(key)) throw new Error(`Duplicate post URL: ${value}`);
  seen.add(key);
  normalized.push(`https://x.com${url.pathname}`);
}

process.stdout.write(`POSTS.json OK (${normalized.length} posts)\n`);
for (const url of normalized) process.stdout.write(`- ${url}\n`);
