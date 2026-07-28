import Link from "next/link"
import { Instagram as InstagramIcon } from "lucide-react"
import { CupMark } from "@/components/dih-cup/CupMark"
import type { DihCupEvent } from "@/lib/dih-cup"

type CupFooterProps = {
  footer: DihCupEvent["footer"]
}

export function CupFooter({ footer }: CupFooterProps) {
  return (
    <footer className="cup-footer">
      <div className="cup-footer__wordmark" aria-hidden="true">
        {footer.wordmark}
      </div>
      <div className="cup-shell cup-footer__content">
        <Link href="#top" className="focus-ring" aria-label="Back to top">
          <CupMark />
        </Link>
        <div className="cup-footer__event">
          <span>{footer.date}</span>
          <span>{footer.location}</span>
        </div>
        <div className="cup-footer__links">
          {footer.instagramUrl ? (
            <a
              href={footer.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="cup-footer__instagram focus-ring"
            >
              <InstagramIcon size={13} strokeWidth={1.7} aria-hidden="true" />
              {footer.instagramLabel}
            </a>
          ) : (
            <span>{footer.instagramLabel}</span>
          )}
        </div>
        <p className="cup-footer__legal">© {new Date().getFullYear()} Dallas International Hoopers</p>
      </div>
    </footer>
  )
}
