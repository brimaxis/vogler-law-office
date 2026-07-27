import { Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import AboutPage from "../pages/About/AboutPage";
import ContactPage from "../pages/Contact/ContactPage";
import HomePage from "../pages/Home/HomePage";
import LegalDisclaimerPage from "../pages/LegalDisclaimer/LegalDisclaimerPage";
import PracticeAreasPage from "../pages/PracticeAreas/PracticeAreasPage";
import PrivacyPage from "../pages/Privacy/PrivacyPage";
import LegalInsightsPage from "../pages/Resources/LegalInsightsPage";
import ResourcesFaqPage from "../pages/Resources/ResourcesFaqPage";
import ResourcesPage from "../pages/Resources/ResourcesPage";
import TeamPage from "../pages/Team/TeamPage";
import TestimonialsPage from "../pages/Testimonials/TestimonialsPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route
          path="/practice-areas"
          element={<PracticeAreasPage />}
        />

        <Route path="/team" element={<TeamPage />} />

        <Route
          path="/testimonials"
          element={<TestimonialsPage />}
        />

        <Route
          path="/resources"
          element={<ResourcesPage />}
        />

        <Route
          path="/resources/legal-insights"
          element={<LegalInsightsPage />}
        />

        <Route
          path="/resources/faq"
          element={<ResourcesFaqPage />}
        />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/privacy" element={<PrivacyPage />} />

        <Route
          path="/legal-disclaimer"
          element={<LegalDisclaimerPage />}
        />

        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}