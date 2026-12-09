import { useEffect, useState } from 'react'

export default function PromoBanner() {
    const [visible, setVisible] = useState(false)
    const [closed, setClosed] = useState(false)

    useEffect(() => {
        // Hämta veckans erbjudande (simulerad fördröjning från CMS)
        const t = setTimeout(() => setVisible(true), 1800)
        return () => clearTimeout(t)
    }, [])

    if (closed) return null

    return (
        <div
            className={`promo ${visible ? 'fade-in-down' : 'promo-hidden'}`}
            aria-hidden={!visible}
        >
            <span>
                ☕ Veckans erbjudande: Kaffe + kanelbulle för 59 kr! Gäller
                t.o.m. söndag.
            </span>
            <button
                type="button"
                aria-label="Stäng erbjudande"
                className="promo-close"
                onClick={() => setClosed(true)}
            >
                ✕
            </button>
        </div>
    )
}
