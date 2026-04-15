import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import Consent from './pages/Consent';
import Screening from './pages/Screening';
import Intro from './pages/Intro';
import Hub from './pages/Hub';
import CategoryDetail from './pages/CategoryDetail';
import Summary from './pages/Summary';

export default function App() {
  return (
    <StudyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Consent />} />
          <Route path="/screening" element={<Screening />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/concept/:id" element={<CategoryDetail />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StudyProvider>
  );
}
