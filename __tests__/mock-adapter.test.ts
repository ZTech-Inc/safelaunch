import { describe, it, expect } from "vitest";
import { mockAdapter } from "@/lib/data/mock/mock-adapter";

// mockAdapter is the default singleton export (not a class). All methods are
// async and resolve through settle(), which has zero artificial latency in test.

describe("mockAdapter", () => {
  it("listTokens returns 10 tokens", async () => {
    const tokens = await mockAdapter.listTokens();
    expect(tokens).toHaveLength(10);
  });

  it("getTokenBySlug returns token for valid slug", async () => {
    // The first token in data.ts has slug "safevault-protocol" and symbol "SVLT".
    const token = await mockAdapter.getTokenBySlug("safevault-protocol");
    expect(token).toBeDefined();
    expect(token?.symbol).toBe("SVLT");
  });

  it("getTokenBySlug returns null for unknown slug", async () => {
    const token = await mockAdapter.getTokenBySlug("nonexistent");
    expect(token).toBeNull();
  });

  it("listServices returns 4 tiers", async () => {
    const services = await mockAdapter.listServices();
    expect(services).toHaveLength(4);
    const slugs = services.map((s) => s.slug);
    expect(slugs).toContain("basic");
    expect(slugs).toContain("standard");
    expect(slugs).toContain("premium");
    expect(slugs).toContain("retainer");
  });

  it("listTestimonials returns 3 records", async () => {
    const testimonials = await mockAdapter.listTestimonials();
    expect(testimonials).toHaveLength(3);
    testimonials.forEach((t) => {
      expect(t.authorName).toBeTruthy();
      expect(t.quote).toBeTruthy();
    });
  });

  it("listTeam returns 4 members", async () => {
    const team = await mockAdapter.listTeam();
    expect(team).toHaveLength(4);
    const names = team.map((m) => m.name);
    expect(names).toContain("Halvard Brun");
    expect(names).toContain("Mireille Okonkwo");
  });

  it("submitInquiry returns ok:true with an inq_ reference", async () => {
    // InquiryInput uses contactName/contactEmail (not fullName/email).
    const result = await mockAdapter.submitInquiry({
      contactName: "Test Founder",
      contactEmail: "test@example.com",
      tier: "standard",
      tokenName: "TestToken",
      tokenSymbol: "TEST",
      chain: "ETH",
      totalSupply: 1_000_000,
      projectBrief: "A test inquiry for QA purposes.",
      referralSource: "other",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      // The mock adapter generates an inq_ id; the server action wraps this in
      // an SL-XXXX reference. Here we test the adapter layer directly.
      expect(result.id).toMatch(/^inq_/);
    }
  });
});
