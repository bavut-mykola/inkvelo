import { generateIcon } from "../../utils/generateIcon";
import styles from "./userIcon.module.scss";

function UserIcon({
  email,
  size = 36,
  avatarUrl,
}: {
  email: string;
  size?: number;
  avatarUrl?: string | null;
}) {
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
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt="User avatar"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "50%",
          }}
        />
      ) : (
        <span>{icon.letter}</span>
      )}
    </div>
  );
}

export default UserIcon;
