import editor from "../../../assets/documentation/editor.png";

export const introduction = {
  title: "Introduction",
  category: "Getting started",
  path: "/documentation",
  summary: "Learn how Inkvelo organizes your files, how the editor fits together, and what to do first when you open a blank canvas.",
  sections: [
    {
      id: "what-is-inkvelo",
      title: "What is Inkvelo?",
      text: "Inkvelo is a design workspace for creating and refining visual work. Your workspace holds design files and assets. The editor is where you draw, arrange and style the layers inside a file.",
    },
    {
      id: "create",
      title: "What you can create",
      text: "Use shapes, vectors, text and images to compose a design. Frames give related elements a boundary so you can work on an individual screen or composition.",
      bullets: [
        "Design an interface screen by combining text, shapes and images inside a frame.",
        "Build a brand composition using typography and color.",
        "Draw original shapes and vector artwork for a layout.",
      ],
    },
    {
      id: "workspace",
      title: "Workspace and editor",
      text: "Start in the workspace to find an existing file or create one. Use folders to organize related files and Assets to find reusable material. Opening a file takes you to the editor. Within a file, pages organize work and the Layers panel shows the structure of the current page.",
    },
    {
      id: "first-file",
      title: "Create your first design file",
      steps: [
        "Open the workspace and create a design file. Give it a name that describes what you’re making.",
        "In the editor, choose the Frame tool and drag on the canvas to define your working area.",
        "Add a shape or text layer inside the frame. Select the layer to edit its properties on the right.",
        "Check the layer hierarchy on the left before you add more elements.",
      ],
    },
    {
      id: "explore",
      title: "Explore the editor",
      text: "The toolbar offers creation and selection tools. On the left, switch between Layers and Assets. The canvas is the working area. The properties panel on the right reflects the selected layer and lets you adjust its appearance and geometry.",
      images: [{ src: editor, alt: "Inkvelo editor with a blank canvas", width: 784, height: 509 }],
      caption: "The Inkvelo editor with Layers and Assets on the left, the canvas in the center, and selection properties on the right.",
      callout: { label: "Note", text: "If a property is missing, check which layer is selected. Frames and individual shapes expose different controls." },
    },
    {
      id: "next",
      title: "Recommended next steps",
      text: "Learn to read the layer tree before you start nesting frames. Once you can select a frame and its children confidently, use Auto Layout to manage repeated spacing.",
    },
  ],
};
