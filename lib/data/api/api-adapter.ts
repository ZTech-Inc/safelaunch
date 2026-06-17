// To use a real API: implement each method against ${process.env.API_BASE_URL},
// then set DATA_SOURCE=api in .env.local.
// Example:
//   listTokens: () =>
//     fetch(`${process.env.API_BASE_URL}/tokens`).then((r) => r.json()),
//   getToken: (id) =>
//     fetch(`${process.env.API_BASE_URL}/tokens/${id}`).then((r) => r.json()),

import type { DataAdapter } from "../adapter";
import { NotImplemented } from "../adapter";

export const apiAdapter: DataAdapter = {
  listTokens: () => { throw new NotImplemented("api.listTokens"); },
  getToken: () => { throw new NotImplemented("api.getToken"); },
  getTokenBySlug: () => { throw new NotImplemented("api.getTokenBySlug"); },
  listServices: () => { throw new NotImplemented("api.listServices"); },
  getService: () => { throw new NotImplemented("api.getService"); },
  listTestimonials: () => { throw new NotImplemented("api.listTestimonials"); },
  listTeam: () => { throw new NotImplemented("api.listTeam"); },
  listLaunches: () => { throw new NotImplemented("api.listLaunches"); },
  getLaunch: () => { throw new NotImplemented("api.getLaunch"); },
  submitInquiry: () => { throw new NotImplemented("api.submitInquiry"); },
};
