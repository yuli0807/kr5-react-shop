import React from 'react';
import { renderPage } from './shop.jsx';

function HomePage() {
  return (
    <main className="main">
      {/* Основное содержимое страницы */}
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Интернет-магазин цветов FlowerShop</h1>
        <p>
          Свежие букеты с доставкой по городу. Розы, пионы, тюльпаны,
          ромашки — выбирайте композицию на любой праздник или просто
          чтобы порадовать близких.
        </p>
        <a className="button button--primary" href="catalog.html">Перейти к товарам</a>
      </div>
      <picture>
        <source media="(min-width: 1200px)" srcSet="images/hero-desktop.jpg" />
        <source media="(min-width: 768px)" srcSet="images/hero-tablet.jpg" />
        <img
          src="images/hero-mobile.jpg"
          alt="Девушка держит букет тюльпанов"
          width="640"
          height="360"
          className="hero__image"
         />
      </picture>
    </section>

    <section className="section" id="advantages">
      <h2>Почему выбирают нас</h2>

      <ul className="advantages-list">
        <li>
          <strong>Свежесть 100%</strong>
          Прямые поставки от лучших плантаций.
        </li>
        <li>
          <strong>Быстрая доставка</strong>
          Привезем букет в любую точку города в назначенное время.
        </li>
        <li>
          <strong>Опытные флористы</strong>
          Соберем уникальную композицию на любой бюджет.
        </li>
      </ul>
    </section>

    <section className="section" id="popular">
      <h2 className="section__title">Популярные букеты</h2>

      <div className="products-grid">

        <article className="product-card">
          <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="1"><span aria-hidden="true">♡</span></button>
          <span className="product-card__badge">Хит</span>
          <img
            src="images/product-1-640.jpg"
            srcSet="images/product-1-480.jpg 480w, images/product-1-640.jpg 640w, images/product-1-960.jpg 960w"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            alt="Пионовидные розы Джульетта"
            width="640"
            height="480"
            loading="lazy"
            className="product-card__image"
           />
          <h3 className="product-card__title">Пионовидные розы «Джульетта»</h3>
          <p className="product-card__description">21 пионовидная роза нежно-розовых оттенков.</p>
          <p className="product-card__price">Цена: 6500 руб.</p>
          <p id="juliette-discount" className="product-card__description product-output" hidden></p>
          <button className="button button--primary product-card__button" type="button" data-product="Пионовидные розы «Джульетта»">Заказать</button>
          <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="1">В корзину</button>
        </article>

        <article className="product-card">
          <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="3"><span aria-hidden="true">♡</span></button>
          <img
            src="images/bush-roses-640.jpg"
            srcSet="images/bush-roses-480.jpg 480w, images/bush-roses-640.jpg 640w, images/bush-roses-960.jpg 960w"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            alt="Кустовые розы «Закат»"
            width="640"
            height="480"
            loading="lazy"
            className="product-card__image"
           />
          <h3 className="product-card__title">Кустовые розы «Закат»</h3>
          <p className="product-card__description">9 кустовых роз в малиновых оттенках.</p>
          <p className="product-card__price">Цена: 3800 руб.</p>
          <button
            className="button button--primary product-card__button"
            type="button"
            data-product="Кустовые розы «Закат»"
          >Заказать</button>
          <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="3">В корзину</button>
        </article>

        <article className="product-card">
          <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="6"><span aria-hidden="true">♡</span></button>
          <img
            src="images/tulips-640.jpg"
            srcSet="images/tulips-480.jpg 480w, images/tulips-640.jpg 640w, images/tulips-960.jpg 960w"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            alt="Тюльпаны весенние"
            width="640"
            height="480"
            loading="lazy"
            className="product-card__image"
           />
          <span className="product-card__badge">Хит</span>
          <h3 className="product-card__title">Тюльпаны весенние</h3>
          <p className="product-card__description">41 тюльпан нежных оттенков в крафтовой бумаге.</p>
          <p className="product-card__price">Цена: 7800 руб.</p>
          <button className="button button--primary product-card__button" type="button" data-product="Тюльпаны весенние">Заказать</button>
          <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="6">В корзину</button>
        </article>

        <article className="product-card">
          <button className="feature-favorite" type="button" aria-label="В избранном" aria-pressed="false" data-favorite="9"><span aria-hidden="true">♡</span></button>
          <img
            src="images/mix-basket-640.jpg"
            srcSet="images/mix-basket-480.jpg 480w, images/mix-basket-640.jpg 640w, images/mix-basket-960.jpg 960w"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            alt="Микс в корзине Любовь"
            width="640"
            height="480"
            loading="lazy"
            className="product-card__image"
           />
          <span className="product-card__badge">Новинка</span>
          <h3 className="product-card__title">Микс в корзине «Любовь»</h3>
          <p className="product-card__description">Композиция в плетёной корзине с разными оттенками пионов.</p>
          <p className="product-card__price">Цена: 6500 руб.</p>
          <button className="button button--primary product-card__button" type="button" data-product="Микс в корзине «Любовь»">Заказать</button>
          <button className="button button--secondary cart-add" type="button" data-cart-action="add" data-cart-id="9">В корзину</button>
        </article>

      </div>
    </section>

    <section className="section" id="reviews">
      <h2 className="section__title">Отзывы наших клиентов</h2>

      <div className="reviews-grid">

        <article className="review-card">
          <div className="review-card__header">
            <span className="review-card__author">Анна М.</span>
            <span className="review-card__rating">★★★★★</span>
          </div>
          <p className="review-card__text">
            «Заказывала «Джульетту» на годовщину. Бутоны огромные и очень нежные.
            Стояли ровно 10 дней, аромат потрясающий! Обязательно вернусь.»
          </p>
        </article>

        <article className="review-card">
          <div className="review-card__header">
            <span className="review-card__author">Дмитрий П.</span>
            <span className="review-card__rating">★★★★★</span>
          </div>
          <p className="review-card__text">
            «Брал «Ранункулюсы» для свидания. Девушка в восторге, сказала, что пахнут лучше роз.
            Спасибо флористу за красивую упаковку, курьер приехал даже раньше времени.»
          </p>
        </article>

        <article className="review-card">
          <div className="review-card__header">
            <span className="review-card__author">Елена В.</span>
            <span className="review-card__rating">★★★★☆</span>
          </div>
          <p className="review-card__text">
            «Брала «Микс в корзине» маме на юбилей. Смотрится очень богато!
            Мама была в восторге от шляпной коробки. Пришлось чуть подождать доставку, но результат того стоил.»
          </p>
        </article>

        <article className="review-card">
          <div className="review-card__header">
            <span className="review-card__author">Ирина Г.</span>
            <span className="review-card__rating">★★★★★</span>
          </div>
          <p className="review-card__text">
            «Заказывала тюльпаны на 8 марта. Привезли в плотных бутонах, они раскрылись прямо в офисе.
            Свежесть на высшем уровне, ни один цветок не завял.»
          </p>
        </article>

        <article className="review-card">
          <div className="review-card__header">
            <span className="review-card__author">Наталья Ф.</span>
            <span className="review-card__rating">★★★★★</span>
          </div>
          <p className="review-card__text">
            «Заказывала «Кустовые розы», чтобы порадовать себя. Менеджер подробно рассказал по телефону,
            как за ними ухаживать, чтобы простояли дольше. Очень внимательный сервис!»
          </p>
        </article>

        <article className="review-card">
          <div className="review-card__header">
            <span className="review-card__author">Светлана К.</span>
            <span className="review-card__rating">★★★★★</span>
          </div>
          <p className="review-card__text">
            «Заказывала лилии анонимно на день рождения подруги. Всё прошло идеально!
            Курьер не проговорился, а открытку передал слово в слово.»
          </p>
        </article>

      </div>
    </section>

    <section className="section" id="faq">
      <h2 className="section__title">Частые вопросы</h2>

      <div className="faq">

        <details className="faq__item">
          <summary className="faq__question">Сколько стоит доставка в пределах МКАД и за МКАД?</summary>
          <div className="faq__answer">
            <p>По Москве в пределах МКАД доставка стоит 300 руб. (бесплатно при заказе от 6000 руб.).
            За МКАД — 300 руб. + 30 руб. за каждый километр от МКАД.
            Точную стоимость доставки за город наш менеджер рассчитает индивидуально при подтверждении заказа, чтобы вы точно знали итоговую сумму заранее.</p>
          </div>
        </details>

        <details className="faq__item">
          <summary className="faq__question">Как работает анонимная доставка?</summary>
          <div className="faq__answer">
            <p>Если вы хотите сделать сюрприз, при оформлении заказа в поле «Комментарий» напишите, что доставка анонимная.
            Курьер не назовет ваше имя и не скажет, от кого букет — он просто вежливо передаст его получателю.
            Если нужно сохранить интригу до конца, мы также можем не звонить получателю заранее для согласования времени.</p>
          </div>
        </details>

        <details className="faq__item">
          <summary className="faq__question">Можно ли добавить открытку с пожеланиями к букету?</summary>
          <div className="faq__answer">
            <p>Конечно! Мы бесплатно приложим красивую фирменную открытку с вашим текстом к букету.
            Просто укажите пожелания в поле «Комментарий» при оформлении заказа.
            Пожалуйста, заранее проверьте текст, чтобы в самый ответственный момент не было неприятных сюрпризов.</p>
          </div>
        </details>

        <details className="faq__item">
          <summary className="faq__question">Что делать, если цветы завяли слишком быстро?</summary>
          <div className="faq__answer">
            <p>Мы гарантируем свежесть каждого букета. Если вы заметили, что цветы потеряли вид в первые 24 часа после доставки,
            пожалуйста, свяжитесь с нами по телефону <a href="tel:+79067874323">+7 (906) 787-43-23</a> и пришлите фото букета.
            Мы бесплатно заменим его на новый или вернем деньги — ваш комфорт и хорошее настроение для нас важнее всего.</p>
          </div>
        </details>

        <details className="faq__item">
          <summary className="faq__question">Можно ли изменить или отменить заказ после оформления?</summary>
          <div className="faq__answer">
            <p>Да, вы можете изменить состав букета, текст открытки, адрес или время доставки.
            Для этого свяжитесь с нашим менеджером по телефону <a href="tel:+79067874323">+7 (906) 787-43-23</a> как можно быстрее.
            Если флористы еще не начали собирать букет, мы внесем любые правки или вернем 100% оплаты.
            Если курьер уже выехал, мы сможем перенести время доставки на более поздний срок, чтобы вы успели все обдумать.</p>
          </div>
        </details>

      </div>
    </section>

      <aside className="aside-info">
        <h2 className="aside-info__title">О FlowerShop</h2>
        <p className="aside-info__text">
          Мы — команда влюбленных в свое дело флористов. Уже более 5 лет мы помогаем
          клиентам выражать эмоции через цветы. Работаем с лучшими плантациями
          и используем только свежие цветы в каждой композиции.
        </p>
      </aside>

    </main>
  );
}

