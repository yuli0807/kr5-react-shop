import React from 'react';
import { renderPage } from './shop.jsx';

function CatalogPage() {
  return (
    <main>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="index.html">Главная</a>
      <span className="breadcrumbs__current">Каталог</span>
      </nav>

      <section className="section">
        <h1>Каталог товаров</h1>
        <p>
          Свежие букеты из роз, пионов, тюльпанов и других цветов.
          Доставка по городу в течение 2 часов. Оформите заказ онлайн
          или позвоните нам.
        </p>
      </section>

      <section className="catalog-layout">

        <aside className="catalog-filters">
          <h2>Фильтры</h2>

          <form className="filters-form" action="#" method="get">
            <fieldset>
              <legend>Категория</legend>

              <label>
                <input type="checkbox" name="category" value="all" defaultChecked />
                Все товары
              </label>

              <label>
                <input type="checkbox" name="category" value="popular" />
                Популярные
              </label>

              <label>
                <input type="checkbox" name="category" value="new" />
                Новинки
              </label>
            </fieldset>

            <fieldset>
              <legend>Цена</legend>

              <label htmlFor="price-from">От</label>
              <input id="price-from" name="price-from" type="number" min="0" placeholder="0" />

              <label htmlFor="price-to">До</label>
              <input id="price-to" name="price-to" type="number" min="0" placeholder="8100" />
            </fieldset>

            <button className="button button--primary" type="submit">Применить</button>
          </form>
        </aside>

        <section className="catalog-products">
          <p className="catalog-filter-status" id="catalog-filter-status" role="status"></p>

          <div className="products-grid">

            <article className="product-card" data-product-id="1" data-price="6500" data-category="popular">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="1"><span aria-hidden="true">♡</span></button>
              <span className="product-card__badge">Хит</span>
              <img className="product-card__image" src="images/roses-juliette.jpg" alt="Пионовидные розы Джульетта" />
              <h3 className="product-card__title">Пионовидные розы «Джульетта»</h3>
              <p className="product-card__description">21 пионовидная роза нежно-розовых оттенков.</p>
              <p className="product-card__price">Цена: 6500 руб.</p>
              <p id="juliette-discount" className="product-card__description product-output" hidden></p>

              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-1.html" aria-label="Подробнее о букете Пионовидные розы «Джульетта»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="1">В корзину</button>
            </article>

            <article className="product-card" data-product-id="2" data-price="8100" data-category="popular">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="2"><span aria-hidden="true">♡</span></button>
              <span className="product-card__badge">Хит</span>
              <img className="product-card__image" src="images/ranunculus.jpg" alt="Ранункулюсы Пудра" />
              <h3 className="product-card__title">Ранункулюсы «Пудра»</h3>
              <p className="product-card__description">19 ранункулюсов нежно-розовых и кремовых оттенков.</p>
              <p className="product-card__price">Цена: 8100 руб.</p>

              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-2.html" aria-label="Подробнее о букете Ранункулюсы «Пудра»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="2">В корзину</button>
            </article>

            <article className="product-card" data-product-id="3" data-price="3800">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="3"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/bush-roses.jpg" alt="Кустовые розы Закат" />
              <h3 className="product-card__title">Кустовые розы «Закат»</h3>
              <p className="product-card__description">9 кустовых роз в малиновых оттенках.</p>
              <p className="product-card__price">Цена: 3800 руб.</p>

              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-3.html" aria-label="Подробнее о букете Кустовые розы «Закат»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="3">В корзину</button>
            </article>

            <article className="product-card" data-product-id="4" data-price="3000">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="4"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/gladiolus.jpg" alt="Гладиолусы Нежность" />
              <span className="product-card__badge">Скидка</span>
              <h3 className="product-card__title">Гладиолусы «Нежность»</h3>
              <p className="product-card__description">7 гладиолусов пастельных оттенков.</p>
              <p className="product-card__price">Цена: 3000 руб.</p>
              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-4.html" aria-label="Подробнее о букете Гладиолусы «Нежность»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="4">В корзину</button>
            </article>

            <article className="product-card" data-product-id="5" data-price="4900">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="5"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/lilies.jpg" alt="Лилии Белый сад" />
              <h3 className="product-card__title">Лилии «Белый сад»</h3>
              <p className="product-card__description">7 белоснежных лилий с тонким ароматом.</p>
              <p className="product-card__price">Цена: 4900 руб.</p>
              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-5.html" aria-label="Подробнее о букете Лилии «Белый сад»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="5">В корзину</button>
            </article>

            <article className="product-card" data-product-id="6" data-price="7800" data-category="popular">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="6"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/tulips.jpg" alt="Тюльпаны весенние" />
              <span className="product-card__badge">Хит</span>
              <h3 className="product-card__title">Тюльпаны весенние</h3>
              <p className="product-card__description">41 тюльпан нежных оттенков в крафтовой бумаге.</p>
              <p className="product-card__price">Цена: 7800 руб.</p>
              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-6.html" aria-label="Подробнее о букете Тюльпаны весенние">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="6">В корзину</button>
            </article>

            <article className="product-card" data-product-id="7" data-price="3200">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="7"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/daisies.jpg" alt="Ромашки Лето" />
              <h3 className="product-card__title">Ромашки «Лето»</h3>
              <p className="product-card__description">Лёгкий полевой букет из ромашек.</p>
              <p className="product-card__price">Цена: 3200 руб.</p>
              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-7.html" aria-label="Подробнее о букете Ромашки «Лето»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="7">В корзину</button>
            </article>

            <article className="product-card" data-product-id="8" data-price="5200">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="8"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/peonies.jpg" alt="Пионы Розовое облако" />
              <h3 className="product-card__title">Пионы «Розовое облако»</h3>
              <p className="product-card__description">7 крупных пионов в упаковке.</p>
              <p className="product-card__price">Цена: 5200 руб.</p>
              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-8.html" aria-label="Подробнее о букете Пионы «Розовое облако»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="8">В корзину</button>
            </article>

            <article className="product-card" data-product-id="9" data-price="6500" data-category="new">
              <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="9"><span aria-hidden="true">♡</span></button>
              <img className="product-card__image" src="images/mix-basket.jpg" alt="Микс в корзине Любовь" />
              <span className="product-card__badge">Новинка</span>
              <h3 className="product-card__title">Микс в корзине «Любовь»</h3>
              <p className="product-card__description">Композиция в плетёной корзине с разными оттенками пионов.</p>
              <p className="product-card__price">Цена: 6500 руб.</p>
              <div className="product-card__actions">
                <a className="button button--primary product-card__button" href="order.html">Заказать</a>
                <a className="button button--secondary product-card__button" href="product-9.html" aria-label="Подробнее о букете Микс в корзине «Любовь»">Подробнее</a>
              </div>
              <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="9">В корзину</button>
            </article>

          </div>
        </section>

      </section>
    </main>
  );
}

renderPage('catalog', <CatalogPage />);
