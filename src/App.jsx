import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import FloatingAIButton from './components/FloatingAIButton';
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Lesson from './pages/Lesson';
import Doubt from './pages/Doubt';
import Progress from './pages/Progress';
import Pricing from './pages/Pricing';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function AppLayout() {
  const { pathname } = useLocation();
  const showFloatingAI = pathname === '/' || pathname === '/dashboard';
  const showBottomNav = pathname !== '/' && pathname !== '/onboarding';

  return (
    <div className="max-w-[430px] mx-auto min-h-screen bg-[#F8FAFF] relative overflow-x-hidden">
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lesson" element={<Lesson />} />
          <Route path="/doubt" element={<Doubt />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </main>
      {showFloatingAI ? <FloatingAIButton /> : null}
      {showBottomNav ? <BottomNav /> : null}
    </div>
  );
}

function App() {
  return <AppLayout />;
}

export default App;
