type HeroProps = {
  onCtaClick: () => void
}

export function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="hero" aria-label="Баннер">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Канцелярия для школы, офиса и творчества</p>
          <h1 className="hero__title">Соберите идеальный набор за 5 минут</h1>
          <p className="hero__subtitle">
            Ручки, бумага, планеры и всё для вдохновения — быстро найдите нужное с поиском и фильтрами.
          </p>
          <div className="hero__actions">
            <button className="button button--primary" type="button" onClick={onCtaClick}>
              Перейти в каталог
            </button>
            <a className="button button--ghost" href="#delivery">
              Узнать про доставку
            </a>
          </div>
        </div>

        <div className="hero__card" role="presentation">
          <div className="heroStat">
            <div className="heroStat__title">12+ товаров</div>
            <div className="heroStat__text">в демо‑каталоге</div>
          </div>
          <div className="heroStat">
            <div className="heroStat__title">Поиск</div>
            <div className="heroStat__text">по названию</div>
          </div>
          <div className="heroStat">
            <div className="heroStat__title">Категории</div>
            <div className="heroStat__text">для быстрого выбора</div>
          </div>
        </div>
      </div>
    </section>
  )
}

