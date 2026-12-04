import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import ReviewList from '../components/ReviewList'
import Newsletter from '../components/Newsletter'
import products from '../data/products'
import { scoreProducts, latestReviews } from '../utils/recommendations'
import interiorImg from '../assets/images/about/interior.webp'

export default function Home() {
    const [reviews, setReviews] = useState([])
    const [shownReviews, setShownReviews] = useState([])

    useEffect(() => {
        let active = true
        import('../data/reviews.json').then(({ default: loadedReviews }) => {
            if (!active) return
            setReviews(loadedReviews)
        })
        return () => {
            active = false
        }
    }, [])

    // Räknas om vid varje rendering
    const favorites = scoreProducts(products, reviews).slice(0, 6)

    useEffect(() => {
        if (reviews.length === 0) return
        const t = setTimeout(
            () => setShownReviews(latestReviews(reviews, 3)),
            900
        )
        return () => clearTimeout(t)
    }, [reviews])

    return (
        <div>
            <Hero />

            <div className="section intro">
                <h3>Bakat med kärlek sedan 1998</h3>
                <p className="lead">
                    Fikabaren är ett litet hantverksbageri mitt i stan. Vi bakar
                    på riktigt smör, mal vår egen kardemumma och brygger kaffe
                    från ett lokalt rosteri. Varmt välkommen in!
                </p>
            </div>

            <div className="section">
                <h3>Veckans favoriter</h3>
                <p className="muted">
                    Utvalda av våra gäster baserat på {reviews.length}{' '}
                    recensioner.
                </p>
                <div className="grid">
                    {favorites.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
                <Link to="/meny" className="read-more">
                    Läs mer
                </Link>
            </div>

            <div className="section split">
                <img
                    src={interiorImg}
                    className="split-img"
                    alt="Vardagsrum illustration hos fikabaren"
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={533}
                />
                <div>
                    <h3>Ett vardagsrum för hela kvarteret</h3>
                    <p>
                        Hos oss får du gärna sitta kvar. Med 40 sittplatser,
                        gratis wifi och påtår på bryggkaffet har Fikabaren
                        blivit ett andra vardagsrum för både studenter,
                        barnfamiljer och pensionärer.
                    </p>
                    <Link to="/om-oss">Läs mer</Link>
                </div>
            </div>

            <div className="section">
                <h3>Från vårt Instagram</h3>
                <div className="gallery">
                    {products.slice(0, 8).map((p) => (
                        <img
                            key={p.id}
                            src={p.image}
                            loading="lazy"
                            decoding="async"
                            width={600}
                            height={450}
                            alt={p.name}
                        />
                    ))}
                </div>
            </div>

            <div className="section">
                <h3>Det här säger våra gäster</h3>
                <ReviewList reviews={shownReviews} />
            </div>

            <div className="section">
                <Newsletter />
            </div>
        </div>
    )
}
