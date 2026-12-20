'use client'

import React, { Suspense } from 'react'
import WeddingForm from './WeddingForm'
import QRCodeGenerator from './QRCodeGenerator'
import AuthorizeButton from './AuthorizeButton'
import { UserProvider } from './UserContext'
import AuthenticatedLayout from '@/components/AuthenticatedLayout'
import PaymentGate from '@/components/PaymentGate'
import { useLang } from '@/contexts/LangContext'

const COPY = {
  bs: {
    pageTitle: 'Prilagodba Vjenčanja',
    pageSubtitle: 'Prilagodite svoj poseban dan',
    weddingData: 'Podaci o Vjenčanju',
    authorization: 'Autorizacija',
    qrCode: 'Generator QR Koda',
    footer: 'Kreirajte svoje savršeno iskustvo vjenčanja',
    loading: 'Učitavanje...',
  },
  en: {
    pageTitle: 'Wedding Customisation',
    pageSubtitle: 'Personalise your special day',
    weddingData: 'Wedding Details',
    authorization: 'Google Drive Authorisation',
    qrCode: 'QR Code Generator',
    footer: 'Create your perfect wedding experience',
    loading: 'Loading...',
  },
}

function UserDashboard() {
  const { lang } = useLang()
  const t = COPY[lang]

  return (
    <div className="bg-white font-serif relative overflow-hidden rounded-xl shadow-card">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="gold-divider-wide mb-6" />
          <h1 className="font-display text-4xl md:text-5xl text-wine mb-3 tracking-wide">
            {t.pageTitle}
          </h1>
          <p className="text-charcoal-soft text-lg font-light italic">{t.pageSubtitle}</p>
        </div>

        <div className="max-w-2xl mx-auto mb-10">
          <div className="bg-white rounded-2xl shadow-card p-8 border border-gold/20">
            <h2 className="font-display text-2xl text-wine mb-6 text-center tracking-wide">{t.weddingData}</h2>
            <div className="gold-divider-wide mb-6" />
            <WeddingForm />
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-10">
          <div className="bg-white rounded-2xl shadow-card p-8 border border-gold/20">
            <h2 className="font-display text-2xl text-wine mb-6 text-center tracking-wide">{t.authorization}</h2>
            <div className="gold-divider-wide mb-6" />
            <AuthorizeButton />
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-10">
          <div className="bg-white rounded-2xl shadow-card p-8 border border-gold/20">
            <h2 className="font-display text-2xl text-wine mb-6 text-center tracking-wide">{t.qrCode}</h2>
            <div className="gold-divider-wide mb-6" />
            <QRCodeGenerator />
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="gold-divider-wide mb-3" />
          <p className="text-charcoal-soft text-sm italic">{t.footer}</p>
        </div>
      </div>
    </div>
  )
}

export default function UserPage() {
  return (
    <UserProvider>
      <AuthenticatedLayout>
        <Suspense fallback={<div className="flex items-center justify-center py-16"><p className="text-charcoal-soft">Učitavanje...</p></div>}>
          <PaymentGate>
            <UserDashboard />
          </PaymentGate>
        </Suspense>
      </AuthenticatedLayout>
    </UserProvider>
  )
} 
