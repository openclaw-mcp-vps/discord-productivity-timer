import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Productivity Timer — Pomodoro + Discord Status',
  description: 'Focus timer that automatically updates your Discord status during Pomodoro sessions. Built for remote developers, students, and gamers who work from home.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bfb6667d-0005-49e7-8578-83c49088de4e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
