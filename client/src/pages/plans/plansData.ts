const plus = { files: "50", storage: "10 GB", assets: "500", history: 30 };
const pro = { files: "Unlimited", storage: "50 GB", assets: "Unlimited", history: 180 };
const teamFeatures = [
  "Shared libraries",
  "Real-time collaboration",
  "Editing permissions",
  "Priority support",
];

export const plans = [
  { name: "Free", description: "For personal projects", monthly: 0, yearly: 0 },
  {
    name: "Plus",
    description: "For a growing design practice",
    monthly: 10,
    yearly: 8,
    summary: "For independent designers.",
    previous: "Free",
    features: [
      `${plus.files} design files`,
      "Unlimited pages and folders",
      `${plus.storage} cloud storage`,
      `${plus.assets} personal library assets`,
      `${plus.history}-day version history`,
      "Named versions",
      "PDF and batch export",
    ],
  },
  {
    name: "Pro",
    description: "For larger projects and teams",
    monthly: 20,
    yearly: 16,
    summary: "For professionals and teams.",
    previous: "Plus",
    features: [
      `${pro.files} design files`,
      `${pro.storage} cloud storage`,
      `${pro.assets} library assets`,
      `${pro.history}-day version history`,
      ...teamFeatures,
    ],
  },
] as const;

export type PaidPlan = Exclude<(typeof plans)[number], { name: "Free" }>;

export function comparisonRows(yearly: boolean) {
  return [
    ["Design files", yearly ? "3" : "5", plus.files, pro.files],
    ["Pages and folders", "Not specified", "Unlimited", "Unlimited"],
    ["Cloud storage", "Not specified", plus.storage, pro.storage],
    ["Personal library assets", "25", plus.assets, pro.assets],
    ["Version history", "7 days", `${plus.history} days`, `${pro.history} days`],
    ["Named versions", "—", "Included", "Included"],
    ["Export formats", yearly ? "PNG" : "PNG, SVG", "PNG, SVG, PDF", "PNG, SVG, PDF"],
    ["Batch export", "—", "Included", "Included"],
    ...teamFeatures.map((feature) => [feature, "—", "—", "Included"]),
  ];
}
