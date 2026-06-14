import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ali Awsat Ashoori — Full-Stack Developer',
  description: 'Full-Stack Web Developer specializing in Laravel & Next.js',
  keywords: ['Laravel', 'Next.js', 'PHP', 'React', 'TypeScript', 'Full-Stack Developer'],
  openGraph: {
    title: 'Ali Awsat Ashoori — Full-Stack Developer',
    description: 'Full-Stack Web Developer specializing in Laravel & Next.js',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0f] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  )
}
