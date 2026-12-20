'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import LangToggle from './LangToggle'
import { useLang } from '@/contexts/LangContext'

const NAV: Record<string, { bs: string; en: string }> = {
  '/user':    { bs: 'Postavke',  en: 'Settings' },
  '/gallery': { bs: 'Galerija', en: 'Gallery'  },
}

const COPY = {
  bs: { brand: 'Naše Vjenčanje', sub: 'Upravljačka ploča', privacy: 'Privatnost', terms: 'Uvjeti', support: 'Podrška' },
  en: { brand: 'Our Wedding',    sub: 'Dashboard',          privacy: 'Privacy',    terms: 'Terms',  support: 'Support'  },
}

export default function Sidebar() {
  const pathname = usePathname()
  const { lang, setLang } = useLang()
  const t = COPY[lang]
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50

  // Close menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  // Swipe handlers
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      setTouchEnd(null)
      setTouchStart(e.targetTouches[0].clientX)
    }

    const onTouchMove = (e: TouchEvent) => {
      setTouchEnd(e.targetTouches[0].clientX)
    }

    const onTouchEnd = () => {
      if (!touchStart || !touchEnd) return
      
      const distance = touchStart - touchEnd
      const isLeftSwipe = distance > minSwipeDistance
      const isRightSwipe = distance < -minSwipeDistance

      // Swipe from left edge to open
      if (isRightSwipe && touchStart < 50 && !isMobileMenuOpen) {
        setIsMobileMenuOpen(true)
      }
      // Swipe left to close
      if (isLeftSwipe && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }

    // Only add touch listeners on mobile
    if (window.innerWidth < 1024) {
      document.addEventListener('touchstart', onTouchStart)
      document.addEventListener('touchmove', onTouchMove)
      document.addEventListener('touchend', onTouchEnd)
    }

    return () => {
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('touchend', onTouchEnd)
    }
  }, [touchStart, touchEnd, isMobileMenuOpen])

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-cream-50 border border-gold/20 shadow-soft hover:bg-gold-pale/50 transition-colors"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <svg className="w-6 h-6 text-wine" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-wine" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-charcoal/40 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-cream-50 border-r border-gold/15 shadow-soft z-40
          transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Brand */}
          <div className="px-6 py-5 border-b border-gold/15">
            <h2 className="font-display text-lg text-wine tracking-wide">{t.brand}</h2>
            <p className="text-xs text-charcoal-soft mt-0.5">{t.sub}</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-5">
            <ul className="space-y-1">
              {Object.entries(NAV).map(([href, labels]) => {
                const isActive = pathname === href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`
                        flex items-center px-4 py-2.5 rounded-lg transition-all duration-200 text-sm
                        ${isActive
                          ? 'bg-gold-pale border border-gold/25 text-wine font-semibold'
                          : 'text-charcoal-soft hover:bg-gold-pale/40 hover:text-wine'
                        }
                      `}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mr-2.5 flex-shrink-0" />
                      )}
                      <span>{labels[lang]}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Language toggle */}
          <div className="px-5 pb-4">
            <LangToggle lang={lang} setLang={setLang} />
          </div>

          {/* Legal footer */}
          <div className="px-5 pb-3 flex gap-3 text-xs text-charcoal-soft/60">
            <Link href="/privacy-policy" className="hover:text-gold-dark transition-colors">{t.privacy}</Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-gold-dark transition-colors">{t.terms}</Link>
            <span>·</span>
            <a href="mailto:support@our-wedding-story.com" className="hover:text-gold-dark transition-colors">{t.support}</a>
          </div>

          {/* User Section */}
          <div className="p-4 border-t border-gold/15">
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  userButtonBox: 'flex items-center gap-3',
                  userButtonTrigger: 'flex flex-row items-center gap-3 px-3 py-2 rounded-lg hover:bg-gold-pale/40 transition-colors w-full',
                  userButtonAvatarBox: 'w-9 h-9 order-first',
                  userButtonOuterIdentifier: 'order-last text-charcoal-soft text-sm font-medium',
                },
              }}
              showName={true}
            />
          </div>
        </div>
      </aside>
    </>
  )
}

