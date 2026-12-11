const LABELS = {
  products: 'Товары',
  categories: 'Категории',
  operations: 'Операции',
  inventory: 'Инвентаризация'
};
const ID_PREFIX = { products: 'SKU', categories: 'CAT', operations: 'OP', inventory: 'INV' };

const META_LABELS = {
  stock: 'Остаток', min: 'Мин.', price: 'Цена', category: 'Категория',
  products: 'Товаров', qty: 'Кол-во', type: 'Тип', product: 'Товар',
  items: 'Позиций', diff: 'Расхождений'
};

const STATUS = {
  products: {
    ok: ['В норме', 'ok'],
    low: ['Низкий остаток', 'warn'],
    out: ['Нет в наличии', 'err']
  },
  categories: {
    active: ['Активна', 'ok'],
    hidden: ['Скрыта', 'muted']
  },
  operations: {
    in: ['Приход', 'ok'],
    out: ['Расход', 'err'],
    inv: ['Инвентаризация', 'info'],
    create: ['Создание', 'muted']
  },
  inventory: {
    active: ['Идёт', 'warn'],
    done: ['Завершена', 'ok']
  }
};
const PRIORITY = { high: ['Высокий', 'err'], medium: ['Средний', 'warn'], low: ['Низкий', 'ok'] };

