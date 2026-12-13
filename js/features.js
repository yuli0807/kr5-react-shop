(() => {
  const products = FlowerShopProducts;
  const productsById = new Map(products.map(item => [item.id, item]));
  const favoritesKey = 'flowershop-favorites';
  const profileKey = 'flowershop-profile';
  const viewsKey = 'flowershop-viewed';
  const favoriteList = document.getElementById('favorite-list');
  const profileForm = document.getElementById('shop-profile-form');
  const chat = document.getElementById('shop-chat');
  const chatLauncher = document.querySelector('.feature-chat-launcher');

  function readStorage(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  const savedIds = readStorage(favoritesKey, []);
  const favorites = new Set(
    Array.isArray(savedIds) ? savedIds.filter(id => productsById.has(id)) : [],
  );
  const bouquetWord = new Intl.PluralRules('ru');

  function favoriteCountText() {
    const forms = { one: 'букет', few: 'букета', many: 'букетов', other: 'букета' };
    return favorites.size + ' ' + forms[bouquetWord.select(favorites.size)];
  }

  function createElement(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }

  function createDialog(id, title, content) {
    const dialog = createElement('dialog', 'shop-dialog');
    dialog.id = id;
    dialog.setAttribute('aria-labelledby', id + '-title');
    // Эта разметка состоит из строк, заданных в коде. Данные форм добавляются через textContent.
    dialog.innerHTML = `
      <div class="shop-dialog__heading">
        <h2 id="${id}-title">${title}</h2>
        <button class="shop-dialog__close" type="button" aria-label="Закрыть">×</button>
      </div>
      ${content}
    `;
    dialog.querySelector('.shop-dialog__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dialog.close();
      }
    });
    document.body.append(dialog);
    return dialog;
  }

  function setupSearch() {
    const actions = document.querySelector('.site-header__actions');
    if (!actions) return;

    const sections = [
      { title: 'Главная', url: 'index.html', description: 'Популярные букеты, отзывы и вопросы о магазине.' },
      { title: 'Каталог', url: 'catalog.html', description: 'Все цветы, букеты и фильтры по цене.' },
      { title: 'Контакты', url: 'contacts.html', description: 'Адрес, телефон, почта, карта и часы работы.' },
      { title: 'О нас', url: 'about.html', description: 'История FlowerShop и работа флористов.' },
      { title: 'Оформление заказа', url: 'order.html', description: 'Форма заказа, адрес и время доставки.' },
      { title: 'Личный кабинет', url: 'account.html', description: 'Профиль, история заказов и просмотров.' },
      { title: 'Календарь важных дат', url: 'account.html#occasion-calendar', description: 'Праздники, дни рождения и годовщины.' },
      { title: 'Избранное', url: 'favorites.html', description: 'Сохранённые букеты.' },
      { title: 'Корзина', url: 'cart.html', description: 'Добавленные букеты и сумма покупки.' },
    ];
    const trigger = createElement('button', 'feature-header-link shop-search-trigger');
    trigger.type = 'button';
    trigger.title = 'Поиск по сайту';
    trigger.setAttribute('aria-label', 'Поиск по сайту');
    trigger.setAttribute('aria-haspopup', 'dialog');
    actions.prepend(trigger);

    const dialog = createDialog('shop-search', 'Поиск по сайту', `
      <form class="shop-dialog__form" role="search">
        <label class="shop-dialog__field">Букет или раздел
          <input type="search" name="query" placeholder="Например, «Джульетта»" autocomplete="off" maxlength="80" autofocus>
        </label>
      </form>
      <p class="shop-search__status" role="status"></p>
      <ul class="shop-search__results"></ul>
    `);
    const form = dialog.querySelector('form');
    const input = form.elements.query;
    const status = dialog.querySelector('.shop-search__status');
    const list = dialog.querySelector('.shop-search__results');

    function normalize(text) {
      return text.toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    }

    function showResults() {
      const query = normalize(input.value);
      if (!query) {
        status.textContent = 'Введите название букета или раздела.';
        list.replaceChildren();
        return;
      }

      const words = query.split(' ');
      const matches = [...products, ...sections].map(item => {
        const title = normalize(item.title);
        const searchable = title + ' ' + normalize(item.description);
        if (!words.every(word => searchable.includes(word))) return null;
        const rank = title === query ? 3 : title.includes(query) ? 2 : 1;
        return { item, rank };
      }).filter(Boolean).sort((a, b) => b.rank - a.rank);

      status.textContent = matches.length ? 'Найдено: ' + matches.length : 'Ничего не найдено.';
      list.replaceChildren(...matches.map(({ item }) => {
        const row = createElement('li');
        const link = createElement('a', 'shop-search__result');
        link.href = item.url;
        if (item.image) {
          const image = createElement('img');
          image.src = item.image;
          image.alt = '';
          link.append(image);
        }
        const text = createElement('span');
        text.append(createElement('strong', null, item.title), createElement('small', null, item.description));
        link.append(text);
        row.append(link);
        return row;
      }));
    }

    input.addEventListener('input', showResults);
    form.addEventListener('submit', event => {
      event.preventDefault();
      list.querySelector('a')?.click();
    });
    list.addEventListener('click', event => {
      if (event.target.closest('a')) dialog.close();
    });
    trigger.addEventListener('click', () => {
      showResults();
      trigger.focus({ preventScroll: true });
      dialog.showModal();
      input.focus();
    });
  }

  let openHint;

  function createHintButton(item) {
    const button = createElement('button', 'button button--secondary shop-hint-trigger', 'Намекнуть о подарке');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => {
      openHint ??= setupHint();
      button.focus({ preventScroll: true });
      openHint(item);
    });
    return button;
  }

  function setupHint() {
    const dialog = createDialog('shop-hint', 'Намекнуть о подарке', `
      <p class="shop-hint__intro">Нашли особенный букет? Пришлём вашему другу сообщение с подсказкой о подарке!</p>
      <div class="shop-hint__product">
        <img alt="" width="90" height="90">
        <div><strong></strong><p></p></div>
      </div>
      <form class="shop-dialog__form" autocomplete="off">
        <div class="shop-dialog__fields">
          <label class="shop-dialog__field">Ваше имя
            <input name="sender" maxlength="60" required autofocus>
          </label>
          <label class="shop-dialog__field">Имя получателя
            <input name="recipient" maxlength="60" required>
          </label>
        </div>
        <label class="shop-dialog__field">Способ связи
          <select name="channel">
            <option value="email">E-mail</option>
            <option value="telegram">Telegram</option>
            <option value="phone">Телефон</option>
          </select>
        </label>
        <label class="shop-dialog__field">
          <span class="shop-hint__label">E-mail получателя</span>
          <input name="contact" type="email" placeholder="name@example.com" maxlength="120" required>
        </label>
        <button class="button button--primary" type="submit">Отправить подсказку</button>
      </form>
      <p class="shop-hint__confirmation" tabindex="-1" hidden></p>
    `);
    const form = dialog.querySelector('form');
    const preview = dialog.querySelector('.shop-hint__product');
    const confirmation = dialog.querySelector('.shop-hint__confirmation');
    const { sender, recipient, contact, channel } = form.elements;
    const channels = {
      email: { label: 'E-mail получателя', type: 'email', placeholder: 'name@example.com' },
      telegram: { label: 'Имя пользователя в Telegram', type: 'text', placeholder: '@username' },
      phone: { label: 'Телефон получателя', type: 'tel', placeholder: '+7 (900) 000-00-00' },
    };

    function updateContact() {
      const selected = channels[channel.value];
      dialog.querySelector('.shop-hint__label').textContent = selected.label;
      contact.type = selected.type;
      contact.placeholder = selected.placeholder;
      contact.value = '';
      contact.setCustomValidity('');
    }

    channel.addEventListener('change', updateContact);
    for (const field of [sender, recipient, contact]) {
      field.addEventListener('input', () => field.setCustomValidity(''));
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      for (const field of [sender, recipient, contact]) field.value = field.value.trim();
      const method = channel.value;
      if (method === 'telegram' && !/^@?[a-z0-9_]{3,32}$/i.test(contact.value)) {
        contact.setCustomValidity('Укажите имя пользователя, например @username.');
      }
      if (method === 'phone' && !/^\+?\d{10,15}$/.test(contact.value.replace(/[\s()-]/g, ''))) {
        contact.setCustomValidity('Введите телефон из 10–15 цифр.');
      }
      if (!form.reportValidity()) return;

      confirmation.textContent = 'Готово! Подсказка для ' + recipient.value + ' подготовлена в деморежиме.';
      form.reset();
      form.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    });
    dialog.addEventListener('close', () => {
      form.reset();
      for (const field of [sender, recipient, contact]) field.setCustomValidity('');
      confirmation.textContent = '';
    });

    return item => {
      const image = preview.querySelector('img');
      image.src = item.image;
      image.alt = item.alt;
      preview.querySelector('strong').textContent = item.title;
      const hasDiscount = typeof product !== 'undefined' && product.id === item.id &&
        typeof calculateFinalPrice === 'function' && typeof formatPrice === 'function';
      preview.querySelector('p').textContent = hasDiscount
        ? formatPrice(calculateFinalPrice(product.price, product.discountPercent))
        : item.price;
      form.reset();
      updateContact();
      form.hidden = false;
      confirmation.hidden = true;
      dialog.showModal();
      sender.focus();
    };
  }

  function recordView(item) {
    const stored = readStorage(viewsKey, []);
    const previous = Array.isArray(stored) ? stored : [];
    saveStorage(viewsKey, [item.id, ...previous.filter(id => id !== item.id && productsById.has(id))].slice(0, 12));
  }

  setupSearch();
  const detailActions = document.querySelector('.product-detail__actions');
  const viewedItem = products.find(item => new URL(item.url, document.baseURI).pathname === location.pathname);
  if (viewedItem) {
    detailActions?.append(createHintButton(viewedItem));
    recordView(viewedItem);
    window.addEventListener('pageshow', event => {
      if (event.persisted) recordView(viewedItem);
    });
  }
  document.dispatchEvent(new Event('flowershop:views-ready'));

  function createFavoriteCard(item) {
    const card = createElement('article', 'feature-saved-card');
    const photo = createElement('div', 'feature-saved-card__photo');
    const image = createElement('img');
    image.src = item.image;
    image.alt = item.alt;
    image.loading = 'lazy';

    const heart = createElement('button', 'feature-favorite');
    heart.type = 'button';
    heart.dataset.favorite = String(item.id);
    const icon = createElement('span', null, '♥');
    icon.setAttribute('aria-hidden', 'true');
    heart.append(icon);
    photo.append(image, heart);

    const description = createElement('div', 'feature-saved-card__content');
    const title = createElement('h2', null, item.title);
    const details = createElement('p', 'feature-saved-card__description', item.description);
    const price = createElement('p', 'feature-saved-card__price', item.price);
    if (typeof product !== 'undefined' && product.id === item.id && typeof calculateFinalPrice === 'function') {
      const discountedPrice = calculateFinalPrice(product.price, product.discountPercent);
      price.append(createElement('small', null, 'Со скидкой ' + formatPrice(discountedPrice)));
    }
    const link = createElement('a', 'button button--secondary', 'Подробнее');
    link.href = item.url;
    link.setAttribute('aria-label', 'Подробнее о букете ' + item.title);
    description.append(title, details, price, link);
    card.append(photo, description);
    return card;
  }

  function updateFavorites() {
    if (favoriteList) {
      favoriteList.replaceChildren(...Array.from(favorites, id => createFavoriteCard(productsById.get(id))));
      document.getElementById('favorites-summary').textContent = favoriteCountText();
      document.getElementById('favorites-empty').hidden = favorites.size > 0;
    }

    for (const button of document.querySelectorAll('[data-favorite]')) {
      const id = Number(button.dataset.favorite);
      const isFavorite = favorites.has(id);
      button.setAttribute('aria-pressed', String(isFavorite));
      button.setAttribute('aria-label', productsById.get(id).title + ' — в избранном');
      button.querySelector('span').textContent = isFavorite ? '♥' : '♡';
    }

    for (const badge of document.querySelectorAll('[data-favorite-count]')) {
      badge.textContent = String(favorites.size);
      badge.hidden = favorites.size === 0;
    }
    document.querySelector('[data-favorites-link]')
      .setAttribute('aria-label', 'Избранное, ' + favoriteCountText());
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-favorite]');
    if (!button) return;

    const id = Number(button.dataset.favorite);
    if (!productsById.has(id)) return;
    const index = favoriteList
      ? [...favoriteList.querySelectorAll('[data-favorite]')].indexOf(button)
      : -1;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);

    saveStorage(favoritesKey, [...favorites]);
    updateFavorites();
    if (index >= 0) {
      const buttons = favoriteList.querySelectorAll('[data-favorite]');
      const next = buttons[Math.min(index, buttons.length - 1)];
      (next ?? document.getElementById('favorites-catalog-link')).focus();
    }
  });
  updateFavorites();

  if (profileForm) {
    const fields = ['name', 'phone', 'email', 'address'];
    const saved = readStorage(profileKey, {});
    for (const field of fields) {
      profileForm.elements.namedItem(field).value =
        typeof saved?.[field] === 'string' ? saved[field] : '';
    }
    const nameElement = document.querySelector('.feature-profile__name');
    const avatar = document.querySelector('.feature-profile__avatar');
    const status = document.getElementById('shop-profile-status');

    function showName(name) {
      nameElement.textContent = name || 'Покупатель';
      avatar.textContent = name ? Array.from(name)[0].toLocaleUpperCase('ru') : 'Ф';
    }

    showName(profileForm.elements.namedItem('name').value);
    profileForm.addEventListener('submit', event => {
      event.preventDefault();
      const values = {};
      for (const field of fields) {
        const input = profileForm.elements.namedItem(field);
        input.value = input.value.trim();
        values[field] = input.value;
      }
      if (!profileForm.reportValidity()) return;

      const saved = saveStorage(profileKey, values);
      showName(values.name);
      status.textContent = saved ? 'Данные сохранены в этом браузере.' : 'Браузер заблокировал сохранение данных.';
    });
  }

  if (chat && chatLauncher) {
    const messages = chat.querySelector('.feature-chat__history');
    const form = chat.querySelector('.feature-chat__compose');
    const input = chat.querySelector('.feature-chat__input');
    const replies = {
      delivery: 'В пределах МКАД доставка стоит 300 руб. и бесплатна при заказе от 6000 руб. Стоимость доставки за МКАД уточним при подтверждении заказа.',
      payment: 'Уточнить способы оплаты можно по телефону +7 (906) 787-43-23. Мы принимаем звонки ежедневно с 9:00 до 21:00.',
      bouquet: 'Для нежного букета подойдут «Джульетта» или «Пудра», а для яркого — кустовые розы «Закат». Все три есть в каталоге.',
    };

    function reply(question, topic) {
      const text = question.toLocaleLowerCase('ru');
      if (topic) return replies[topic];
      if (/достав|курьер|мкад/.test(text)) return replies.delivery;
      if (/оплат|платить/.test(text)) return replies.payment;
      if (/букет|цвет|подбор/.test(text)) return replies.bouquet;
      return 'По этому вопросу можно позвонить нам по телефону +7 (906) 787-43-23 или написать на info@flowershop.ru.';
    }

    function send(question, topic) {
      const outgoing = createElement('p', 'feature-chat__message feature-chat__message--user', question);
      const incoming = createElement('p', 'feature-chat__message', reply(question, topic));
      messages.append(outgoing, incoming);
      const scrollArea = chat.querySelector('.feature-chat__messages');
      scrollArea.scrollTop = scrollArea.scrollHeight;
    }

    chatLauncher.addEventListener('click', () => {
      if (chat.open) {
        chat.close();
        return;
      }
      chat.show();
      chatLauncher.setAttribute('aria-expanded', 'true');
      input.focus();
    });
    chat.querySelector('.feature-chat__close').addEventListener('click', () => chat.close());
    chat.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        chat.close();
      }
    });
    chat.addEventListener('close', () => {
      chatLauncher.setAttribute('aria-expanded', 'false');
      chatLauncher.focus();
    });
    for (const button of chat.querySelectorAll('[data-chat-topic]')) {
      button.addEventListener('click', () => send(button.textContent.trim(), button.dataset.chatTopic));
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const question = input.value.trim();
      if (!question) return;
      send(question);
      form.reset();
      input.focus();
    });
  }
})();
