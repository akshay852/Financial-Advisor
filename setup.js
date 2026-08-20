const fs = require('fs');
const path = require('path');

// Create pages directory if it doesn't exist
if (!fs.existsSync(path.join(__dirname, 'src/pages'))) {
  fs.mkdirSync(path.join(__dirname, 'src/pages'), { recursive: true });
}

// Create store.js
fs.writeFileSync(path.join(__dirname, 'src/store.js'), `import create from 'zustand';

export const useStore = create((set) => ({
  business: null,
  recommendations: [],

  saveBusiness: (data) => {
    const recommendations = generateRecommendations(data);
    set({ business: data, recommendations });
  }
}));

function generateRecommendations(data) {
  const recs = [];
  const revenue = parseInt(data.revenue) || 0;
  const payroll = parseInt(data.payrollPercent) || 0;
  const margin = parseInt(data.grossMargin) || 0;
  const concentration = parseInt(data.customerConcentration) || 0;

  if (payroll > 55) {
    recs.push({
      id: 1,
      title: "🏢 Optimize Payroll Structure",
      impact: "Save 10-15% on labor costs",
      description: \`Your payroll is \${payroll}% of revenue. Industry average is 35-40%. Consider outsourcing non-core roles or automation.\`,
      difficulty: "medium",
      priority: "high"
    });
  }

  if (concentration > 50) {
    recs.push({
      id: 2,
      title: "👥 Diversify Your Customer Base",
      impact: "Reduce business risk",
      description: \`Your top 3 customers represent \${concentration}% of revenue. Diversify to reduce dependency.\`,
      difficulty: "hard",
      priority: "high"
    });
  }

  if (margin < 40 && margin > 0) {
    recs.push({
      id: 3,
      title: "📈 Improve Profit Margins",
      impact: "Increase profitability by 5-10%",
      description: \`Your gross margin is \${margin}%. Try raising prices 5-8% or reducing COGS through better suppliers.\`,
      difficulty: "low",
      priority: "high"
    });
  }

  if (parseInt(data.employees) < 5 && revenue > 300000) {
    recs.push({
      id: 4,
      title: "📊 Hire Your First Accountant",
      impact: "Save 10+ hours/week on bookkeeping",
      description: \`You're generating $\${(revenue / 1000).toFixed(0)}k with <5 people. A part-time accountant could save significant time.\`,
      difficulty: "low",
      priority: "medium"
    });
  }

  if (data.priority === "Grow revenue") {
    recs.push({
      id: 5,
      title: "🎯 Invest in Customer Acquisition",
      impact: "Potential 20-30% revenue growth",
      description: \`If you allocate 5% of revenue to marketing, you could grow 20-30% year-over-year.\`,
      difficulty: "medium",
      priority: "high"
    });
  }

  if (data.painPoint === "Cash flow issues") {
    recs.push({
      id: 6,
      title: "💳 Improve Payment Terms",
      impact: "Free up $X in working capital",
      description: \`Negotiate faster payment from customers (net 30 vs 60) or negotiate longer terms with suppliers.\`,
      difficulty: "medium",
      priority: "high"
    });
  }

  return recs.sort((a, b) => 
    (b.priority === 'high' ? 1 : 0) - (a.priority === 'high' ? 1 : 0)
  );
}`);

console.log('✅ src/store.js created');

