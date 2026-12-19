import fs from "node:fs";

const posts = JSON.parse(fs.readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));

if (!Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > 4) {
  throw new Error("POSTS.json must contain a posts array with 1-4 URLs");
}

for (const url of posts.posts) {
  const u = new URL(url);
  const okHost = u.hostname === "x.com" || u.hostname === "twitter.com" || u.hostname === "www.x.com" || u.hostname === "www.twitter.com";
  const okPath = /^\/[^/]+\/status\/\d+$/.test(u.pathname);
  if (!okHost || !okPath) throw new Error(`Invalid X post URL: ${url}`);
}

process.stdout.write(`POSTS.json OK (${posts.posts.length} posts)\n`);
