import React from 'react';
import { renderPage } from './shop.jsx';

function CartPage() {
  return (
    <main className="feature-main">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <a className="breadcrumbs__link" href="index.html">Главная</a>
          <span className="breadcrumbs__current" aria-current="page">Корзина</span>
        </nav>
        <div className="feature-heading">
          <div><h1>Корзина</h1><p id="cart-count"></p></div>
          <a className="button button--secondary" id="cart-catalog-link" href="catalog.html">Продолжить покупки</a>
        </div>
        <p className="feature-empty" id="cart-empty">Корзина пока пуста.</p>
        <div className="cart-layout" id="cart-layout" hidden>
          <div className="cart-list" id="cart-items"></div>
          <aside className="cart-summary" aria-labelledby="cart-summary-title">
            <h2 id="cart-summary-title">Ваш заказ</h2>
            <dl>
              <div><dt>Товары</dt><dd id="cart-original"></dd></div>
              <div><dt>Скидка</dt><dd id="cart-savings"></dd></div>
              <div className="cart-total"><dt>Итого за букеты</dt><dd id="cart-total"></dd></div>
            </dl>
            <small>Стоимость доставки уточняется при оформлении.</small>
            <a className="button button--primary" href="order.html?cart=1">Оформить заказ</a>
          </aside>
        </div>
      </main>
  );
}

renderPage('cart', <CartPage />);
