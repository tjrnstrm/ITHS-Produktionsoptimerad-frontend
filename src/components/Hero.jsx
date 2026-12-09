import { Link } from 'react-router-dom';
import heroImg from '../assets/images/hero.webp';

export default function Hero() {
  return (
    <div className="hero">
      <img
        className="hero-img"
        src={heroImg}
        width={1400}
        height={856}
        fetchPriority="high"
        alt=""
      />
            <div className="hero-overlay">
                <h1 className="hero-title fade-in-up">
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
