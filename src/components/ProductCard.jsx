import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from './Icon'

export default function ProductCard({ product }) {
    const { add } = useCart()

    return (
        <div className="card">
            <Link to={`/meny/${product.id}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="card-img"
                />
            </Link>
            <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p className="card-desc">{product.description}</p>
                <div className="card-footer">
                    <span className="price">{formatPrice(product.price)}</span>
                    <button
                        type="button"
                        aria-label={`Lägg till ${product.name} i varukorgen`}
                        className="btn btn-icon"
                        onClick={() => add(product.id)}
                    >
                        <Icon name="Plus" size={18} />
                    </button>
                </div>
                <Link to={`/meny/${product.id}`} className="read-more">
                    Läs mer
                </Link>
            </div>
        </div>
    )
}
