import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/lib/providers'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'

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
              <footer className="border-t border-white/5 px-6 py-5 text-xs text-gray-500">
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-4 text-gray-400">
                  <span className="text-gray-200">English</span>
                  <span>Español</span>
                  <span>Français</span>
                  <span>简体中文</span>
                  <span>한국어</span>
                  <span>日本語</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>© 2026 LumaFi</span>
                  <span className="text-gray-400">DeFi on LitVM</span>
                </div>
              </footer>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
