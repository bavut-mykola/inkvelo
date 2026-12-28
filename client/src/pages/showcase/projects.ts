import petal from "../../assets/showcases/gallery/petal-season-artwork.png";
import casa from "../../assets/showcases/gallery/casa-sol-artwork.png";
import grove from "../../assets/showcases/gallery/orange-grove-artwork.png";
import offbeat from "../../assets/showcases/gallery/offbeat-artwork.png";
import lido from "../../assets/showcases/gallery/lido-artwork.png";
import ebb from "../../assets/showcases/gallery/ebb-artwork.png";
import overtone from "../../assets/showcases/gallery/overtone-artwork.png";
import night from "../../assets/showcases/gallery/night-crossing-artwork.png";
import counterform from "../../assets/showcases/gallery/counterform-artwork.png";
import motion from "../../assets/showcases/gallery/in-motion-artwork.png";
import ceramics from "../../assets/showcases/gallery/earth-air-artwork.png";
import wings from "../../assets/showcases/gallery/paper-wings-artwork.png";
import ebbPreview from "../../assets/showcases/previews/ebb-artwork.png";
import nightPreview from "../../assets/showcases/previews/night-crossing-artwork.png";

export const categories = {
  all: "All work",
  "graphic-design": "Graphic design",
  "web-design": "Web design",
  "brand-identity": "Brand identity",
  illustration: "Illustration",
  typography: "Typography",
};

export type Project = {
  title: string;
  category: Exclude<keyof typeof categories, "all">;
  artwork: string;
  description: string;
  preview?: string;
  detail?: string;
};

export const projects: Project[] = [
  {
    title: "Petal Season",
    category: "graphic-design",
    artwork: petal,
    description: "A botanical poster in two inks.",
  },
  {
    title: "Casa Sol",
    category: "web-design",
    artwork: casa,
    description: "An architectural journal about shade and light.",
  },
  {
    title: "Orange Grove",
    category: "illustration",
    artwork: grove,
    description: "Gouache, citrus trees and a quiet afternoon.",
  },
  {
    title: "Offbeat",
    category: "typography",
    artwork: offbeat,
    description: "A rhythm study in condensed type.",
  },
  {
    title: "Lido",
    category: "brand-identity",
    artwork: lido,
    description: "Pantry packaging inspired by the Italian coast.",
  },
  {
    title: "Ebb",
    category: "graphic-design",
    artwork: ebb,
    preview: ebbPreview,
    description: "A collection of sea poems pairs a storm photograph with a title that recedes into the spray.",
  },
  {
    title: "Overtone",
    category: "brand-identity",
    artwork: overtone,
    detail: "/showcase/overtone",
    description: "An identity for a series of listening sessions.",
  },
  {
    title: "Night Crossing",
    category: "illustration",
    artwork: night,
    preview: nightPreview,
    description: "A woodcut study in indigo and gold. A bend in the river draws the eye from the foreground to the moonlit peaks.",
  },
  {
    title: "Counterform",
    category: "typography",
    artwork: counterform,
    description: "A letter specimen built from negative space.",
  },
  {
    title: "In Motion",
    category: "graphic-design",
    artwork: motion,
    description: "A dance programme caught between gestures.",
  },
  {
    title: "Earth & Air",
    category: "web-design",
    artwork: ceramics,
    description: "A digital catalogue of hand-built ceramics.",
  },
  {
    title: "Paper Wings",
    category: "illustration",
    artwork: wings,
    description: "A small atlas of imaginary moths.",
  },
];