// Create Onboarding.jsx
fs.writeFileSync(path.join(__dirname, 'src/pages/Onboarding.jsx'), `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();
  const saveBusiness = useStore(state => state.saveBusiness);

  const questions = [
    {
      section: "Business Basics",
      q: "What's your annual revenue?",
      key: "revenue",
      type: "number",
      placeholder: "$500,000"
    },
    {
      section: "Business Basics",
      q: "What's your industry?",
      key: "industry",
      type: "select",
      options: ["Retail", "SaaS", "Services", "E-commerce", "Consulting", "Manufacturing", "Other"]
    },
    {
      section: "Business Basics",
      q: "How many employees?",
      key: "employees",
      type: "number",
      placeholder: "5"
    },
    {
      section: "Revenue",
      q: "What's your gross margin? (%)",
      key: "grossMargin",
      type: "number",
      placeholder: "40"
    },
    {
      section: "Expenses",
      q: "Payroll as % of revenue?",
      key: "payrollPercent",
      type: "number",
      placeholder: "50"
    },
    {
      section: "Expenses",
      q: "Top 3 customers = ?% of revenue?",
      key: "customerConcentration",
      type: "number",
      placeholder: "60"
    },
    {
      section: "Goals",
      q: "What's your #1 priority?",
      key: "priority",
      type: "select",
      options: ["Increase profitability", "Grow revenue", "Improve cash flow", "Reduce risk", "Scale team"]
    },
    {
      section: "Goals",
      q: "Biggest pain point?",
      key: "painPoint",
      type: "select",
      options: ["High costs", "Not enough revenue", "Cash flow issues", "Too much manual work", "Can't scale"]
    }
  ];

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [questions[step].key]: value });
  };

  const handleNext = () => {
    if (answers[questions[step].key] !== undefined && answers[questions[step].key] !== '') {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = () => {
    saveBusiness(answers);
    navigate('/dashboard');
  };

  const isLastStep = step === questions.length - 1;
  const currentQ = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  return (
    <div style={styles.container}>
      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: \`\${progress}%\` }} />
      </div>

      <p style={styles.stepLabel}>
        {currentQ.section} • Step {step + 1} of {questions.length}
      </p>

      <h2 style={styles.question}>{currentQ.q}</h2>

      {currentQ.type === 'number' && (
        <input
          type="number"
          placeholder={currentQ.placeholder}
          value={answers[currentQ.key] || ''}
          onChange={(e) => handleAnswer(e.target.value)}
          style={styles.input}
          autoFocus
        />
      )}

      {currentQ.type === 'select' && (
        <select
          value={answers[currentQ.key] || ''}
          onChange={(e) => handleAnswer(e.target.value)}
          style={styles.input}
        >
          <option value="">Select an option</option>
          {currentQ.options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      )}

      <div style={styles.buttonGroup}>
        <button
          onClick={handleBack}
          disabled={step === 0}
          style={{ ...styles.buttonSecondary, opacity: step === 0 ? 0.5 : 1 }}
        >
          ← Back
        </button>
        
        {!isLastStep ? (
          <button
            onClick={handleNext}
            disabled={!answers[currentQ.key]}
            style={{ ...styles.buttonPrimary, opacity: answers[currentQ.key] ? 1 : 0.5 }}
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            style={{ ...styles.buttonSuccess }}
          >
            Get Recommendations →
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '40px 20px',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  progressBar: {
    width: '100%',
    height: '4px',
    backgroundColor: '#e0e0e0',
    marginBottom: '30px',
    borderRadius: '2px',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563eb',
    transition: 'width 0.3s',
  },
  stepLabel: {
    fontSize: '12px',
    color: '#999',
    marginBottom: '20px',
  },
  question: {
    fontSize: '24px',
    marginBottom: '30px',
    color: '#1f2937',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    marginBottom: '30px',
    fontFamily: 'inherit',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
  },
  buttonSecondary: {
    flex: 1,
    padding: '12px',
    border: '1px solid #ddd',
    background: 'white',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
  },
  buttonPrimary: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  },
  buttonSuccess: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  },
};
`);

console.log('✅ src/pages/Onboarding.jsx created');