function OrderDialog() {
  return (
    <dialog className="order-dialog" id="order-dialog" aria-labelledby="order-dialog-title">
      <h2 className="order-dialog__title" id="order-dialog-title">Оформление заявки</h2>

      <form className="order-form" id="order-form" action="#" method="post" noValidate>
        <input id="selected-product" name="selected-product" type="hidden" />

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-name">Имя</label>
          <input
            className="order-form__input"
            id="order-name"
            name="name"
            type="text"
            placeholder="Введите ваше имя"
            minLength="2"
            autoComplete="given-name"
            required
           />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-email">E-mail</label>
          <input
            className="order-form__input"
            id="order-email"
            name="email"
            type="email"
            placeholder="example@mail.ru"
            autoComplete="email"
            required
           />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-phone">Телефон</label>
          <input
            className="order-form__input"
            id="order-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 (900) 000-00-00"
            pattern="^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$"
            required
           />
          <small className="order-form__hint">Формат: +7 (900) 000-00-00</small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-date">Дата связи</label>
          <input
            className="order-form__input"
            id="order-date"
            name="date"
            type="date"
           />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-topic">Тема заявки</label>
          <select className="order-form__input" id="order-topic" name="topic" required>
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-comment">Комментарий</label>
          <textarea
            className="order-form__input"
            id="order-comment"
            name="comment"
            rows="4"
            placeholder="Укажите дополнительную информацию"
          ></textarea>
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__label">
            <input
              id="order-agreement"
              name="agreement"
              type="checkbox"
              required
             />
            Я согласен на обработку данных
          </label>
        </div>

        <div className="order-form__actions">
          <button className="button button--secondary" type="button" id="close-order-dialog">Закрыть</button>
          <button className="button button--primary" type="submit">Отправить заявку</button>
        </div>
      </form>
    </dialog>
  );
}

renderPage('index', <HomePage />, <OrderDialog />);
