import { describe, it, expect } from "vitest";
import { images, getImage } from "@/lib/images";

describe("images manifest", () => {
  it("home.hero.ambient has light and dark src", () => {
    const slot = images["home.hero.ambient"];
    expect(slot).toBeDefined();
    // Themed entry has light and dark strings, not a single src.
    expect("light" in slot).toBe(true);
    expect("dark" in slot).toBe(true);
  });

  it("all four team portrait slots exist", () => {
    const slots = [
      "about.team.portrait.halvard",
      "about.team.portrait.mireille",
      "about.team.portrait.dorin",
      "about.team.portrait.sasha",
    ] as const;
    slots.forEach((slot) => {
      expect(images[slot]).toBeDefined();
    });
  });

  it("getImage on a static entry returns an object with src and alt", () => {
    const img = getImage(images["about.team.portrait.halvard"], "light");
    expect(img.src).toBeTruthy();
    expect(img.alt).toBeTruthy();
    expect(img.width).toBeGreaterThan(0);
    expect(img.height).toBeGreaterThan(0);
  });

  it("getImage on a themed entry resolves light src when theme is light", () => {
    const entry = images["home.hero.ambient"];
    const light = getImage(entry, "light");
    const dark = getImage(entry, "dark");
    // Both resolve to a non-empty URL; light and dark point at different IDs.
    expect(light.src).toBeTruthy();
    expect(dark.src).toBeTruthy();
    expect(light.src).not.toBe(dark.src);
  });

  it("site.og.default static entry exists with non-empty src", () => {
    const slot = images["site.og.default"];
    expect(slot).toBeDefined();
    expect("src" in slot).toBe(true);
    if ("src" in slot) {
      expect(slot.src).toBeTruthy();
    }
  });
});