// Create Dashboard.jsx
fs.writeFileSync(path.join(__dirname, 'src/pages/Dashboard.jsx'), `import React from 'react';
import { useStore } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { business, recommendations } = useStore();

  if (!business) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>No data. Please complete the wizard.</div>;
  }

  const revenue = parseInt(business.revenue) || 0;
  const margin = parseInt(business.grossMargin) || 0;
  const payroll = parseInt(business.payrollPercent) || 0;

  const healthScore = Math.max(0, Math.min(100,
    (100 - Math.abs(margin - 45) * 2) +
    (100 - payroll) +
    (100 - parseInt(business.customerConcentration) * 0.5)
  )) / 3;

  const chartData = [
    { name: 'Revenue', value: Math.round(revenue / 1000) },
    { name: 'Payroll Cost', value: Math.round((revenue * payroll / 100) / 1000) },
    { name: 'Gross Profit', value: Math.round((revenue * margin / 100) / 1000) }
  ];

  const getHealthColor = () => {
    if (healthScore > 70) return '#10b981';
    if (healthScore > 50) return '#f59e0b';
    return '#dc2626';
  };

  const getHealthText = () => {
    if (healthScore > 70) return '✅ Healthy';
    if (healthScore > 50) return '⚠️ Needs improvement';
    return '❌ Critical';
  };

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <h1 style={{ margin: 0 }}>💰 Financial Dashboard</h1>
      </nav>

      <div style={{ ...styles.healthCard, borderColor: getHealthColor(), backgroundColor: \`\${getHealthColor()}15\` }}>
        <p style={styles.healthLabel}>Financial Health Score</p>
        <h2 style={{ ...styles.healthScore, color: getHealthColor() }}>
          {Math.round(healthScore)}/100
        </h2>
        <p style={styles.healthStatus}>{getHealthText()}</p>
      </div>

      <div style={styles.metricsGrid}>
        <MetricCard 
          label="Annual Revenue" 
          value={\`$\${(revenue / 1000).toFixed(0)}k\`}
          icon="📊"
        />
        <MetricCard 
          label="Employees" 
          value={business.employees}
          icon="👥"
        />
        <MetricCard 
          label="Gross Margin" 
          value={\`\${margin}%\`}
          icon="📈"
        />
        <MetricCard 
          label="Payroll Cost" 
          value={\`\${payroll}%\`}
          icon="💼"
        />
      </div>

      <div style={styles.chartCard}>
        <h3 style={{ marginTop: 0 }}>Financial Breakdown ($k)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.recsContainer}>
        <h2>{recommendations.length} Recommendations</h2>
        {recommendations.length === 0 ? (
          <p>No recommendations at this time.</p>
        ) : (
          recommendations.map(rec => (
            <div 
              key={rec.id} 
              style={{
                ...styles.recCard,
                borderLeft: \`4px solid \${rec.priority === 'high' ? '#dc2626' : '#f59e0b'}\`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h3 style={{ margin: '0 0 8px 0' }}>{rec.title}</h3>
                  <p style={styles.recDescription}>{rec.description}</p>
                  <p style={styles.recImpact}>💰 {rec.impact}</p>
                </div>
                <span style={{
                  ...styles.badge,
                  backgroundColor: rec.priority === 'high' ? '#dc2626' : '#f59e0b',
                }}>
                  {rec.difficulty.toUpperCase()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon }) {
  return (
    <div style={styles.metricCard}>
      <p style={styles.metricLabel}>{icon} {label}</p>
      <h3 style={styles.metricValue}>{value}</h3>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f9fafb',
    minHeight: '100vh',
  },
  nav: {
    marginBottom: '30px',
  },
  healthCard: {
    border: '2px solid #10b981',
    borderRadius: '12px',
    padding: '30px',
    textAlign: 'center',
    marginBottom: '30px',
  },
  healthLabel: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '10px',
  },
  healthScore: {
    fontSize: '48px',
    margin: '10px 0',
    color: '#10b981',
  },
  healthStatus: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '30px',
  },
  metricCard: {
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
  },
  metricLabel: {
    color: '#666',
    fontSize: '14px',
    margin: '0 0 10px 0',
  },
  metricValue: {
    fontSize: '24px',
    margin: 0,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  chartCard: {
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '30px',
  },
  recsContainer: {
    marginBottom: '30px',
  },
  recCard: {
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px',
  },
  recDescription: {
    color: '#666',
    marginBottom: '10px',
    fontSize: '14px',
  },
  recImpact: {
    color: '#10b981',
    fontWeight: 'bold',
    fontSize: '14px',
    margin: 0,
  },
  badge: {
    color: 'white',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  },
};
`);

console.log('✅ src/pages/Dashboard.jsx created');

// Create App.js
fs.writeFileSync(path.join(__dirname, 'src/App.js'), `import React from 'react';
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
`);

console.log('✅ src/App.js created');

console.log('\n✅✅✅ All files created successfully! ✅✅✅');
console.log('The app should reload automatically in your browser.');