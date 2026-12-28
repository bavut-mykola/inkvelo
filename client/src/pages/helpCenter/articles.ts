export const firstDesign = "/help-center/creating-your-first-design-file";

export const articles = [
  {
    title: "Creating your first design file",
    description: "Start a blank file from your workspace and give it a name.",
    category: "Getting started",
    href: firstDesign,
  },
  {
    title: "Getting familiar with the Inkvelo editor",
    description: "Find your tools, layers and object properties around the canvas.",
    category: "Editor",
    href: firstDesign + "#editor",
  },
  {
    title: "Working with layers and groups",
    description: "Reorder objects, group a selection and rename layers as you go.",
    category: "Editor",
    href: firstDesign + "#layers",
  },
  {
    title: "Creating and organizing frames",
    description: "Use frames to structure your canvas and manage related elements.",
    category: "Editor",
    href: firstDesign + "#frame",
  },
  {
    title: "Understanding Auto Layout",
    description: "Set padding, alignment and spacing for objects inside a container.",
    category: "Layout",
    href: "/explore/web-design",
  },
  {
    title: "Working with components and instances",
    description: "Reuse a component and override properties on individual instances.",
    category: "Components",
    href: "/explore/web-design",
  },
  {
    title: "Creating reusable styles and variables",
    description: "Save common styles and bind object properties to variables.",
    category: "Styles",
    href: "/explore/colour-tools",
  },
  {
    title: "Using colour fills and gradients",
    description: "Choose a fill and adjust its gradient stops, direction and opacity.",
    category: "Colour",
    href: "/explore/colour-tools",
  },
  {
    title: "Managing files and folders",
    description: "Move files into folders and find designs you opened recently.",
    category: "Workspace",
    href: "/workspace",
  },
  {
    title: "Exporting your designs",
    description: "Choose an object or frame and check its settings before export.",
    category: "Export",
    href: firstDesign + "#export",
  },
  {
    title: "Understanding version history",
    description: "Preview an earlier version or name a milestone before restoring it.",
    category: "Files",
    href: "/documentation",
  },
  {
    title: "Essential keyboard shortcuts",
    description: "Speed up common actions such as selecting, grouping and zooming.",
    category: "Shortcuts",
    href: "/shortcuts",
  },
];

export const searchEntries = [
  ...articles,
  { title: "Documentation", category: "Resources", description: "Look up tools, settings and workflows.", href: "/documentation" },
  { title: "Tutorials", category: "Resources", description: "Follow a project from a blank canvas to export.", href: "/tutorials" },
  { title: "Account & settings", category: "Account", description: "Manage your profile and preferences.", href: "/settings" },
  { title: "Support", category: "Support", description: "Tell us what you’re working on and where you got stuck.", href: "/support" },
];
