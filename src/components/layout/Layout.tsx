import React from 'react'
import { Link } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl tracking-tight">AI Spend Audit</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link to="/audit" className="transition-colors hover:text-foreground/80 text-foreground">
              Run Audit
            </Link>
            <a href="https://credex.ai" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
              Credex
            </a>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row mx-auto px-4">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for the Credex Hiring Assignment. &copy; 2026 AI Spend Audit.
          </p>
        </div>
      </footer>
    </div>
  )
}
