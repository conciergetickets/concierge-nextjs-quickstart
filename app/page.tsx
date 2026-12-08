export const dynamic = 'force-dynamic'; // live data, never prerendered at build time

import { csatSummary, listOpenTickets } from '@/lib/concierge';

export default async function Home() {
  const [{ tickets, total }, csat] = await Promise.all([listOpenTickets(), csatSummary()]);
  return (
    <main>
      <h1>Open tickets ({total})</h1>
      <p>
        CSAT: <strong>{csat.count ? `${csat.average.toFixed(1)} / 5` : 'no responses yet'}</strong>
        {csat.count > 0 && ` from ${csat.count} responses`}
      </p>
      {tickets.length === 0 ? (
        <p>No open tickets.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th>#</th><th>Customer</th><th>Priority</th><th>Tags</th><th>Opened</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #eee' }}>
                <td>{t.number}</td>
                <td>{t.username ?? '–'}</td>
                <td>{t.priority}</td>
                <td>{t.tags.join(', ')}</td>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
