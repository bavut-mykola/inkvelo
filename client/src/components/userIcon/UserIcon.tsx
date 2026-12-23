import { generateIcon } from "../../utils/generateIcon";
import styles from "./userIcon.module.scss";

function UserIcon({ email, size = 36 }: { email: string; size?: number }) {
  const icon = generateIcon(email);

  return (
    <div
      className={styles.userAvatar}
      style={{
        backgroundColor: icon.color,
        width: size,
        height: size,
        fontSize: size * 0.45,
      }}
    >
      <span>{icon.letter}</span>
    </div>
  );
}

export default UserIcon;
