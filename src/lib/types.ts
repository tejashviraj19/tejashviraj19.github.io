export type MediaKind = "photo" | "render" | "concept" | "diagram" | "screenshot" | "illustration";

export interface Media {
  src: string;
  alt: string;
  caption: string;
  kind: MediaKind;
  /** hide automatically if the matching flag in site.disclosure is false */
  gate?: "conceptRender" | "boardPhotos";
  portrait?: boolean;
}

export interface Spec {
  label: string;
  value: string;
  /** where the fact was verified – shown on the page as provenance */
  source: string;
}

export interface FlowSpec {
  inputs: { title: string; note?: string }[];
  core: { title: string; note?: string }[];
  outputs: { title: string; note?: string }[];
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  short: string;
  kicker: string;
  category: "Hardware" | "Embedded" | "IoT" | "Biomedical" | "Software";
  period: string;
  role: string;
  featured?: boolean;
  summary: string;
  overview: string[];
  problem?: string;
  approach?: { title: string; body: string }[];
  flow?: FlowSpec;
  specs?: Spec[];
  components?: { group: string; items: string[] }[];
  tools: string[];
  contribution?: string[];
  /** main image, shown first on the case-study page */
  cover?: Media;
  media?: Media[];
  links?: { label: string; href: string }[];
  disclosure?: string;
  /** shown on cards as a short "evidence" line */
  evidence: string;
  /** card art for projects with no photograph */
  plate?: string[];
  interactive?: "seisou";
}
