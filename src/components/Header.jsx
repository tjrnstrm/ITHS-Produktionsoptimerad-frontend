import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from './Icon'
import logoImg from '../assets/images/logo-480w.webp'

export default function Header() {
    const [open, setOpen] = useState(false)
    const { count } = useCart()
    const navigate = useNavigate()

    return (
        <div className="header">
            <div className="header-inner">
                <div className="logo" onClick={() => navigate('/')}>
                    <img
                        src={logoImg}
                        width={480}
                        height={144}
                        alt="Fikabarens logga med hemsidans namn och bild på en bulle"
                    />
                </div>

                <div className={`nav ${open ? 'nav-open' : ''}`}>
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
                </div>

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
        </div>
    )
}
