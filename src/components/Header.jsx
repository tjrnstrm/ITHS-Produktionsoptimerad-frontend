import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from './Icon'
import logoImg from '../assets/images/logo-480w.webp'
import logoImgSmall from '../assets/images/logo-240w.webp'

export default function Header() {
    const [open, setOpen] = useState(false)
    const { count } = useCart()

    return (
        <header className="header">
            <div className="header-inner">
                <Link to="/" className="logo" onClick={() => setOpen(false)}>
                    <img
                        src={logoImgSmall}
                        srcSet={`${logoImgSmall} 240w, ${logoImg} 480w`}
                        sizes="160px"
                        width={480}
                        height={144}
                        alt="Fikabarens logga med hemsidans namn och bild på en bulle"
                    />
                </Link>

                <nav className={`nav ${open ? 'nav-open' : ''}`}>
                    <NavLink to="/" end onClick={() => setOpen(false)}>
                        Hem
                    </NavLink>
                    <NavLink to="/meny" onClick={() => setOpen(false)}>
                        Meny
                    </NavLink>
                    <NavLink to="/om-oss" onClick={() => setOpen(false)}>
                        Om oss
                    </NavLink>
                    <NavLink to="/kontakt" onClick={() => setOpen(false)}>
                        Kontakt
                    </NavLink>
                </nav>

                <div className="header-actions">
                    <Link
                        to="/varukorg"
                        className="cart-link"
                        aria-label="Varukorg"
                    >
                        <Icon name="ShoppingBag" size={22} />
                        {count > 0 && (
                            <span className="cart-count">{count}</span>
                        )}
                    </Link>
                    <button
                        className="menu-toggle"
                        aria-label={open ? 'Stäng meny' : 'Öppna meny'}
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                    >
                        <Icon name={open ? 'X' : 'Menu'} size={24} />
                    </button>
                </div>
            </div>
        </header>
    )
}
