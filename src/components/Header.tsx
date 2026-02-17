type HeaderProps = {
  cartCount: number
}

export function Header({ cartCount }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="brand" aria-label="Логотип магазина">
          <span className="brand__mark" aria-hidden="true">
            ✎
          </span>
          <span className="brand__text">КанцМаркет</span>
        </div>

        <nav className="nav" aria-label="Навигация">
          <a className="nav__link" href="#catalog">
            Каталог
          </a>
          <a className="nav__link" href="#delivery">
            Доставка
          </a>
          <a className="nav__link" href="#contacts">
            Контакты
          </a>
        </nav>

        <button className="cartButton" type="button" aria-label="Корзина">
          <span className="cartButton__icon" aria-hidden="true">
            🛒
          </span>
          <span className="cartButton__text">Корзина</span>
          <span className="cartButton__badge" aria-label={`Товаров в корзине: ${cartCount}`}>
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  )
}