const DATA = {
  products: [
    { id: 'SKU-01', title: 'Смартфон Samsung', desc: 'Galaxy A54, 128 ГБ, чёрный', status: 'ok', date: '2026-12-01', owner: 'Анна Смирнова', priority: 'medium', email: 'a.smirnova@wms.ru', tags: ['Гарантия'], meta: { stock: 25, min: 10, price: 25000, category: 'Электроника' } },
    { id: 'SKU-02', title: 'Наушники Sony', desc: 'WH-1000XM5, беспроводные', status: 'low', date: '2026-12-02', owner: 'Игорь Лебедев', priority: 'high', email: 'i.lebedev@wms.ru', tags: ['Гарантия'], meta: { stock: 5, min: 15, price: 8000, category: 'Электроника' } },
    { id: 'SKU-03', title: 'Футболка х/б', desc: 'Размер L, белая', status: 'ok', date: '2026-12-03', owner: 'Мария Орлова', priority: 'low', email: 'm.orlova@wms.ru', tags: [], meta: { stock: 100, min: 30, price: 800, category: 'Одежда' } },
    { id: 'SKU-04', title: 'Кофе зерновой', desc: 'Арабика, 1 кг', status: 'low', date: '2026-12-04', owner: 'Игорь Лебедев', priority: 'high', email: 'i.lebedev@wms.ru', tags: ['Срочно'], meta: { stock: 8, min: 20, price: 1200, category: 'Продукты' } },
    { id: 'SKU-05', title: 'Планшет iPad', desc: 'iPad Air 11, 256 ГБ', status: 'ok', date: '2026-12-05', owner: 'Анна Смирнова', priority: 'medium', email: 'a.smirnova@wms.ru', tags: ['Гарантия'], meta: { stock: 12, min: 5, price: 55000, category: 'Электроника' } },
    { id: 'SKU-06', title: 'Джинсы', desc: 'Размер 32, синие', status: 'out', date: '2026-12-06', owner: 'Мария Орлова', priority: 'high', email: 'm.orlova@wms.ru', tags: ['Срочно'], meta: { stock: 0, min: 10, price: 2500, category: 'Одежда' } },
    { id: 'SKU-07', title: 'Чай зеленый', desc: 'Sencha, 500 г', status: 'ok', date: '2026-12-07', owner: 'Игорь Лебедев', priority: 'low', email: 'i.lebedev@wms.ru', tags: [], meta: { stock: 45, min: 15, price: 600, category: 'Продукты' } },
    { id: 'SKU-08', title: 'Ноутбук Lenovo', desc: 'IdeaPad 5, 16 ГБ RAM', status: 'low', date: '2026-12-08', owner: 'Анна Смирнова', priority: 'high', email: 'a.smirnova@wms.ru', tags: ['Гарантия'], meta: { stock: 3, min: 8, price: 62000, category: 'Электроника' } },
    { id: 'SKU-09', title: 'Настольная лампа', desc: 'LED, регулируемая яркость', status: 'ok', date: '2026-12-09', owner: 'Мария Орлова', priority: 'low', email: 'm.orlova@wms.ru', tags: ['Хрупкое'], meta: { stock: 30, min: 10, price: 1500, category: 'Дом' } },
    { id: 'SKU-10', title: 'Кружка керамическая', desc: '350 мл, белая', status: 'ok', date: '2026-12-10', owner: 'Игорь Лебедев', priority: 'low', email: 'i.lebedev@wms.ru', tags: ['Хрупкое'], meta: { stock: 80, min: 20, price: 400, category: 'Дом' } },
    { id: 'SKU-11', title: 'Шоколад темный', desc: '70% какао, 100 г', status: 'ok', date: '2026-12-11', owner: 'Анна Смирнова', priority: 'medium', email: 'a.smirnova@wms.ru', tags: [], meta: { stock: 60, min: 20, price: 250, category: 'Продукты' } },
    { id: 'SKU-12', title: 'Мышь беспроводная', desc: 'Logitech MX Master 3', status: 'out', date: '2026-12-12', owner: 'Мария Орлова', priority: 'medium', email: 'm.orlova@wms.ru', tags: [], meta: { stock: 0, min: 12, price: 7500, category: 'Электроника' } }
  ],
  categories: [
    { id: 'CAT-01', title: 'Электроника', desc: 'Электронные устройства и комплектующие', status: 'active', date: '2024-01-15', owner: 'Анна Смирнова', priority: 'high', email: 'a.smirnova@wms.ru', tags: [], meta: { products: 5 } },
    { id: 'CAT-02', title: 'Одежда', desc: 'Мужская и женская одежда', status: 'active', date: '2024-02-20', owner: 'Мария Орлова', priority: 'medium', email: 'm.orlova@wms.ru', tags: [], meta: { products: 2 } },
    { id: 'CAT-03', title: 'Продукты', desc: 'Продукты питания и напитки', status: 'active', date: '2024-03-10', owner: 'Игорь Лебедев', priority: 'medium', email: 'i.lebedev@wms.ru', tags: [], meta: { products: 3 } },
    { id: 'CAT-04', title: 'Дом', desc: 'Товары для дома и уюта', status: 'active', date: '2024-04-05', owner: 'Анна Смирнова', priority: 'low', email: 'a.smirnova@wms.ru', tags: [], meta: { products: 2 } },
    { id: 'CAT-05', title: 'Спорт', desc: 'Спортивный инвентарь', status: 'hidden', date: '2024-05-12', owner: 'Мария Орлова', priority: 'low', email: 'm.orlova@wms.ru', tags: [], meta: { products: 0 } }
  ],
  operations: [
    { id: 'OP-01', title: 'Приход · Samsung', desc: 'Поставка от ООО Ромашка', status: 'in', date: '2026-12-01', owner: 'Анна Смирнова', priority: 'medium', email: 'a.smirnova@wms.ru', tags: [], meta: { type: 'Приход', qty: 25, product: 'Смартфон Samsung' } },
    { id: 'OP-02', title: 'Расход · Наушники', desc: 'Продажа клиенту', status: 'out', date: '2026-12-02', owner: 'Игорь Лебедев', priority: 'low', email: 'i.lebedev@wms.ru', tags: [], meta: { type: 'Расход', qty: -5, product: 'Наушники Sony' } },
    { id: 'OP-03', title: 'Приход · Футболка', desc: 'Новая партия', status: 'in', date: '2026-12-03', owner: 'Мария Орлова', priority: 'low', email: 'm.orlova@wms.ru', tags: [], meta: { type: 'Приход', qty: 100, product: 'Футболка х/б' } },
    { id: 'OP-04', title: 'Инвентаризация · Склад', desc: 'Сверка остатков', status: 'inv', date: '2026-12-04', owner: 'Анна Смирнова', priority: 'medium', email: 'a.smirnova@wms.ru', tags: [], meta: { type: 'Инвентаризация', qty: 0, product: 'Все товары' } },
    { id: 'OP-05', title: 'Расход · Кофе', desc: 'Отгрузка в кафе', status: 'out', date: '2026-12-05', owner: 'Игорь Лебедев', priority: 'high', email: 'i.lebedev@wms.ru', tags: ['Срочно'], meta: { type: 'Расход', qty: -12, product: 'Кофе зерновой' } }
  ],
  inventory: [
    { id: 'INV-01', title: 'Инвентаризация декабрь', desc: 'Полная сверка склада', status: 'done', date: '2026-12-04', owner: 'Анна Смирнова', priority: 'medium', email: 'a.smirnova@wms.ru', tags: [], meta: { items: 12, diff: 2 } },
    { id: 'INV-02', title: 'Инвентаризация ноябрь', desc: 'Выборочная сверка', status: 'done', date: '2026-11-10', owner: 'Игорь Лебедев', priority: 'low', email: 'i.lebedev@wms.ru', tags: [], meta: { items: 8, diff: 0 } }
  ]
};
