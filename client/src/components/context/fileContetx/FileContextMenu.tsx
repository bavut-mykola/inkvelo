import styles from "./fileContextMenu.module.scss";

import externalLinkIcon from "../../../assets/icons/external-link-icon.svg";
import pencilIcon from "../../../assets/icons/pencil-icon.svg";
import copyIcon from "../../../assets/icons/copy-icon.svg";

type FileContextMenuProps = {
  x: number;
  y: number;
  onOpen: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

function FileContextMenu({
  x,
  y,
  onOpen,
  onRename,
  onDuplicate,
  onDelete,
}: FileContextMenuProps) {
  return (
    <div
      className={styles.contextMenu}
      style={{ left: x, top: y }}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => e.stopPropagation()}
    >
      <button type="button" onClick={onOpen}>
        <img src={externalLinkIcon} alt="" />
        Open
      </button>

      <button type="button" onClick={onRename}>
        <img src={pencilIcon} alt="" />
        Rename
      </button>

      <button type="button" onClick={onDuplicate}>
        <img src={copyIcon} alt="" />
        Duplicate
      </button>

      <div className={styles.divider} />

      <button type="button" className={styles.deleteButton} onClick={onDelete}>
        Move to trash
      </button>
    </div>
  );
}

export default FileContextMenu;
