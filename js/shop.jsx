import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

const navigation = [
  ['index.html', 'Главная'],
  ['catalog.html', 'Каталог'],
  ['contacts.html', 'Контакты'],
  ['about.html', 'О нас'],
];

function Header({ page }) {
  return (
    <header className="site-header">
        <div className="site-header__inner">
          <a className="site-header__logo" href="index.html">
            <span className="site-header__mark" aria-hidden="true">FS</span>
            <span className="site-header__brand">
              <span className="site-header__name">FlowerShop</span>
              <span className="site-header__tagline">Цветы для важных моментов</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Основная навигация">
            <ul className="site-nav__list">
              {navigation.map(([href, label]) => {
                const active = href === page + '.html';
                return (
                  <li className="site-nav__item" key={href}>
                    <a
                      className={active ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}
                      href={href}
                      aria-current={active ? 'page' : undefined}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button className="theme-toggle" type="button" aria-label="Тёмная тема" aria-pressed="false" title="Переключить тему" hidden>
              <span className="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true">☀</span>
              <span className="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true">☾</span>
            </button>
            <a className="feature-header-link" href="favorites.html" aria-label="Избранное" data-favorites-link="">
              <span className="feature-header-link__heart" aria-hidden="true">♡</span>
              <span className="feature-header-link__count" aria-hidden="true" data-favorite-count="" hidden></span>
            </a>
            <a className="feature-header-link" href="account.html" aria-label="Личный кабинет">
              <span className="feature-person-icon" aria-hidden="true"></span>
            </a>
            <a className="feature-header-link" href="cart.html" aria-label="Корзина">
              <span className="cart-icon" aria-hidden="true"><i></i></span>
              <span className="feature-header-link__count" data-cart-count="" aria-hidden="true" hidden></span>
            </a>
            <a className="button site-header__order" href="order.html">Оформить заказ</a>
          </div>
        </div>
      </header>
  );
}

function Footer({ page }) {
  return (
    <footer className="site-footer" id={page === "index" ? "contacts" : undefined}>
      <div className="site-footer__inner">
        <div className="site-footer__identity">
          <a className="site-header__logo" href="index.html">
            <span className="site-header__mark" aria-hidden="true">FS</span>
            <span className="site-header__brand">
              <span className="site-header__name">FlowerShop</span>
              <span className="site-header__tagline">Цветы для важных моментов</span>
            </span>
          </a>
          <p className="site-footer__copyright">© 2026 FlowerShop. Все права защищены.</p>
        </div>

        <div className="site-footer__links">
          <nav aria-label="Навигация в подвале">
            <ul className="site-footer__nav">
              <li><a href="index.html">Главная</a></li>
              <li><a href="catalog.html">Каталог</a></li>
              <li><a href="contacts.html">Контакты</a></li>
              <li><a href="about.html">О нас</a></li>
            </ul>
          </nav>
          <a className="button site-header__order" href="order.html">Оформить заказ</a>
        </div>

        <div className="site-footer__contacts">
          <h2>Контакты</h2>
          <dl className="site-footer__details">
            <div>
              <dt><img className="site-footer__contact-icon" src="images/icons/address.png" width="16" height="16" alt="" />Адрес</dt>
              <dd>г. Москва, ул. Арбат, 10</dd>
            </div>
            <div>
              <dt><img className="site-footer__contact-icon" src="images/icons/phone.png" width="16" height="16" alt="" />Телефон</dt>
              <dd><a href="tel:+79067874323">+7 (906) 787-43-23</a></dd>
            </div>
            <div>
              <dt><img className="site-footer__contact-icon" src="images/icons/clock.png" width="16" height="16" alt="" />Часы работы</dt>
              <dd>Ежедневно с 9:00 до 21:00</dd>
            </div>
            <div>
              <dt><img className="site-footer__contact-icon" src="images/icons/email.png" width="16" height="16" alt="" />E-mail</dt>
              <dd><a href="mailto:info@flowershop.ru">info@flowershop.ru</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </footer>
  );
}

function Chat() {
  return (
    <>
      <button className="feature-chat-launcher" type="button" aria-label="Чат" aria-expanded="false" aria-controls="shop-chat" title="Чат FlowerShop">
          <span className="feature-chat-icon" aria-hidden="true"></span>
        </button>
        <dialog className="feature-chat" id="shop-chat" aria-labelledby="shop-chat-title">
          <div className="feature-chat__heading">
            <span className="feature-chat__mark" aria-hidden="true">FS</span>
            <span><strong id="shop-chat-title">Чат FlowerShop</strong><small>Помощник магазина</small></span>
            <button className="feature-chat__close" type="button" aria-label="Закрыть чат">×</button>
          </div>
          <div className="feature-chat__messages">
            <div className="feature-chat__history" role="log" aria-label="Сообщения чата">
              <p className="feature-chat__message">Здравствуйте! Чем помочь?</p>
            </div>
            <div className="feature-chat__topics">
              <button type="button" data-chat-topic="delivery">Доставка</button>
              <button type="button" data-chat-topic="payment">Оплата</button>
              <button type="button" data-chat-topic="bouquet">Подбор букета</button>
            </div>
          </div>
          <form className="feature-chat__compose">
            <input className="feature-chat__input" type="text" aria-label="Сообщение" placeholder="Напишите вопрос" maxLength="300" required />
            <button className="feature-chat__send" type="submit" aria-label="Отправить">→</button>
          </form>
        </dialog>
    </>
  );
}

const pageScripts = {
  index: ['data.js', 'main.js', 'products.js', 'features.js', 'cart.js'],
  catalog: ['data.js', 'main.js', 'products.js', 'features.js', 'cart.js', 'catalog-filters.js'],
  account: ['products.js', 'features.js', 'cart.js'],
  cart: ['data.js', 'main.js', 'products.js', 'features.js', 'cart.js'],
};

export function renderPage(page, content, afterFooter) {
  const root = createRoot(document.getElementById('root'));

  // Разметка должна появиться до DOMContentLoaded, который использует скрипт темы.
  flushSync(() => {
    root.render(
      <>
        <Header page={page} />
        {content}
        <Footer page={page} />
        {afterFooter}
        <a className="scroll-top back-to-top" href="#" aria-label="Наверх">
          <span aria-hidden="true">✿</span>
        </a>
        <Chat />
        <p className="cart-status" id="cart-status" role="status"></p>
      </>
    );
  });

  // Классические скрипты работают с готовой разметкой и загружаются в прежнем порядке.
  for (const filename of pageScripts[page]) {
    const script = document.createElement('script');
    script.src = new URL('js/' + filename, document.baseURI).href;
    script.async = false;
    document.head.append(script);
  }
}
