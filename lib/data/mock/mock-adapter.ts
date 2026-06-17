import type { DataAdapter } from "../adapter";
import { tokens, services, testimonials, team, launches } from "./data";

const ARTIFICIAL_LATENCY_MS = 0; // bump to ~150 to exercise loading states in dev

async function settle<T>(value: T): Promise<T> {
  if (ARTIFICIAL_LATENCY_MS > 0)
    await new Promise((r) => setTimeout(r, ARTIFICIAL_LATENCY_MS));
  return value;
}

export const mockAdapter: DataAdapter = {
  listTokens: () => settle(tokens),
  getToken: (id) => settle(tokens.find((t) => t.id === id) ?? null),
  getTokenBySlug: (slug) => settle(tokens.find((t) => t.slug === slug) ?? null),
  listServices: () => settle(services),
  getService: (slug) => settle(services.find((s) => s.slug === slug) ?? null),
  listTestimonials: () => settle(testimonials),
  listTeam: () => settle(team),
  listLaunches: () => settle(launches),
  getLaunch: (slug) => settle(launches.find((l) => l.slug === slug) ?? null),
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  submitInquiry: async (_input) =>
    settle({
      ok: true as const,
      id: `inq_${Math.random().toString(36).slice(2, 10)}`,
    }),
};
