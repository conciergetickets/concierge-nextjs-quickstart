import 'server-only';

// Minimal REST helper. Swap for @conciergetickets/sdk once it's published.
export type Ticket = {
  id: string;
  number: number;
  username: string | null;
  status: string;
  priority: string;
  tags: string[];
  createdAt: string;
  aiSummary: string | null;
};
// The live API returns these shapes; the published OpenAPI spec currently documents a bare array / {avgRating,...}.
export type TicketList = { tickets: Ticket[]; total: number };
export type CsatSummary = { average: number; count: number; distribution: Record<string, number> };

async function get<T>(path: string): Promise<T> {
  const { CONCIERGE_API_KEY, CONCIERGE_GUILD_ID } = process.env;
  if (!CONCIERGE_API_KEY || !CONCIERGE_GUILD_ID) throw new Error('Set CONCIERGE_API_KEY and CONCIERGE_GUILD_ID in .env.local');
  const base = process.env.CONCIERGE_BASE_URL ?? 'https://api.conciergetickets.net';
  const res = await fetch(`${base}/api/v1/ext/${CONCIERGE_GUILD_ID}${path}`, {
    headers: { Authorization: `Bearer ${CONCIERGE_API_KEY}` },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Concierge ${path} -> ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

export const listOpenTickets = () => get<TicketList>('/tickets?status=OPEN&limit=50');
export const csatSummary = () => get<CsatSummary>('/csat');
