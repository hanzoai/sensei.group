import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CASE_STUDIES,
  CASE_STUDY_SLUGS,
  getCaseStudyBySlugOrId,
} from "../src/data/caseStudies.ts";
import {
  CLIENT_LOGOS,
  GROWTH_LOOP_STAGES,
  HANZO_STACK_PRIMITIVES,
  IMPACT_METRICS,
  KINETIC_ACTS,
  KINETIC_FRAMES,
  PRACTICE_AREAS,
  STUDIO_PHOTOS,
} from "../src/data/agencyContent.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");

function assertPublicAssetExists(assetUrl: string) {
  assert.ok(assetUrl.startsWith("/"), `Asset URL must be root-relative: ${assetUrl}`);
  const fullPath = path.join(PUBLIC_DIR, assetUrl.slice(1));
  assert.ok(fs.existsSync(fullPath), `Missing public asset: ${assetUrl} (${fullPath})`);
  const stat = fs.statSync(fullPath);
  assert.ok(stat.size > 0, `Empty public asset: ${assetUrl}`);
}

function walkTsFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      walkTsFiles(full, acc);
    } else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry)) {
      acc.push(full);
    }
  }
  return acc;
}

test("All 11 iconic OG case studies exist with valid slugs, numeric IDs, nextSlug chain, and live assets", () => {
  const expectedSlugs = [
    "triller",
    "damon",
    "skully",
    "bellabeat",
    "casper",
    "cover",
    "arca",
    "kanoa",
    "myle",
    "unikoin",
    "wolf",
  ];
  assert.equal(CASE_STUDIES.length, 11);
  assert.deepEqual([...CASE_STUDY_SLUGS].sort(), [...expectedSlugs].sort());

  for (const cs of CASE_STUDIES) {
    assert.equal(getCaseStudyBySlugOrId(cs.slug)?.slug, cs.slug);
    assert.equal(getCaseStudyBySlugOrId(String(cs.id))?.slug, cs.slug);
    assert.ok(getCaseStudyBySlugOrId(cs.nextSlug), `Broken nextSlug on ${cs.slug}: ${cs.nextSlug}`);
    assertPublicAssetExists(cs.overviewImage);
    assertPublicAssetExists(cs.detailImage);
    if (cs.logoPath) assertPublicAssetExists(cs.logoPath);
    assert.ok(cs.strategy.length >= 3, `${cs.slug} needs strategy items`);
    assert.ok(cs.results.length >= 3, `${cs.slug} needs result items`);
  }
  assert.equal(getCaseStudyBySlugOrId("non-existent-slug"), undefined);
});

test("All 20 OG client & partner marks exist in public/assets/companies/", () => {
  assert.equal(CLIENT_LOGOS.length, 20);
  const ids = new Set<string>();
  for (const logo of CLIENT_LOGOS) {
    assert.ok(!ids.has(logo.id), `Duplicate logo id: ${logo.id}`);
    ids.add(logo.id);
    assertPublicAssetExists(logo.src);
    if (logo.caseStudySlug) {
      assert.ok(getCaseStudyBySlugOrId(logo.caseStudySlug), `Invalid caseStudySlug on logo ${logo.id}`);
    }
  }
});

test("All 125 OG kinetic animation frames, hero black-circle, and studio photos exist", () => {
  assert.equal(KINETIC_FRAMES.length, 125);
  assert.equal(KINETIC_ACTS.length, 3);
  for (const frame of KINETIC_FRAMES) {
    assertPublicAssetExists(frame);
  }
  assertPublicAssetExists("/assets/content/black-circle.png");
  assert.equal(STUDIO_PHOTOS.length, 3);
  for (const photo of STUDIO_PHOTOS) {
    assertPublicAssetExists(photo.src);
  }
});

test("Agency content preserves authentic OG impact metrics, 4 practice areas, and 9 Hanzo Growth System primitives", () => {
  assert.deepEqual(
    IMPACT_METRICS.map((m) => m.target),
    [11, 100, 1_000_000_000, 120]
  );
  assert.equal(PRACTICE_AREAS.length, 4);
  assert.equal(GROWTH_LOOP_STAGES.length, 4);
  assert.equal(HANZO_STACK_PRIMITIVES.length, 9);
  const primitiveNames = new Set(HANZO_STACK_PRIMITIVES.map((p) => p.name));
  for (const expected of ["Insights", "Campaigns", "CRM", "Social", "Marketing", "Flow", "Kai", "Enso", "Science"]) {
    assert.ok(primitiveNames.has(expected), `Missing Hanzo primitive: ${expected}`);
  }
});

test(".well-known/mcp.json and llms.txt preserve HIP-1349 hire_sensei metadata", () => {
  const mcpRaw = fs.readFileSync(path.join(PUBLIC_DIR, ".well-known/mcp.json"), "utf8");
  const mcp = JSON.parse(mcpRaw);
  assert.equal(mcp.name, "sensei-group");
  assert.equal(mcp.gate.minLevel, 3);
  assert.equal(mcp.gate.maxLevel, 9);
  assert.equal(mcp.gate.chain, "eip155:36963");
  assert.equal(mcp.tools[0].name, "hire_sensei");

  const llms = fs.readFileSync(path.join(PUBLIC_DIR, "llms.txt"), "utf8");
  assert.ok(llms.includes("hire_sensei"));
  assert.ok(llms.includes("eip155:36963"));
  assert.ok(llms.includes("https://hanzo.ai"));
});

test("Zero telemetry guarantee: src/ contains no analytics or event beacons", () => {
  const files = walkTsFiles(SRC_DIR);
  const forbidden = [
    "@hanzo/event",
    "api.hanzo.ai/v1/event",
    "googletagmanager",
    "gtag(",
    "fbq(",
    "plausible.io",
  ];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    for (const token of forbidden) {
      assert.equal(
        content.includes(token),
        false,
        `Telemetry regression: found "${token}" in ${path.relative(ROOT, file)}`
      );
    }
  }
});

test("Built dist/ emits static HTML for / and all 11 case studies without creating a 404.html catch-all", () => {
  const distDir = path.join(ROOT, "dist");
  if (!fs.existsSync(distDir)) return;

  assert.equal(fs.existsSync(path.join(distDir, "404.html")), false, "dist/404.html must NOT exist");
  assert.ok(fs.existsSync(path.join(distDir, "index.html")), "dist/index.html missing");
  assert.ok(fs.existsSync(path.join(distDir, "case-study/index.html")), "dist/case-study/index.html missing");
  for (const slug of CASE_STUDY_SLUGS) {
    assert.ok(
      fs.existsSync(path.join(distDir, `case-study/${slug}/index.html`)),
      `Missing static route dist/case-study/${slug}/index.html`
    );
  }
});
