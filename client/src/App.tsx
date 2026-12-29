import { useSyncExternalStore } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import Features from "./pages/features/Features";
import GraphicDesign from "./pages/graphicDesign/GraphicDesign";
import Showcase from "./pages/showcase/Showcase";
import Overtone from "./pages/showcase/Overtone";
import Auth from "./pages/auth/Auth";
import Workspace from "./pages/workspace/Workspace";
import Settings from "./pages/settings/Settings";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import StatusPage from "./pages/status/StatusPage";
import ConfirmEmail from "./pages/confirmEmail/ConfirmEmail";
import ResetPassword from "./pages/resetPassword/ResetPassword";
import WorkspaceLayout from "./layouts/WorkspaceLayout";

const smallScreen = window.matchMedia("(width < 1279px)");

function subscribeToScreenSize(onChange: () => void) {
  smallScreen.addEventListener("change", onChange);
  return () => smallScreen.removeEventListener("change", onChange);
}

function App() {
  const isSmallScreen = useSyncExternalStore(
    subscribeToScreenSize,
    () => smallScreen.matches,
  );

  if (isSmallScreen && !import.meta.env.DEV) {
    return <StatusPage variant="smallScreen" />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />
      <Route
        path="/features"
        element={
          <>
            <Navbar />
            <Features />
            <Footer />
          </>
        }
      />
      <Route
        path="/showcase"
        element={
          <>
            <Navbar />
            <Showcase />
            <Footer />
          </>
        }
      />
      <Route
        path="/showcase/overtone"
        element={
          <>
            <Navbar />
            <Overtone />
            <Footer />
          </>
        }
      />
      <Route
        path="/explore/graphic-design"
        element={
          <>
            <Navbar />
            <GraphicDesign />
            <Footer />
          </>
        }
      />
      <Route path="/auth" element={<Auth />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<WorkspaceLayout />}>
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<StatusPage variant="notFound" />} />
    </Routes>
  );
}

export default App;
