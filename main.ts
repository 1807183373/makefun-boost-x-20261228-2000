// Boost X entry: validate the four quote posts, then emit them for grading.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
const raw = readFileSync(join(root, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
const posts: string[] = Array.isArray(parsed.posts)
  ? parsed.posts.filter((p): p is string => typeof p === "string")
  : [];

if (posts.length === 0 || posts.length > 4) {
  throw new Error(`expected 1 to 4 posts, got ${posts.length}`);
}
const unique = new Set(posts);
if (unique.size !== posts.length) throw new Error("duplicate post url");
for (const post of posts) {
  if (!/^https:\/\/(twitter|x)\.com\/Leluck20\/status\/\d+$/.test(post)) {
    throw new Error(`unexpected post url: ${post}`);
  }
}

mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`boost-x entry ready: ${posts.length} unique quote posts validated and handed in`);
