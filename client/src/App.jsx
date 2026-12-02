import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Scanning from './pages/Scanning';
import Result from './pages/Result';
import Treatment from './pages/Treatment';
import Retake from './pages/Retake';
import History from './pages/History';
import About from './pages/About';

/**
 * Layout wrapper for top-level tab routes that display the BottomNav.
 */
function TabLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  );
}

/**
 * Root application shell constrained to a mobile-first single-column viewport.
 */
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col max-w-md mx-auto bg-light-surface">
        <Routes>
          <Route element={<TabLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
          </Route>

          <Route path="/scanning" element={<Scanning />} />
          <Route path="/result" element={<Result />} />
          <Route path="/treatment" element={<Treatment />} />
          <Route path="/retake" element={<Retake />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
