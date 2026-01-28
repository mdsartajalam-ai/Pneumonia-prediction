import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '@/app/components/pages/LandingPage';
import HowItWorksPage from '@/app/components/pages/HowItWorksPage';
import LoginPage from '@/app/components/pages/LoginPage';
import DashboardPage from '@/app/components/pages/DashboardPage';
import UploadPredictionPage from '@/app/components/pages/UploadPredictionPage';
import ExplainabilityPage from '@/app/components/pages/ExplainabilityPage';
import AIReportPage from '@/app/components/pages/AIReportPage';
import AnalyticsPage from '@/app/components/pages/AnalyticsPage';
import EthicsPage from '@/app/components/pages/EthicsPage';
import FutureScopePage from '@/app/components/pages/FutureScopePage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/upload" element={<UploadPredictionPage />} />
        <Route path="/explainability" element={<ExplainabilityPage />} />
        <Route path="/report" element={<AIReportPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/ethics" element={<EthicsPage />} />
        <Route path="/future" element={<FutureScopePage />} />
      </Routes>
    </Router>
  );
}
