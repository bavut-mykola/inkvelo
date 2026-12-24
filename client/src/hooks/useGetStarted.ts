import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/auth.store";

export function useGetStarted() {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  return function () {
    if (user) {
      navigate("/workspace");
    } else {
      navigate("/auth");
    }
  };
}
