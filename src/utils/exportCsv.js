export function exportTransactionsToCSV(transactions) {
  const headers = ['Invoice ID', 'Client Name', 'Service', 'Amount', 'Status', 'Date'];

  const rows = transactions.map((t) => [
    t.id,
    `"${t.client}"`,
    `"${t.service}"`,
    t.amount,
    t.status,
    `"${t.date}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Transactions_Report_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
