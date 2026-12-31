import { create } from "zustand";

export type FolderData = {
  id: string;
  account_id: string;
  parent_id: string | null;
  name: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

type FoldersStore = {
  folders: FolderData[];
  addFolder: (folder: FolderData) => void;
  updateFolder: (folder: FolderData) => void;
  removeFolder: (folderId: string) => void;
  setFolders: (folders: FolderData[]) => void;
};

export const useFoldersStore = create<FoldersStore>((set) => ({
  folders: [],
  addFolder: (folder) =>
    set((state) => ({
      folders: [...state.folders, folder],
    })),
  updateFolder: (folder) =>
    set((state) => ({
      folders: state.folders.map((item) =>
        item.id === folder.id ? folder : item,
      ),
    })),
  removeFolder: (folderId) => {
    set((state) => ({
      folders: state.folders.filter((item) => item.id !== folderId),
    }));
  },
  setFolders: (folders) => set({ folders }),
}));
