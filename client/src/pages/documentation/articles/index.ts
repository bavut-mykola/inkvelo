import { introduction } from "./introduction";
import { layers } from "./layers";

export type Section = {
  id: string;
  title: string;
  text?: string;
  bullets?: string[];
  steps?: string[];
  images?: { src: string; alt: string; width: number; height: number }[];
  caption?: string;
  callout?: { label: string; text: string };
};

export type Article = {
  title: string;
  category: string;
  path: string;
  summary: string;
  sections: Section[];
};

export const articles: Article[] = [introduction, layers];
export { introduction, layers };
