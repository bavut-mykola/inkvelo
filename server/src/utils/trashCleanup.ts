import { cleanupExpiredTrash } from "../services/trash.service.js";

export function startTrashCleanup() {
  setInterval(
    async () => {
      try {
        await cleanupExpiredTrash();
      } catch (error) {
        console.error(error);
      }
    },
    60 * 60 * 1000,
  );
}
