"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function SiteLogo() {
  const pathname = usePathname()

  if (pathname === "/") {
    return null
  }

  return (
    <Link
      href="/"
      className="fixed right-4 top-4 z-50 h-12 w-40 sm:h-16 sm:w-56"
      aria-label="Dallas International Hoopers"
    >
      <Image
        src="/logodih.png"
        alt="Dallas International Hoopers logo"
        fill
        sizes="(max-width: 640px) 160px, 224px"
        className="object-cover"
        priority
      />
    </Link>
  )
}
