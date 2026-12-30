import { describe, expect, test } from "bun:test";
import manifest from "../manifest.json";

// Users get what is on the release branch. Every address handed to them has to say so.
const read = (name: string) => Bun.file(`${import.meta.dir}/../${name}`).text();
const BRANCH = "release";
const addresses = (text: string) =>
  [...text.matchAll(/raw\.githubusercontent\.com\/Repturret\/lyrics-furigana\/([^/]+)\//g)].map(
    (match) => match[1]
  );

describe("what users are given", () => {
  test("the listing takes its files from the release branch", () => {
    expect(manifest[0].branch).toBe(BRANCH);
  });

  test.each(["lyrics-furigana-loader.js", "README.md", "README.ko.md"])(
    "%s points only at the release branch",
    async (name) => {
      const branches = addresses(await read(name));
      expect(branches.length).toBeGreaterThan(0);
      expect(branches.filter((branch) => branch !== BRANCH)).toEqual([]);
    }
  );
});
