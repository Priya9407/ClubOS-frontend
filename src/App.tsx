import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PanelDashboard from './pages/PanelDashboard';
import MemberDashboard from './pages/MemberDashboard';
import AuthCallback from './pages/AuthCallback';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/panel" element={<PanelDashboard />} />
        <Route path="/dashboard" element={<MemberDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
