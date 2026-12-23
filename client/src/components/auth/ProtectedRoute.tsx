import { useState, useEffect } from "react";
import { useAuthStore } from "../../stores/auth.store";
import { Navigate, Outlet } from "react-router-dom";
import PageSkeleton from "./PageSkeleton";
import styles from "./protectedRoute.module.scss";

// checking user session before granting access to protected routes
function ProtectedRoute() {
  const [authStatus, setAuthStatus] = useState<
    "checking" | "authenticated" | "unauthenticated" | "error"
  >("checking");

  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  async function checkAuth() {
    try {
      setAuthStatus("checking");

      const req = await fetch("/api/auth/me", { credentials: "include" });

      const result = await req.json();

      if (req.status === 200) {
        setAuthStatus("authenticated");
        setUser(result);
      } else if (req.status === 401) {
        setAuthStatus("unauthenticated");
        clearUser();
      } else {
        setAuthStatus("error");
      }
    } catch (error) {
      setAuthStatus("error");
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  if (authStatus === "checking") {
    return <PageSkeleton />;
  }

  if (authStatus === "unauthenticated") {
    return <Navigate to="/auth" replace />;
  }

  if (authStatus === "authenticated") {
    return <Outlet />;
  }

  if (authStatus === "error") {
    return (
      <main className={styles.errorPage}>
        <div className={styles.errorCard}>
          <p role="alert">Unable to verify your session.</p>
          <button type="button" onClick={checkAuth}>
            Try again
          </button>
        </div>
      </main>
    );
  }
}

export default ProtectedRoute;
