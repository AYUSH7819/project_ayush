import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { Header } from '@/components/Header';

export const metadata = {
  title: 'Startup Benefits | Exclusive SaaS Deals',
  description: 'Exclusive deals and benefits on SaaS products for early-stage startups and indie hackers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased">
        <AuthProvider>
          <Header />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
