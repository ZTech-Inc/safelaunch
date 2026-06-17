import type {
  Token,
  Service,
  Testimonial,
  TeamMember,
  Launch,
  InquiryInput,
} from "./types";

export interface DataAdapter {
  listTokens(): Promise<Token[]>;
  getToken(id: string): Promise<Token | null>;
  getTokenBySlug(slug: string): Promise<Token | null>;
  listServices(): Promise<Service[]>;
  getService(slug: Service["slug"]): Promise<Service | null>;
  listTestimonials(): Promise<Testimonial[]>;
  listTeam(): Promise<TeamMember[]>;
  listLaunches(): Promise<Launch[]>;
  getLaunch(slug: string): Promise<Launch | null>;
  submitInquiry(input: InquiryInput): Promise<{ ok: true; id: string }>;
}

export class NotImplemented extends Error {
  constructor(method: string) {
    super(
      `${method} is not implemented for this data source yet. Set DATA_SOURCE=mock in .env.local to use the mock adapter, or implement the method in the appropriate adapter file.`
    );
    this.name = "NotImplemented";
  }
}
