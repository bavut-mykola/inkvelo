import styles from "./fileContextMenu.module.scss";
import { useState } from "react";
import { Fragment } from "react/jsx-runtime";

type FileContextMenuProps = {
  x: number;
  y: number;
  items: ContextMenuItem[];
};

type ContextMenuItem = {
  label: string;
  icon?: string;
  onClick: () => void;
  danger?: boolean;
  divider?: boolean;
};

function FileContextMenu({ x, y, items }: FileContextMenuProps) {
  return (
    <div
      className={styles.contextMenu}
      style={{ left: x, top: y }}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item) => (
        <Fragment key={item.label}>
          {item.divider && <div className={styles.divider}></div>}
          <button
            type="button"
            onClick={item.onClick}
            className={item.danger ? styles.deleteButton : ""}
          >
            {item.icon && <img src={item.icon} />}
            {item.label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

export default FileContextMenu;
