import { deleteExpiredTrashFiles } from "../repositories/trash.repository.js";

export function startTrashCleanup() {
  setInterval(
    async () => {
      try {
        await deleteExpiredTrashFiles();
      } catch (error) {
        console.error(error);
      }
    },
    60 * 60 * 1000,
  );
}
