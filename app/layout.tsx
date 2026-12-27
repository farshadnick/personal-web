import type { Metadata } from 'next'
import './globals.css'

const title = 'Farshadnick — CTO at DevOps Iran & Founder of PackOps'
const description = 'Meet Farshadnick through his leadership experience, AI talks, community events and LinkedIn recommendations.'

export const metadata: Metadata = {
  title, description,
  authors: [{ name: 'Farshadnick' }],
  openGraph: { type: 'website', locale: 'en_US', title, description, siteName: 'Farshadnick' },
  twitter: { card: 'summary', title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
