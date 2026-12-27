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
  setFolders: (folders: FolderData[]) => void;
};

export const useFoldersStore = create<FoldersStore>((set) => ({
  folders: [],
  addFolder: (folder) =>
    set((state) => ({
      folders: [...state.folders, folder],
    })),
  setFolders: (folders) => set({ folders }),
}));
