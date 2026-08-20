import React from 'react';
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

      <div style={{ ...styles.healthCard, borderColor: getHealthColor(), backgroundColor: `${getHealthColor()}15` }}>
        <p style={styles.healthLabel}>Financial Health Score</p>
        <h2 style={{ ...styles.healthScore, color: getHealthColor() }}>
          {Math.round(healthScore)}/100
        </h2>
        <p style={styles.healthStatus}>{getHealthText()}</p>
      </div>

      <div style={styles.metricsGrid}>
        <MetricCard 
          label="Annual Revenue" 
          value={`$${(revenue / 1000).toFixed(0)}k`}
          icon="📊"
        />
        <MetricCard 
          label="Employees" 
          value={business.employees}
          icon="👥"
        />
        <MetricCard 
          label="Gross Margin" 
          value={`${margin}%`}
          icon="📈"
        />
        <MetricCard 
          label="Payroll Cost" 
          value={`${payroll}%`}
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
                borderLeft: `4px solid ${rec.priority === 'high' ? '#dc2626' : '#f59e0b'}`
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
