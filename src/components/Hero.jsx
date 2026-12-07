import { Link } from 'react-router-dom'
import heroImg from '../assets/images/hero.webp'

export default function Hero() {
    return (
        <div
            className="hero"
            alt="Fikabarens bakgrundbild"
            style={{ backgroundImage: `url(${heroImg})` }}
        >
            <div className="hero-overlay">
                <h1 className="hero-title animate__animated animate__fadeInUp">
                    Välkommen till Fikabaren
                </h1>
                <p className="hero-text">
                    Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en
                    riktig svensk fika.
                </p>
                <Link to="/meny" className="btn btn-primary">
                    Se menyn
                </Link>
            </div>
        </div>
    )
}
