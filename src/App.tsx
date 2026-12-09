import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SkillExchangePage } from './pages/SkillExchangePage';
import { OfferSkillPage } from './pages/OfferSkillPage';
import { CustomDealPage } from './pages/CustomDealPage';
import { MyOffersPage } from './pages/MyOffersPage';
import { AcademicHubPage } from './pages/AcademicHubPage';
import { CollaborationPage } from './pages/CollaborationPage';
import { CommunityPage } from './pages/CommunityPage';
import { MessagesPage } from './pages/MessagesPage';
import { AssistantPage } from './pages/AssistantPage';
import {
  DemoAdminPage,
  MembershipPage,
  NotificationsPage,
  ProfilePage,
} from './pages/ProfileToolsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* A. Skill Exchange */}
              <Route path="/skills" element={<SkillExchangePage />} />
              <Route path="/skills/offer" element={<OfferSkillPage />} />
              <Route path="/skills/custom-deal" element={<CustomDealPage />} />
              <Route path="/skills/my-offers" element={<MyOffersPage />} />
              <Route path="/explore" element={<Navigate to="/skills" replace />} />

              {/* B. Academic Hub */}
              <Route path="/academic" element={<AcademicHubPage />} />
              <Route path="/academic/questions" element={<AcademicHubPage />} />
              <Route path="/academic/practice" element={<AcademicHubPage />} />
              <Route path="/academic/resources" element={<AcademicHubPage />} />
              <Route path="/academic/tutoring" element={<AcademicHubPage />} />

              {/* C. Collaboration */}
              <Route path="/collaboration" element={<CollaborationPage />} />
              <Route path="/collaboration/groups" element={<CollaborationPage />} />
              <Route path="/collaboration/projects" element={<CollaborationPage />} />
              <Route path="/study-groups" element={<Navigate to="/collaboration/groups" replace />} />
              <Route path="/projects" element={<Navigate to="/collaboration/projects" replace />} />

              {/* D. Student Community */}
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/community/shorts" element={<CommunityPage />} />
              <Route path="/community/marketplace" element={<CommunityPage />} />
              <Route path="/marketplace" element={<Navigate to="/community/marketplace" replace />} />
              <Route path="/shorts" element={<Navigate to="/community/shorts" replace />} />

              {/* E. Personal Tools */}
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/membership" element={<MembershipPage />} />

              {/* Dedicated Demo & Admin Studio */}
              <Route path="/demo" element={<DemoAdminPage />} />
              <Route path="/admin" element={<DemoAdminPage />} />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}
