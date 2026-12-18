// Integrity checks for every Packwiz pack: what `packwiz refresh` would produce must match what is committed,
// and every mod must be installable from its metadata.
import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dir, "..", "Packwiz");
const PACKS = readdirSync(ROOT).filter(
  (d) => d !== "exports" && statSync(join(ROOT, d)).isDirectory(),
);
const HEX_LEN: Record<string, number> = { sha1: 40, sha256: 64, sha512: 128, md5: 32 };

const toml = (path: string): any => Bun.TOML.parse(readFileSync(path, "utf8"));
const hash = (format: string, path: string) =>
  createHash(format).update(readFileSync(path)).digest("hex");

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

test("found packs to check", () => {
  expect(PACKS.length).toBeGreaterThan(0);
});

describe.each(PACKS)("pack %s", (name) => {
  const dir = join(ROOT, name);
  const pack = toml(join(dir, "pack.toml"));
  const index = toml(join(dir, pack.index.file));
  const entries: { file: string; hash: string; metafile?: boolean }[] = index.files;
  const mods = entries.filter((e) => e.metafile);

  test("pack.toml has the required fields", () => {
    expect(pack.name).toBe("Developer's Toolkit");
    expect(pack.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(pack["pack-format"]).toMatch(/^packwiz:/);
    expect(pack.versions.fabric).toMatch(/^\d+\.\d+\.\d+$/);
  });

  test("folder name matches the Minecraft version", () => {
    expect(pack.versions.minecraft).toBe(name);
  });

  test("pack.toml hash matches index.toml", () => {
    expect(hash(pack.index["hash-format"], join(dir, pack.index.file))).toBe(pack.index.hash);
  });

  test("every indexed file exists with a matching hash", () => {
    const bad = entries.filter((e) => {
      const p = join(dir, e.file);
      return !existsSync(p) || hash(index["hash-format"], p) !== e.hash;
    });
    expect(bad.map((e) => e.file)).toEqual([]);
  });

  test("no file in the pack is missing from the index", () => {
    const indexed = new Set(entries.map((e) => e.file));
    const skip = new Set(["pack.toml", pack.index.file]);
    // shortcut: ignores only .DS_Store, not .packwizignore patterns; parse that file if a pack starts using it.
    const stray = walk(dir)
      .map((p) => relative(dir, p))
      .filter((f) => !skip.has(f) && !f.endsWith(".DS_Store") && !indexed.has(f));
    expect(stray).toEqual([]);
  });

  test("index has no duplicate entries", () => {
    const files = entries.map((e) => e.file);
    expect(files.length).toBe(new Set(files).size);
  });

  test("has mods", () => {
    expect(mods.length).toBeGreaterThan(0);
  });

  test.each(mods.map((m) => m.file))("%s is valid mod metadata", (file) => {
    const mod = toml(join(dir, file));
    expect(mod.name).toBeString();
    expect(mod.filename).toMatch(/\.(jar|zip)$/);
    expect(["client", "server", "both"]).toContain(mod.side);
    expect(mod.download.url).toMatch(/^https:\/\//);
    expect(mod.download.hash).toMatch(new RegExp(`^[0-9a-f]{${HEX_LEN[mod.download["hash-format"]]}}$`));
  });

  test("no two mods install the same jar or project", () => {
    const parsed = mods.map((m) => toml(join(dir, m.file)));
    const filenames = parsed.map((m) => m.filename);
    const projects = parsed.map((m) => m.update?.modrinth?.["mod-id"]).filter(Boolean);
    expect(filenames.length).toBe(new Set(filenames).size);
    expect(projects.length).toBe(new Set(projects).size);
  });
});

test("export script version matches the newest pack", () => {
  const script = readFileSync(join(ROOT, "..", "Scripts", "exports.sh"), "utf8");
  const exported = script.match(/^VERSION="(.+)"$/m)?.[1];
  const newest = PACKS.map((p) => toml(join(ROOT, p, "pack.toml")).version).sort(Bun.semver.order).at(-1);
  expect(exported).toBe(newest);
});
