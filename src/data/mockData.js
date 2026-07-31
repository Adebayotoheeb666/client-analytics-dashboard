/**
 * mockData.js — Dynamic dataset modeled on Google Analytics, Stripe & CRM metrics.
 */

export const MOCK_DATA = {
  '7d': {
    rangeLabel: 'Last 7 Days',
    kpis: {
      revenue: '$14,250',
      revenueChange: '+18.4%',
      revenueUp: true,
      visitors: '24,810',
      visitorsChange: '+12.1%',
      visitorsUp: true,
      leads: '482',
      leadsChange: '+8.7%',
      leadsUp: true,
      conversionRate: '3.42%',
      conversionChange: '-0.2%',
      conversionUp: false,
    },
    lineChart: [
      { day: 'Mon', revenue: 1800, visitors: 3100, leads: 62 },
      { day: 'Tue', revenue: 2100, visitors: 3400, leads: 74 },
      { day: 'Wed', revenue: 1950, visitors: 3250, leads: 68 },
      { day: 'Thu', revenue: 2400, visitors: 3800, leads: 82 },
      { day: 'Fri', revenue: 2200, visitors: 3600, leads: 76 },
      { day: 'Sat', revenue: 1600, visitors: 2800, leads: 52 },
      { day: 'Sun', revenue: 2200, visitors: 4860, leads: 68 },
    ],
    trafficSources: [
      { name: 'Organic Search', value: 42, color: '#00F5D4' },
      { name: 'Paid Ads (Meta/Google)', value: 28, color: '#E94560' },
      { name: 'Direct Traffic', value: 18, color: '#00BBF9' },
      { name: 'Social Media', value: 12, color: '#9B5DE5' },
    ],
    transactions: [
      { id: 'INV-8041', client: 'Acme Corporation', service: 'Monthly Enterprise Retainer', amount: '$3,500', status: 'completed', date: 'Today, 10:14 AM' },
      { id: 'INV-8040', client: 'Starlight Media', service: 'Ad Campaign Setup', amount: '$1,200', status: 'completed', date: 'Yesterday' },
      { id: 'INV-8039', client: 'Apex Holdings', service: 'Conversion Rate Audit', amount: '$2,400', status: 'pending', date: 'Jul 29, 2026' },
      { id: 'INV-8038', client: 'Nexus Tech', service: 'SEO Backlink Campaign', amount: '$1,800', status: 'completed', date: 'Jul 28, 2026' },
      { id: 'INV-8037', client: 'Vanguard Retail', service: 'Custom Web Development', amount: '$5,350', status: 'completed', date: 'Jul 26, 2026' },
    ],
  },

  '30d': {
    rangeLabel: 'Last 30 Days',
    kpis: {
      revenue: '$62,400',
      revenueChange: '+24.6%',
      revenueUp: true,
      visitors: '98,400',
      visitorsChange: '+15.8%',
      visitorsUp: true,
      leads: '1,940',
      leadsChange: '+14.2%',
      leadsUp: true,
      conversionRate: '3.65%',
      conversionChange: '+0.5%',
      conversionUp: true,
    },
    lineChart: [
      { day: 'Week 1', revenue: 14200, visitors: 22100, leads: 430 },
      { day: 'Week 2', revenue: 15800, visitors: 24800, leads: 490 },
      { day: 'Week 3', revenue: 16100, visitors: 25400, leads: 510 },
      { day: 'Week 4', revenue: 16300, visitors: 26100, leads: 510 },
    ],
    trafficSources: [
      { name: 'Organic Search', value: 45, color: '#00F5D4' },
      { name: 'Paid Ads (Meta/Google)', value: 30, color: '#E94560' },
      { name: 'Direct Traffic', value: 15, color: '#00BBF9' },
      { name: 'Social Media', value: 10, color: '#9B5DE5' },
    ],
    transactions: [
      { id: 'INV-7992', client: 'Horizon SaaS', service: 'Quarterly SEO Growth Package', amount: '$7,500', status: 'completed', date: 'Jul 24, 2026' },
      { id: 'INV-7985', client: 'Elevate Commerce', service: 'Google Ads Management', amount: '$4,200', status: 'completed', date: 'Jul 18, 2026' },
      { id: 'INV-7971', client: 'Quantum Labs', service: 'Product Launch Campaign', amount: '$8,900', status: 'completed', date: 'Jul 11, 2026' },
      { id: 'INV-7960', client: 'Veritas Law', service: 'Lead Funnel Optimization', amount: '$3,100', status: 'pending', date: 'Jul 04, 2026' },
    ],
  },

  '90d': {
    rangeLabel: 'Last Quarter (90 Days)',
    kpis: {
      revenue: '$184,500',
      revenueChange: '+31.2%',
      revenueUp: true,
      visitors: '284,000',
      visitorsChange: '+22.4%',
      visitorsUp: true,
      leads: '5,820',
      leadsChange: '+19.8%',
      leadsUp: true,
      conversionRate: '3.80%',
      conversionChange: '+0.8%',
      conversionUp: true,
    },
    lineChart: [
      { day: 'May', revenue: 54000, visitors: 88000, leads: 1750 },
      { day: 'Jun', revenue: 61500, visitors: 94000, leads: 1980 },
      { day: 'Jul', revenue: 69000, visitors: 102000, leads: 2090 },
    ],
    trafficSources: [
      { name: 'Organic Search', value: 48, color: '#00F5D4' },
      { name: 'Paid Ads (Meta/Google)', value: 27, color: '#E94560' },
      { name: 'Direct Traffic', value: 14, color: '#00BBF9' },
      { name: 'Social Media', value: 11, color: '#9B5DE5' },
    ],
    transactions: [
      { id: 'INV-7801', client: 'Global Logistics', service: 'Enterprise Portal Build', amount: '$24,000', status: 'completed', date: 'Jun 15, 2026' },
      { id: 'INV-7740', client: 'Fintech Spark', service: 'Full Stack Integration', amount: '$18,500', status: 'completed', date: 'May 28, 2026' },
      { id: 'INV-7690', client: 'Pulse Healthcare', service: 'HIPAA Portal Audit', amount: '$12,000', status: 'completed', date: 'May 10, 2026' },
    ],
  },
};
