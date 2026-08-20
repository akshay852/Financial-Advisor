import React, { useState } from 'react';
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
        <div style={{ ...styles.progressFill, width: `${progress}%` }} />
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
