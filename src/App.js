import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.landing}>
      <h1 style={styles.title}>💰 Financial Advisor for SMEs</h1>
      <p style={styles.subtitle}>
        Get personalized recommendations to optimize costs, grow revenue, and improve cash flow—without hiring a CFO.
      </p>
      <button
        onClick={() => navigate('/onboarding')}
        style={styles.ctaButton}
      >
        Start Free Assessment →
      </button>
    </div>
  );
}

const styles = {
  landing: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: '20px',
  },
  title: {
    fontSize: '48px',
    marginBottom: '20px',
    margin: 0,
  },
  subtitle: {
    fontSize: '18px',
    marginBottom: '30px',
    opacity: 0.9,
    maxWidth: '500px',
  },
  ctaButton: {
    padding: '15px 40px',
    fontSize: '18px',
    backgroundColor: 'white',
    color: '#667eea',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};
