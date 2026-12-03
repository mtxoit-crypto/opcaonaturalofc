import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { DEFAULT_OG_IMAGE, SITE_ORIGIN } from "./site.ts";

test("robots.txt advertises the sitemap on the canonical storefront", () => {
  const robots = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");
  const sitemaps = [...robots.matchAll(/^Sitemap:\s+(\S+)\s*$/gim)].map((match) => match[1]);
  assert.deepEqual(sitemaps, [new URL("/sitemap.xml", SITE_ORIGIN).href]);
});

test("the storefront's social preview references a lightweight local image", () => {
  const image = new URL(DEFAULT_OG_IMAGE);
  assert.equal(image.origin, SITE_ORIGIN);
  const localImage = new URL("../../public" + image.pathname, import.meta.url);
  const size = statSync(localImage).size;
  assert.ok(size > 0 && size < 250_000, `Share image is ${size} bytes`);
});
