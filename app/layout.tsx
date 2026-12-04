import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/lib/providers'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'LumaFi – Intelligent DeFi Companion',
  description: 'AI-powered DeFi assistant on LitVM',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-[#0A0E1A] text-white min-h-screen">
        <Providers>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <Header />
              <main className="flex-1 p-6 overflow-auto">{children}</main>
<Footer />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
