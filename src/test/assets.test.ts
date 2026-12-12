import { describe, expect, it } from "vitest";
import hero from "@/assets/hero-anime.jpg.asset.json";
import solo from "@/assets/solo-anime.jpg.asset.json";
import { assetUrl } from "@/lib/assets";

describe("externally hosted portfolio images", () => {
  it.each([hero, solo])("keeps $original_filename off the Vercel origin", (asset) => {
    const resolved = new URL(assetUrl(asset), "https://dennystwn.vercel.app");
    expect(resolved.origin).toBe("https://id-preview--f243007e-383c-5019-9815-d66f0faf5650.lovable.app");
    expect(resolved.pathname).toBe(asset.url);
  });

  it("preserves existing absolute asset URLs", () => {
    expect(assetUrl({ url: "https://example.org/image.jpg" })).toBe("https://example.org/image.jpg");
  });
});