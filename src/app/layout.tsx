import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'MaiSaúde - Plano de Refeições Cetogênicas',
  description: 'Seu plano semanal de refeições seguindo a dieta cetogênica. Receitas saudáveis e saborosas para cada dia da semana.',
  keywords: 'dieta cetogênica, keto, receitas, plano alimentar, saúde, emagrecimento',
  authors: [{ name: 'MaiSaúde' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#10B981" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={`${poppins.className} antialiased bg-white min-h-screen`}>
        <div className="min-h-screen bg-white">
          {children}
        </div>
      </body>
    </html>
  )
}