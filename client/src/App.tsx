import { useSyncExternalStore } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import About from "./pages/about/About";
import Home from "./pages/home/Home";
import FAQ from "./pages/support/FAQ";
import Support from "./pages/support/Support";
import Contact from "./pages/contact/Contact";
import LegalPage from "./pages/legal/LegalPage";
import Accessibility from "./pages/accessibility/Accessibility";
import ShortcutsPage from "./pages/shortcuts/ShortcutsPage";
import Plans from "./pages/plans/Plans";
import Features from "./pages/features/Features";
import Documentation from "./pages/documentation/Documentation";
import { articles } from "./pages/documentation/articles";
import HelpCenter from "./pages/helpCenter/HelpCenter";
import FirstDesign from "./pages/helpCenter/article/FirstDesign";
import { firstDesign } from "./pages/helpCenter/articles";
import ColourTools from "./pages/colourTools/ColourTools";
import Typography from "./pages/typography/Typography";
import Illustration from "./pages/illustration/Illustration";
import BrandIdentity from "./pages/brandIdentity/BrandIdentity";
import WebDesign from "./pages/webDesign/WebDesign";
import GraphicDesign from "./pages/graphicDesign/GraphicDesign";
import Showcase from "./pages/showcase/Showcase";
import Overtone from "./pages/showcase/Overtone";
import Auth from "./pages/auth/Auth";
import Workspace from "./pages/workspace/Workspace";
import Settings from "./pages/settings/Settings";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import StatusPage from "./pages/status/StatusPage";
import ConfirmEmail from "./pages/confirmEmail/ConfirmEmail";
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
        path="/faq"
        element={
          <>
            <Navbar />
            <FAQ />
            <Footer />
          </>
        }
      />
      <Route
        path="/support"
        element={
          <>
            <Navbar />
            <Support />
            <Footer />
          </>
        }
      />
      <Route
        path="/contact"
        element={
          <>
            <Navbar />
            <Contact />
            <Footer />
          </>
        }
      />
      <Route
        path="/privacy"
        element={
          <>
            <Navbar />
            <LegalPage documentType="privacy" />
            <Footer />
          </>
        }
      />
      <Route
        path="/terms"
        element={
          <>
            <Navbar />
            <LegalPage documentType="terms" />
            <Footer />
          </>
        }
      />
      <Route
        path="/accessibility"
        element={
          <>
            <Navbar />
            <Accessibility />
            <Footer />
          </>
        }
      />
      <Route
        path="/shortcuts"
        element={
          <>
            <Navbar />
            <ShortcutsPage />
            <Footer />
          </>
        }
      />
      <Route
        path="/plans"
        element={
          <>
            <Navbar />
            <Plans />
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
        path="/about"
        element={
          <>
            <Navbar />
            <About />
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
      <Route
        path="/explore/web-design"
        element={
          <>
            <Navbar />
            <WebDesign />
            <Footer />
          </>
        }
      />
      <Route
        path="/explore/brand-identity"
        element={
          <>
            <Navbar />
            <BrandIdentity />
            <Footer />
          </>
        }
      />
      <Route
        path="/explore/illustration"
        element={
          <>
            <Navbar />
            <Illustration />
            <Footer />
          </>
        }
      />
      <Route
        path="/explore/typography"
        element={
          <>
            <Navbar />
            <Typography />
            <Footer />
          </>
        }
      />
      <Route
        path="/explore/colour-tools"
        element={
          <>
            <Navbar />
            <ColourTools />
            <Footer />
          </>
        }
      />
      <Route
        path="/help-center"
        element={
          <>
            <Navbar />
            <HelpCenter />
            <Footer />
          </>
        }
      />
      <Route
        path={firstDesign}
        element={
          <>
            <Navbar />
            <FirstDesign />
            <Footer />
          </>
        }
      />
      {articles.map((article) => (
        <Route
          key={article.path}
          path={article.path}
          element={
            <>
              <Navbar />
              <Documentation key={article.path} article={article} />
              <Footer />
            </>
          }
        />
      ))}
      <Route path="/auth" element={<Auth />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<WorkspaceLayout />}>
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route path="*" element={<StatusPage variant="notFound" />} />
    </Routes>
  );
}

export default App;
