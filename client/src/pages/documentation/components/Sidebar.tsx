import { introduction, layers } from "../articles";
import styles from "../documentation.module.scss";

const groups = [
  ["Getting started", "Introduction", "Quick start", "Interface overview"],
  ["Workspace", "Files", "Folders", "Assets", "Trash"],
  ["Editor", "Canvas", "Pages", "Layers", "Selection"],
  ["Design tools", "Shapes", "Vectors", "Text", "Images"],
  ["Properties", "Fill", "Stroke", "Effects", "Transform"],
  ["Layout", "Frames", "Auto Layout", "Constraints"],
  ["Design systems", "Components", "Instances", "Styles", "Variables"],
  ["Project management", "Autosave", "Version history", "Comments"],
  ["Export", "Export settings"],
  ["Account", "Profile", "Settings", "Plans"],
];

const destinations: Record<string, string> = {
  Introduction: introduction.path,
  "Quick start": introduction.path + "#first-file",
  "Interface overview": introduction.path + "#explore",
  Files: introduction.path + "#workspace",
  Folders: introduction.path + "#workspace",
  Assets: introduction.path + "#workspace",
  Canvas: introduction.path + "#explore",
  Pages: introduction.path + "#workspace",
  Layers: layers.path,
  Selection: layers.path + "#selecting",
  Frames: introduction.path + "#first-file",
};

export default function Sidebar({ isIntro }: { isIntro: boolean }) {
  return (
    <nav className={styles.sidebar} aria-label="Documentation">
      <h2>Documentation</h2>
      {groups.map(([group, ...items]) => (
        <details key={group} open={["Getting started", "Editor", "Layout"].includes(group)}>
          <summary>{group}</summary>
          {items.map((item) => destinations[item] ? (
            <a
              key={item}
              href={destinations[item]}
              aria-current={item === (isIntro ? "Introduction" : "Layers") ? "page" : undefined}
            >
              {item}
            </a>
          ) : <span key={item} aria-disabled="true">{item}</span>)}
        </details>
      ))}
    </nav>
  );
}
