import './App.css'
import { useMemo, useState } from 'react'
import { CategoryFilter } from './components/CategoryFilter'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductGrid } from './components/ProductGrid'
import { SearchBar } from './components/SearchBar'
import { PRODUCTS } from './data/products'
import type { Product } from './types'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Все')
  const [cart, setCart] = useState<Record<string, number>>({})

  const cartCount = useMemo(() => Object.values(cart).reduce((acc, n) => acc + n, 0), [cart])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PRODUCTS.map((p) => p.category)))
    return ['Все', ...unique]
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      const byCategory = category === 'Все' ? true : p.category === category
      const byQuery = q.length === 0 ? true : p.name.toLowerCase().includes(q)
      return byCategory && byQuery
    })
  }, [search, category])

  const onAddToCart = (product: Product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }))
  }

  const onCtaClick = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <Header cartCount={cartCount} />
      <main>
        <Hero onCtaClick={onCtaClick} />

        <section className="section" id="catalog" aria-label="Каталог">
          <div className="container">
            <div className="sectionHead">
              <div>
                <h2 className="sectionHead__title">Каталог</h2>
                <p className="sectionHead__subtitle">
                  Выберите категорию или найдите товар по названию. Найдено: <b>{filtered.length}</b>
                </p>
              </div>
              <SearchBar value={search} onChange={setSearch} />
            </div>

            <CategoryFilter categories={categories} value={category} onChange={setCategory} />

            {filtered.length > 0 ? (
              <ProductGrid products={filtered} onAddToCart={onAddToCart} />
            ) : (
              <div className="empty">
                <div className="empty__title">Ничего не найдено</div>
                <div className="empty__text">Попробуйте изменить запрос или выбрать другую категорию.</div>
                <button className="button button--ghost" type="button" onClick={() => (setSearch(''), setCategory('Все'))}>
                  Сбросить фильтры
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="section section--alt" id="delivery" aria-label="Доставка">
          <div className="container">
            <h2 className="sectionTitle">Доставка</h2>
            <div className="infoGrid">
              <div className="infoCard">
                <div className="infoCard__title">Быстро</div>
                <div className="infoCard__text">Доставка по городу на следующий день (в учебной версии — демо).</div>
              </div>
              <div className="infoCard">
                <div className="infoCard__title">Удобно</div>
                <div className="infoCard__text">Самовывоз из пункта выдачи или курьером до двери.</div>
              </div>
              <div className="infoCard">
                <div className="infoCard__title">Понятно</div>
                <div className="infoCard__text">Стоимость зависит от адреса и веса заказа. Для проекта — фиксированно.</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contacts" aria-label="Контакты">
          <div className="container">
            <h2 className="sectionTitle">Контакты</h2>
            <div className="contacts">
              <div className="contacts__item">
                <div className="contacts__label">Телефон</div>
                <div className="contacts__value">+7 (999) 123‑45‑67</div>
              </div>
              <div className="contacts__item">
                <div className="contacts__label">Почта</div>
                <div className="contacts__value">hello@kancmarket.local</div>
              </div>
              <div className="contacts__item">
                <div className="contacts__label">Адрес</div>
                <div className="contacts__value">ул. Примерная, 10</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
