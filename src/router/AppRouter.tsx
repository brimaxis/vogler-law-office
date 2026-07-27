import { Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import AboutPage from "../pages/about/AboutPage";
import ContactPage from "../pages/contact/ContactPage";
import HomePage from "../pages/home/HomePage";
import LegalDisclaimerPage from "../pages/LegalDisclaimer/LegalDisclaimerPage";
import PracticeAreasPage from "../pages/PracticeAreas/PracticeAreasPage";
import PrivacyPage from "../pages/Privacy/PrivacyPage";
import LegalInsightsPage from "../pages/resources/LegalInsightsPage";
import ResourcesFaqPage from "../pages/resources/ResourcesFaqPage";
import ResourcesPage from "../pages/resources/ResourcesPage";
import TeamPage from "../pages/team/TeamPage";
import TestimonialsPage from "../pages/testimonials/TestimonialsPage";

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