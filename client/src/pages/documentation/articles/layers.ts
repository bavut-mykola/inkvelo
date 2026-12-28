import nestedLayers from "../../../assets/documentation/nested-layers.png";
import layerSearch from "../../../assets/documentation/layer-search.png";

export const layers = {
  title: "Working with layers",
  category: "Editor",
  path: "/documentation/working-with-layers",
  summary: "Use the Layers panel to find objects, understand what contains them, and change how they stack on the canvas.",
  sections: [
    {
      id: "understanding",
      title: "Understanding layers",
      text: "Each object in a design is a layer. Frames and groups can contain other layers. Indentation shows which objects belong to a parent. The order of sibling layers determines which objects appear in front when they overlap.",
    },
    {
      id: "selecting",
      title: "Selecting layers",
      text: "Click an object on the canvas or select its row in the Layers panel. The panel is especially useful when an object is small, covered by another object, or nested inside a parent. Check the selected row before making changes to its properties.",
    },
    {
      id: "renaming",
      title: "Renaming layers",
      text: "Open the layer’s context menu and choose Rename. Use names that describe what the layer does, such as “Product title” or “Background.” Meaningful names are easier to find in a long layer tree.",
    },
    {
      id: "reordering",
      title: "Reordering layers",
      text: "Drag a row within the layer tree to change its place among siblings. Watch the drop position and indentation before releasing. Moving a layer into a different parent changes the hierarchy as well as its stacking order.",
    },
    {
      id: "grouping",
      title: "Grouping and ungrouping",
      text: "Select the layers you want to manage together and use Group in the selection menu. Expand the group to reach individual children. When you no longer need the grouping, select the group and choose Ungroup.",
      callout: { label: "Tip", text: "Name a new group after its role in the design so it remains recognizable when collapsed." },
    },
    {
      id: "locking",
      title: "Locking and hiding layers",
      text: "Use the layer controls to lock an object while you work on nearby elements or to hide it temporarily. Return to its row to unlock it or restore visibility. Check the parent layer when a child is unexpectedly inaccessible.",
    },
    {
      id: "nested",
      title: "Working with nested layers",
      text: "Expand a frame or group in the Layers panel and follow the indentation to the object you want. Select the parent when you intend to affect the whole structure. Select a child when you intend to edit only that object.",
    },
    {
      id: "searching",
      title: "Searching for layers",
      text: "Open layer search in the Layers panel and enter part of a layer name. Use the matching rows to locate the object, then select it and check the parent before editing.",
      images: [
        { src: nestedLayers, alt: "Nested layers inside a frame", width: 286, height: 506 },
        { src: layerSearch, alt: "Layers filtered by title", width: 286, height: 506 },
      ],
      caption: "Existing Inkvelo Layers panel designs showing the nested tree and the layer search state.",
    },
  ],
};
