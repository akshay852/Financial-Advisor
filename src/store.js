import { create } from 'zustand';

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
      description: `Your payroll is ${payroll}% of revenue. Industry average is 35-40%. Consider outsourcing non-core roles or automation.`,
      difficulty: "medium",
      priority: "high"
    });
  }

  if (concentration > 50) {
    recs.push({
      id: 2,
      title: "👥 Diversify Your Customer Base",
      impact: "Reduce business risk",
      description: `Your top 3 customers represent ${concentration}% of revenue. Diversify to reduce dependency.`,
      difficulty: "hard",
      priority: "high"
    });
  }

  if (margin < 40 && margin > 0) {
    recs.push({
      id: 3,
      title: "📈 Improve Profit Margins",
      impact: "Increase profitability by 5-10%",
      description: `Your gross margin is ${margin}%. Try raising prices 5-8% or reducing COGS through better suppliers.`,
      difficulty: "low",
      priority: "high"
    });
  }

  if (parseInt(data.employees) < 5 && revenue > 300000) {
    recs.push({
      id: 4,
      title: "📊 Hire Your First Accountant",
      impact: "Save 10+ hours/week on bookkeeping",
      description: `You're generating $${(revenue / 1000).toFixed(0)}k with <5 people. A part-time accountant could save significant time.`,
      difficulty: "low",
      priority: "medium"
    });
  }

  if (data.priority === "Grow revenue") {
    recs.push({
      id: 5,
      title: "🎯 Invest in Customer Acquisition",
      impact: "Potential 20-30% revenue growth",
      description: `If you allocate 5% of revenue to marketing, you could grow 20-30% year-over-year.`,
      difficulty: "medium",
      priority: "high"
    });
  }

  if (data.painPoint === "Cash flow issues") {
    recs.push({
      id: 6,
      title: "💳 Improve Payment Terms",
      impact: "Free up $X in working capital",
      description: `Negotiate faster payment from customers (net 30 vs 60) or negotiate longer terms with suppliers.`,
      difficulty: "medium",
      priority: "high"
    });
  }

  return recs.sort((a, b) => 
    (b.priority === 'high' ? 1 : 0) - (a.priority === 'high' ? 1 : 0)
  );
}