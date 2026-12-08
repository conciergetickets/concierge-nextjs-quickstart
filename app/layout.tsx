export const metadata = { title: 'Concierge quickstart' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 880, margin: '40px auto', padding: '0 16px', color: '#111' }}>
        {children}
      </body>
    </html>
  );
}
