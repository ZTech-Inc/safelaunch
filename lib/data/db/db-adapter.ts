// To use a database: wire up a db client (e.g. Prisma, Drizzle, Postgres.js)
// and implement each method, then set DATA_SOURCE=db in .env.local.
// Example with Prisma:
//   listTokens: () => prisma.token.findMany(),
//   getToken: (id) => prisma.token.findUnique({ where: { id } }),

import type { DataAdapter } from "../adapter";
import { NotImplemented } from "../adapter";

export const dbAdapter: DataAdapter = {
  listTokens: () => { throw new NotImplemented("db.listTokens"); },
  getToken: () => { throw new NotImplemented("db.getToken"); },
  getTokenBySlug: () => { throw new NotImplemented("db.getTokenBySlug"); },
  listServices: () => { throw new NotImplemented("db.listServices"); },
  getService: () => { throw new NotImplemented("db.getService"); },
  listTestimonials: () => { throw new NotImplemented("db.listTestimonials"); },
  listTeam: () => { throw new NotImplemented("db.listTeam"); },
  listLaunches: () => { throw new NotImplemented("db.listLaunches"); },
  getLaunch: () => { throw new NotImplemented("db.getLaunch"); },
  submitInquiry: () => { throw new NotImplemented("db.submitInquiry"); },
};
