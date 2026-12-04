import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import products, { categories } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ReviewList from '../components/ReviewList'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'

export default function Product() {
    const { id } = useParams()
    const { add } = useCart()
    const [reviews, setReviews] = useState([])
    const product = products.find((p) => p.id === id)

    useEffect(() => {
        let active = true
        import('../data/reviews.json').then(({ default: loadedReviews }) => {
            if (!active) return
            setReviews(loadedReviews)
        })
        return () => {
            active = false
        }
    }, [id])

    if (!product) {
        return (
            <div className="page">
                <div className="page-title">Produkten hittades inte</div>
                <Link to="/meny">Tillbaka till menyn</Link>
            </div>
        )
    }

    const productReviews = reviews
        .filter((r) => r.productId === id)
        .sort((a, b) => new Date(b.date) - new Date(a.date))

    const avg =
        productReviews.length > 0
            ? Math.round(
                  (productReviews.reduce(
                      (sum, r) => sum + (Number(r.rating) || 0),
                      0
                  ) /
                      productReviews.length) *
                      10
              ) / 10
            : 0

    const related = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)

    return (
        <div className="page">
            <Link to="/meny" className="back">
                <Icon name="ArrowLeft" size={16} /> Tillbaka
            </Link>
            <div className="product">
                <img
                    src={product.image}
                    className="product-img"
                    alt={product.name}
                    width={600}
                    height={450}
                />
                <div className="product-info">
                    <div className="page-title">{product.name}</div>
                    <div className="muted">
                        {categories[product.category]} · ★ {avg} (
                        {productReviews.length} omdömen)
                    </div>
                    <p className="product-desc">{product.description}</p>
                    <div className="price big">
                        {formatPrice(product.price)}
                    </div>
                    {product.allergens.length > 0 && (
                        <p className="allergens">
                            Innehåller: {product.allergens.join(', ')}
                        </p>
                    )}
                    <div
                        className="btn btn-primary"
                        onClick={() => add(product.id)}
                    >
                        <Icon name="ShoppingBag" size={18} /> Lägg i varukorgen
                    </div>
                </div>
            </div>

            {related.length > 0 && (
                <div className="section">
                    <h5>Du kanske också gillar</h5>
                    <div className="grid">
                        {related.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            )}

            <div className="section">
                <h5>Omdömen</h5>
                <ReviewList reviews={productReviews.slice(0, 5)} />
            </div>
        </div>
    )
}
