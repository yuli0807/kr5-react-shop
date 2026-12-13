import React, { useEffect, useRef, useState } from 'react';
import { renderPage } from './shop.jsx';

const datesKey = 'flowershop-occasions';
const viewsKey = 'flowershop-viewed';
const monthFormat = new Intl.DateTimeFormat('ru', { month: 'long', year: 'numeric' });
const dayFormat = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long' });
const fullDayFormat = new Intl.DateTimeFormat('ru', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const holidays = [
  ['02-14', 'День святого Валентина'],
  ['03-08', 'Международный женский день'],
  ['07-08', 'День семьи, любви и верности'],
  ['09-01', 'День знаний'],
  ['10-05', 'День учителя'],
  ['12-31', 'Новогодний вечер'],
];

function readList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return String(date.getFullYear()).padStart(4, '0') + '-' + month + '-' + day;
}

function readDate(key) {
  return new Date(key + 'T12:00:00');
}

function validDate(key) {
  return typeof key === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(key) && dateKey(readDate(key)) === key;
}

function occasionKey({ title, date, repeats }) {
  return (repeats ? date.slice(5) : date) + ':' + title.toLocaleLowerCase('ru');
}

function Calendar() {
  const today = dateKey(new Date());
  const [selected, setSelected] = useState(today);
  const [occasions, setOccasions] = useState(() => readList(datesKey).filter(item =>
    validDate(item?.date) && typeof item.title === 'string' && typeof item.repeats === 'boolean'
  ));
  const [status, setStatus] = useState('');
  const moveFocus = useRef(false);
  const date = readDate(selected);
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1, 12);
  const offset = (firstDay.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0, 12).getDate();
  const monthPrefix = dateKey(firstDay).slice(0, 7);
  const calendarEvents = new Map();

  function addToCalendar(key, event) {
    if (!key.startsWith(monthPrefix) || !validDate(key)) return;
    if (!calendarEvents.has(key)) calendarEvents.set(key, []);
    calendarEvents.get(key).push(event);
  }

  for (const [monthDay, title] of holidays) {
    addToCalendar(year + '-' + monthDay, { title });
  }
  const novemberEnd = new Date(year, 11, 0, 12);
  novemberEnd.setDate(novemberEnd.getDate() - novemberEnd.getDay());
  addToCalendar(dateKey(novemberEnd), { title: 'День матери' });

  for (const item of occasions) {
    const key = item.repeats ? year + '-' + item.date.slice(5) : item.date;
    addToCalendar(key, { title: item.title, personal: item });
  }

  const selectedEvents = calendarEvents.get(selected) ?? [];
  const markedDays = [...calendarEvents.keys()].sort();

  useEffect(() => {
    if (moveFocus.current) {
      document.getElementById('occasion-day-' + selected)?.focus();
      moveFocus.current = false;
    }
  }, [selected]);

  function changeMonth(direction) {
    const next = new Date(year, month + direction, 1, 12);
    setSelected(dateKey(next));
  }

  function moveDay(event) {
    const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const step = steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = readDate(selected);
    next.setDate(next.getDate() + step);
    moveFocus.current = true;
    setSelected(dateKey(next));
  }

  function saveOccasions(next, message) {
    try {
      localStorage.setItem(datesKey, JSON.stringify(next));
      setOccasions(next);
      setStatus(message);
      return true;
    } catch {
      setStatus('Браузер заблокировал сохранение важных дат.');
      return false;
    }
  }

  function addOccasion(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const item = { title: form.elements.title.value.trim(), date: selected, repeats: form.elements.repeats.checked };
    if (!item.title) {
      setStatus('Введи название события.');
      form.elements.title.focus();
      return;
    }
    if (occasions.some(saved => occasionKey(saved) === occasionKey(item))) {
      setStatus('Такая дата уже добавлена.');
      return;
    }
    if (saveOccasions([...occasions, item], 'Дата добавлена.')) form.elements.title.value = '';
  }

  function removeOccasion(item) {
    saveOccasions(occasions.filter(saved => saved !== item), 'Дата удалена.');
    document.getElementById('occasion-day-' + selected)?.focus();
  }

  return (
    <section className="feature-account-panel account-extra" id="occasion-calendar" aria-labelledby="occasion-calendar-title">
      <h2 id="occasion-calendar-title">Календарь важных дат</h2>
      <div className="occasion-layout">
        <div className="occasion-calendar">
          <div className="account-controls">
            <button type="button" className="account-arrow" aria-label="Предыдущий месяц" onClick={() => changeMonth(-1)}>‹</button>
            <h3 aria-live="polite">{monthFormat.format(firstDay)}</h3>
            <button type="button" className="account-arrow" aria-label="Следующий месяц" onClick={() => changeMonth(1)}>›</button>
          </div>
          <div className="occasion-grid" role="group" aria-label="Дни месяца">
            {weekdays.map(day => <span className="occasion-weekday" key={day}>{day}</span>)}
            {Array.from({ length: 42 }, (_, index) => {
              const number = index - offset + 1;
              if (number < 1 || number > days) return <span aria-hidden="true" key={'empty-' + index} />;
              const key = monthPrefix + '-' + String(number).padStart(2, '0');
              const events = calendarEvents.get(key) ?? [];
              const holiday = events.some(event => !event.personal);
              const personal = events.some(event => event.personal);
              const label = [fullDayFormat.format(readDate(key)), ...events.map(event => event.title)].join(', ');
              return (
                <button
                  type="button"
                  className="occasion-day"
                  key={key}
                  id={'occasion-day-' + key}
                  tabIndex={key === selected ? 0 : -1}
                  aria-label={label}
                  aria-pressed={key === selected}
                  aria-current={key === today ? 'date' : undefined}
                  onClick={() => setSelected(key)}
                  onKeyDown={moveDay}
                >
                  {number}
                  {(holiday || personal) && (
                    <span className="occasion-marks" aria-hidden="true">
                      {holiday && <i className="occasion-mark" />}
                      {personal && <i className="occasion-mark occasion-mark--personal" />}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="occasion-legend">
            <span><i className="occasion-mark" /> Праздник</span>
            <span><i className="occasion-mark occasion-mark--personal" /> Личная дата</span>
          </div>
          {markedDays.length > 0 && (
            <ul className="occasion-month-events" aria-label="Поводы в этом месяце">
              {markedDays.map(key => (
                <li key={key}>
                  <button type="button" onClick={() => setSelected(key)}>
                    {dayFormat.format(readDate(key))} · {calendarEvents.get(key).map(event => event.title).join(', ')}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="occasion-editor">
          <h3>{dayFormat.format(date)}</h3>
          {selectedEvents.length > 0 && (
            <ul className="occasion-selected-events">
              {selectedEvents.map(event => (
                <li key={event.personal ? occasionKey(event.personal) : event.title}>
                  <span>{event.title}{event.personal?.repeats && <small> · каждый год</small>}</span>
                  {event.personal && (
                    <button type="button" className="occasion-remove" onClick={() => removeOccasion(event.personal)}
                      aria-label={'Удалить дату «' + event.title + '»'}>Удалить</button>
                  )}
                </li>
              ))}
            </ul>
          )}
          <form className="shop-dialog__form" onSubmit={addOccasion}>
            <label className="shop-dialog__field">Дата
              <input type="date" name="date" value={selected} onChange={event => {
                if (validDate(event.target.value)) setSelected(event.target.value);
              }} required />
            </label>
            <label className="shop-dialog__field">Название события
              <input name="title" placeholder="Например, день рождения мамы" maxLength="70" required />
            </label>
            <label className="occasion-repeat">
              <input type="checkbox" name="repeats" defaultChecked /> Повторять каждый год
            </label>
            <button className="button button--primary" type="submit">Добавить дату</button>
            <p className="occasion-status" role="status">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function readViewedProducts() {
  if (typeof FlowerShopProducts === 'undefined') return [];
  const catalog = new Map(FlowerShopProducts.map(item => [item.id, item]));
  return [...new Set(readList(viewsKey))].map(id => catalog.get(id)).filter(Boolean);
}

function ViewHistory() {
  const [items, setItems] = useState(readViewedProducts);
  const [edges, setEdges] = useState({ start: true, end: true });
  const listRef = useRef(null);

  useEffect(() => {
    const refresh = () => setItems(readViewedProducts());
    const onStorage = event => {
      if (!event.key || event.key === viewsKey) refresh();
    };
    refresh();
    document.addEventListener('flowershop:views-ready', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      document.removeEventListener('flowershop:views-ready', refresh);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  function updateEdges() {
    const list = listRef.current;
    if (!list) return;
    const start = list.scrollLeft <= 1;
    const end = list.scrollWidth - list.clientWidth - list.scrollLeft <= 1;
    setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
  }

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    return () => observer.disconnect();
  }, [items.length]);

  function scrollCards(direction) {
    const list = listRef.current;
    const [first, second] = list.children;
    const step = second ? second.offsetLeft - first.offsetLeft : list.clientWidth;
    list.scrollBy({ left: direction * step });
  }

  return (
    <section className="feature-account-panel account-extra" id="view-history" aria-labelledby="view-history-title">
      <div className="account-controls view-history__heading">
        <h2 id="view-history-title">История просмотров</h2>
        {items.length > 1 && (
          <div className="account-controls">
            <button type="button" className="account-arrow" aria-label="Предыдущий букет"
              onClick={() => scrollCards(-1)} disabled={edges.start}>‹</button>
            <button type="button" className="account-arrow" aria-label="Следующий букет"
              onClick={() => scrollCards(1)} disabled={edges.end}>›</button>
          </div>
        )}
      </div>
      {items.length > 0 ? (
        <ul className="view-history__list" ref={listRef} onScroll={updateEdges}>
          {items.map(item => (
            <li key={item.id}>
              <a href={item.url}>
                <img src={item.image} alt="" loading="lazy" />
                <span>{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="view-history__empty">Открой страницу любого букета в <a href="catalog.html">каталоге</a>, и он появится здесь.</p>
      )}
    </section>
  );
}

function AccountPage() {
  return (
    <main className="feature-main">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <a className="breadcrumbs__link" href="index.html">Главная</a>
          <span className="breadcrumbs__current" aria-current="page">Личный кабинет</span>
        </nav>
        <div className="feature-heading">
          <h1>Личный кабинет</h1>
        </div>
        <div className="feature-account-grid">
          <nav className="feature-account-navigation" aria-label="Личный кабинет">
            <div className="feature-profile">
              <span className="feature-profile__avatar" aria-hidden="true">Ф</span>
              <strong className="feature-profile__name">Покупатель</strong>
            </div>
            <a href="account.html" aria-current="page">Личные данные</a>
            <a href="favorites.html">Избранное <span data-favorite-count="" hidden></span></a>
            <a href="#occasion-calendar">Важные даты</a>
            <a href="#view-history">История просмотров</a>
          </nav>
          <section className="feature-account-panel">
            <h2>Личные данные</h2>
            <form className="feature-account-form" id="shop-profile-form">
              <label>Имя<input name="name" type="text" autoComplete="given-name" maxLength="60" required /></label>
              <label>Телефон<input name="phone" type="tel" placeholder="+7 (900) 000-00-00" autoComplete="tel" maxLength="30" /></label>
              <label>Электронная почта<input name="email" type="email" autoComplete="email" maxLength="120" /></label>
              <label>Адрес доставки<input name="address" type="text" placeholder="Улица, дом, квартира" autoComplete="street-address" maxLength="180" /></label>
              <button type="submit" className="button button--primary feature-account-form__action">Сохранить данные</button>
              <p className="feature-account-form__status" id="shop-profile-status" role="status"></p>
            </form>
          </section>
          <section className="feature-account-panel" id="order-history"
      aria-labelledby="order-history-title">
          <h2 id="order-history-title">История заказов</h2>

          <div className="order-history-list">
            <article className="order-history-card">
              <img src="images/roses-juliette.jpg" alt="" width="68" height="68" />
              <div>
                <p className="order-history-meta">
                  Заказ №1042 · <time dateTime="2026-12-02">2 декабря 2026</time>
                </p>
                <h3>Букет «Джульетта»</h3>
              </div>
              <div className="order-history-price">
                <strong>5 850 ₽</strong>
                <span>Доставлен</span>
              </div>
            </article>

            <article className="order-history-card">
              <img src="images/bush-roses.jpg" alt="" width="68" height="68" />
              <div>
                <p className="order-history-meta">
                  Заказ №1037 · <time dateTime="2026-11-28">28 ноября 2026</time>
                </p>
                <h3>Букет «Закат»</h3>
              </div>
              <div className="order-history-price">
                <strong>3 800 ₽</strong>
                <span>Доставлен</span>
              </div>
            </article>
          </div>
        </section>
        </div>
        <Calendar />
        <ViewHistory />
      </main>
  );
}

renderPage('account', <AccountPage />);
