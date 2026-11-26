"use client"

import { useEffect, useState } from "react"

import {
  CONSENT_ACCEPTED,
  CONSENT_DENIED,
  clearTrackingCookies,
  readConsent,
  storeConsent,
} from "@/lib/cookie-consent"

/**
 * Aviso de cookies. A medição já roda desde a primeira visita; o aviso fica até o visitante escolher.
 * Nasce oculto e só aparece quando não há escolha guardada (sem piscar para quem já escolheu).
 * No celular sobe acima do botão flutuante do WhatsApp (`.itq-fab`) para não ficar por baixo dele.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!readConsent()) setVisible(true)
  }, [])

  const accept = () => {
    storeConsent(CONSENT_ACCEPTED)
    setVisible(false)
  }

  // Recusar desliga a medição: guarda a recusa, apaga os cookies já gravados e recarrega a página,
  // porque o GTM já carregado só sai dela assim. Com a recusa guardada, ele não volta.
  const decline = () => {
    const stored = storeConsent(CONSENT_DENIED)
    clearTrackingCookies()
    setVisible(false)
    const gtmLoaded = document.querySelector('script[src*="googletagmanager.com/gtm.js"]')
    if (stored && gtmLoaded) window.location.reload()
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      aria-describedby="cookie-consent-text"
      className="cookie-consent fixed inset-x-3 bottom-3 z-[55] rounded-lg border border-white/10 bg-[#12233f] p-4 text-white shadow-[0_18px_40px_-12px_rgb(0_0_0/0.55)] [body:has(.itq-fab)_&]:bottom-[6.25rem] md:inset-x-auto md:bottom-6 md:left-6 md:max-w-[27rem]"
    >
      <p id="cookie-consent-text" className="text-sm leading-relaxed text-white/90">
        Usamos cookies para medir a audiência do site e melhorar sua experiência.
      </p>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={accept}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#f26b1d] px-6 text-sm font-bold text-[#12233f] transition-colors hover:bg-[#f8a42b] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#f8a42b]"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={decline}
          className="inline-flex min-h-11 items-center justify-center bg-transparent px-2 text-[13px] text-[#c9d1de] underline underline-offset-2 transition-colors hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#f8a42b]"
        >
          Recusar
        </button>
      </div>
    </div>
  )
}
