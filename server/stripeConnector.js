/**
 * stripeConnector.js — Stripe revenue data connector for Client Analytics Dashboard.
 * Fetches MRR, total revenue, and recent transactions.
 */

export async function fetchStripeMetrics() {
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (stripeKey) {
    try {
      const [chargesRes, subsRes] = await Promise.all([
        fetch('https://api.stripe.com/v1/charges?limit=50', {
          headers: { Authorization: `Bearer ${stripeKey}` },
        }),
        fetch('https://api.stripe.com/v1/subscriptions?status=active&limit=100', {
          headers: { Authorization: `Bearer ${stripeKey}` },
        }),
      ]);

      const chargesData = await chargesRes.json();
      const subsData = await subsRes.json();

      const charges = (chargesData.data || []).filter(c => c.paid);
      const totalRevenue = charges.reduce((s, c) => s + c.amount, 0) / 100;
      const mrr = (subsData.data || []).reduce((s, sub) => {
        const plan = sub.items?.data?.[0]?.price;
        const amount = plan?.unit_amount || 0;
        const interval = plan?.recurring?.interval;
        return s + (interval === 'year' ? amount / 12 : amount) / 100;
      }, 0);

      const transactions = charges.slice(0, 20).map(c => ({
        id: c.id,
        amount: `$${(c.amount / 100).toFixed(2)}`,
        status: c.status,
        customer: c.billing_details?.name || c.customer || 'Customer',
        date: new Date(c.created * 1000).toLocaleDateString(),
      }));

      return { ok: true, source: 'Stripe Live', totalRevenue: `$${totalRevenue.toFixed(2)}`, mrr: `$${mrr.toFixed(2)}/mo`, transactions };
    } catch (err) {
      console.error('[Stripe] Error:', err.message);
    }
  }

  return {
    ok: true,
    source: 'demo',
    totalRevenue: '$124,500',
    mrr: '$18,200/mo',
    transactions: [
      { id: 'ch_demo1', amount: '$499', status: 'succeeded', customer: 'Acme Corp', date: '2026-08-05' },
      { id: 'ch_demo2', amount: '$1,200', status: 'succeeded', customer: 'TechStartup Ltd', date: '2026-08-04' },
      { id: 'ch_demo3', amount: '$299', status: 'succeeded', customer: 'Creative Agency', date: '2026-08-03' },
    ],
  };
}
