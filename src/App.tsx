import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageTransition from "./components/PageTransition";
import ScrollToTop from "./components/ScrollToTop";
import { ThemeProvider } from "./contexts/ThemeContext";
import SenseiLanding from "./pages/SenseiLanding";
import CaseStudiesIndex from "./pages/CaseStudiesIndex";
import CaseStudyDetail from "./pages/CaseStudyDetail";

// Strict route surface: only genuine sensei.group routes are mounted here and
// emitted as static HTML entrypoints during build (no 404.html catch-all), so
// every unknown path genuinely answers HTTP 404 at the edge.
const App = () => (
  <BrowserRouter>
    <ThemeProvider>
      <ScrollToTop />
      <PageTransition>
        <Routes>
          <Route path="/" element={<SenseiLanding />} />
          <Route path="/case-study" element={<CaseStudiesIndex />} />
          <Route path="/case-study/:slug" element={<CaseStudyDetail />} />
        </Routes>
      </PageTransition>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
