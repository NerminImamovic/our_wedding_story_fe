'use client'

import React from 'react'
import Sidebar from './Sidebar'
import { LangProvider } from '@/contexts/LangContext'

interface AuthenticatedLayoutProps {
  children: React.ReactNode
}

export default function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  return (
    <LangProvider>
      <div className="min-h-screen bg-cream-50">
        <Sidebar />
        <main className="lg:pl-64 pl-0">
          <div className="p-4 lg:p-8 pt-16 lg:pt-8">
            {children}
          </div>
        </main>
      </div>
    </LangProvider>
  )
}

