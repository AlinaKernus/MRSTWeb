import type { Product } from '../types'

type ProductCardProps = {
  product: Product
  onAddToCart: (product: Product) => void
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const total = 5

  return (
    <span className="stars" aria-label={`Рейтинг: ${rating.toFixed(1)} из 5`}>
      {Array.from({ length: total }).map((_, i) => {
        const isFull = i < full
        const isHalf = i === full && half
        return (
          <span key={i} className={isFull ? 'star star--full' : isHalf ? 'star star--half' : 'star'}>
            ★
          </span>
        )
      })}
    </span>
  )
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="productCard">
      <div className="productCard__imageWrap">
        <img className="productCard__image" src={product.image} alt={product.name} loading="lazy" />
        <span className="productCard__category">{product.category}</span>
      </div>

      <div className="productCard__body">
        <h3 className="productCard__title">{product.name}</h3>
        <p className="productCard__desc">{product.description}</p>

        <div className="productCard__meta">
          <Stars rating={product.rating} />
          <span className="productCard__rating">{product.rating.toFixed(1)}</span>
        </div>

        <div className="productCard__bottom">
          <div className="productCard__price">
            {new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(
              product.price,
            )}
          </div>

          <button className="button button--secondary" type="button" onClick={() => onAddToCart(product)}>
            В корзину
          </button>
        </div>
      </div>
    </article>
  )
}

