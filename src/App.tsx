/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import LandingPage from './pages/LandingPage';
import CVReviewPage from './pages/CVReviewPage';
import CVResultPage from './pages/CVResultPage';
import InterviewSetupPage from './pages/InterviewSetupPage';
import InterviewSessionPage from './pages/InterviewSessionPage';
import InterviewResultPage from './pages/InterviewResultPage';
import SidangSetupPage from './pages/SidangSetupPage';
import SidangSessionPage from './pages/SidangSessionPage';
import SidangResultPage from './pages/SidangResultPage';

export default function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/cv-review" element={<CVReviewPage />} />
          <Route path="/cv-result" element={<CVResultPage />} />
          <Route path="/interview-setup" element={<InterviewSetupPage />} />
          <Route path="/interview-session" element={<InterviewSessionPage />} />
          <Route path="/interview-result" element={<InterviewResultPage />} />
          <Route path="/sidang-setup" element={<SidangSetupPage />} />
          <Route path="/sidang-session" element={<SidangSessionPage />} />
          <Route path="/sidang-result" element={<SidangResultPage />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}
