"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { CupMark } from "@/components/dih-cup/CupMark"
import { cn } from "@/lib/utils"

type NavigationItem = {
  label: string
  href: string
}

type CupNavProps = {
  navigation: readonly NavigationItem[]
}

export function CupNav({ navigation }: CupNavProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    firstLinkRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={cn(
        "cup-nav",
        isScrolled || isOpen ? "cup-nav--solid" : "cup-nav--transparent",
      )}
    >
      <div className="cup-shell cup-nav__inner">
        <Link
          href="#top"
          className="cup-nav__brand focus-ring"
          aria-label="The DIH Cup home"
          onClick={closeMenu}
        >
          <CupMark compact />
        </Link>

        <nav className="cup-nav__desktop" aria-label="Tournament navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="cup-nav__link focus-ring">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="#register" className="cup-button cup-button--small cup-nav__register focus-ring">
          Register
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="cup-nav__toggle focus-ring"
          aria-controls="cup-mobile-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        id="cup-mobile-menu"
        className={cn("cup-nav__mobile", isOpen && "cup-nav__mobile--open")}
        aria-hidden={!isOpen}
      >
        <nav className="cup-shell cup-nav__mobile-inner" aria-label="Mobile tournament navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              className="cup-nav__mobile-link focus-ring"
              tabIndex={isOpen ? 0 : -1}
              onClick={closeMenu}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
          <Link
            href="#register"
            className="cup-button cup-button--light cup-nav__mobile-cta focus-ring"
            tabIndex={isOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Register your team
          </Link>
        </nav>
      </div>
    </header>
  )
}
