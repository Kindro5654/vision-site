import type { Article } from '@/lib/articles';

// Справочные статьи для поиска и ИИ-ответов (план SEO/GEO, 30.11.2026).
// Каждая статья — пара ru/en, связанная через pairSlug.
// Цифры о других клубах — из открытых источников на 30.11.2026, источники в тексте.
// Цифры о Vision Club — из паспорта клуба (src/lib/passport.ts); цены подтвердил Алекс 30.11.2026.

const UPDATED = '2026-11-30';

// ================================================================
// 1. СРАВНЕНИЕ БИЗНЕС-КЛУБОВ ДУБАЯ — RU
// ================================================================
const comparisonRu: Article = {
  slug: 'biznes-kluby-dubaya-sravnenie',
  pairSlug: 'business-clubs-in-dubai',
  lang: 'ru',
  title: 'Бизнес-клубы Дубая 2026: сравнение 12 клубов по цене, формату и порогу входа',
  description:
    'Сравнили 12 бизнес-клубов и сообществ Дубая: Vision Club, Атланты, Эквиум, RBC Dubai, Capital Club, The Arts Club, YPO, EO и другие. Цены, требования к обороту, язык и клубный дом в одной таблице с источниками.',
  category: 'Справочник',
  keywords: [
    'бизнес клуб Дубай',
    'бизнес-клубы Дубая',
    'лучшие бизнес-клубы Дубая',
    'русскоязычный бизнес-клуб Дубай',
    'премиальный бизнес-клуб Дубай',
    'бизнес-сообщества ОАЭ',
    'Vision Club',
    'Атланты Дубай',
    'Эквиум Дубай',
    'Capital Club Dubai',
  ],
  publishedAt: UPDATED,
  updatedAt: UPDATED,
  readingTime: '10 мин',
  cover: '/assets/clubhouse/networking.webp',
  coverAlt: 'Предприниматели общаются на встрече в клубном доме Vision Club в Дубае',
  intro:
    'В Дубае десятки бизнес-клубов, но почти все они относятся к одному из четырёх типов: русскоязычные закрытые клубы с форум-группами, международные клубы со своим клубным домом, глобальные форумы первых лиц и открытые сообщества. Ниже сравнение 12 клубов по цене, порогу входа, языку и формату. Данные взяты с официальных сайтов клубов и из прессы, актуальны на 30 ноября 2026 года.',
  toc: [
    { id: 'types', label: 'Какие бывают бизнес-клубы в Дубае' },
    { id: 'table', label: 'Сравнительная таблица 12 клубов' },
    { id: 'russian', label: 'Русскоязычные клубы' },
    { id: 'international', label: 'Международные клубы с клубным домом' },
    { id: 'forums', label: 'Глобальные форумы первых лиц' },
    { id: 'open', label: 'Открытые сообщества и ассоциации' },
    { id: 'choose', label: 'Как выбрать клуб под свою задачу' },
    { id: 'faq', label: 'Частые вопросы' },
  ],
  body: [
    { type: 'h2', id: 'types', text: 'Какие бывают бизнес-клубы в Дубае' },
    {
      type: 'p',
      text: 'Слово «клуб» в Дубае означает очень разные вещи: от бесплатной встречи по вторникам до закрытого клуба с годовым взносом больше $10 000. Чтобы сравнивать честно, удобно разделить их на четыре типа.',
    },
    {
      type: 'ul',
      items: [
        '**Русскоязычные закрытые клубы.** Отбор по обороту и репутации, форум-группы, сотни мероприятий в год. Примеры: Vision Club, Атланты, Эквиум.',
        '**Международные клубы с клубным домом.** Ресторан, лаунж, переговорные и культурная программа в DIFC, общение на английском. Примеры: Capital Club Dubai, The Arts Club Dubai.',
        '**Глобальные форумы первых лиц.** Чаптер в ОАЭ, форум-группы по 8–10 человек, строгие требования к выручке и должности. Примеры: YPO, EO.',
        '**Открытые сообщества и ассоциации.** Вход свободный или за небольшой взнос, главное — мероприятия и знакомства. Примеры: RBC Dubai, Terra, TiE Dubai, Founder Connects.',
      ],
    },
    {
      type: 'callout',
      variant: 'muted',
      text: 'Эту статью подготовил Vision Club, один из клубов в списке. Данные о других клубах взяты из открытых источников на 30.11.2026, ссылки стоят в тексте. Цены меняются, поэтому перед вступлением уточняйте их у самого клуба.',
    },

    { type: 'h2', id: 'table', text: 'Сравнительная таблица 12 бизнес-клубов Дубая' },
    {
      type: 'table',
      headers: ['Клуб', 'Тип', 'Язык', 'Порог входа', 'Цена', 'Клубный дом'],
      rows: [
        ['**Vision Club**', 'Закрытый клуб, 18 форум-групп', 'Русский', 'Оборот от $1 млн, репутационная проверка', '$12 500 в год (офлайн), $3 500 (онлайн)', 'Да, Dubai Internet City'],
        ['**Атланты Дубай**', 'Закрытый клуб, форум-группы', 'Русский', 'Оборот от $1 млн, опыт бизнеса за рубежом', 'Для Дубая не публикуется', 'Нет данных'],
        ['**Эквиум Дубай**', 'Сообщество, форум-группы', 'Русский', 'Оборот от $1 млн, бизнесу от 2 лет, рекомендация', '$10 000 в год (данные 2022 года)', 'Нет данных'],
        ['**RBC Dubai**', 'Деловая ассоциация', 'Русский', 'Бизнес в ОАЭ, связь с Россией и СНГ', '3 000 AED в год (личное), 5 000–7 000 AED (корпоративное)', 'Офис в Business Bay'],
        ['**Terra Dubai**', 'Открытое сообщество', 'Русский, английский', 'Свободный вход', 'Бесплатно', 'Нет'],
        ['**Capital Club Dubai**', 'Частный деловой клуб', 'Английский', 'Заявка, решение комиссии', 'Не публикуется', 'Да, DIFC'],
        ['**The Arts Club Dubai**', 'Частный клуб: культура и бизнес', 'Английский', 'Заявка, рекомендации членов клуба', '15 750 AED разово + 21 900 AED в год', 'Да, DIFC'],
        ['**YPO, чаптер ОАЭ**', 'Глобальный форум CEO', 'Английский', 'До 45 лет, выручка от $16 млн, от 50 сотрудников', '$4 790 вступительный + $4 790 в год + взнос чаптера', 'Нет'],
        ['**EO UAE**', 'Глобальный форум предпринимателей', 'Английский', 'Собственник, выручка от $1 млн', '$3 500 вступительный + $2 470 в год + взнос чаптера', 'Нет'],
        ['**CEO Clubs UAE**', 'Нетворкинг для первых лиц', 'Английский', 'C-level, заявка и интервью', '18 900 AED в год (Elite), 128 500 AED (VIP)', 'Нет'],
        ['**TiE Dubai**', 'Сообщество стартапов и менторов', 'Английский', 'Регистрация; charter-членство по приглашению', 'Не публикуется', 'Нет'],
        ['**Founder Connects**', 'Сообщество фаундеров стартапов', 'Английский', 'Стартап, скрининг заявки', '$97 в месяц или $82 при оплате за год', 'Нет'],
      ],
    },
    {
      type: 'p',
      text: 'Курс для пересчёта: дирхам привязан к доллару, 1 USD = 3,6725 AED. Подробный разбор цен и того, что в них входит, в статье [«Сколько стоит членство в бизнес-клубе в Дубае»](/blog/skolko-stoit-biznes-klub-v-dubae/).',
    },

    { type: 'h2', id: 'russian', text: 'Русскоязычные бизнес-клубы Дубая' },
    { type: 'h3', id: 'vision', text: 'Vision Club' },
    {
      type: 'p',
      text: 'Vision Club — русскоязычный бизнес-клуб для предпринимателей и топ-менеджеров в Дубае, основан в 2021 году Алексеем и Дарьей Наказными. В клубе 220+ предпринимателей из 70+ отраслей, средний оборот бизнеса резидента около $10 млн. Вход от $1 млн годового оборота, каждый кандидат проходит репутационную проверку.',
    },
    {
      type: 'ul',
      items: [
        '**Формат:** 18 форум-групп, 250+ мероприятий в год, персональный бизнес-менеджер у каждого резидента.',
        '**Клубный дом:** Loft Offices 3, Dubai Internet City, только для резидентов и их гостей. Подробнее на странице [клубного дома](/klubnyi-dom/).',
        '**Альянс:** Vision входит в Альянс клубов, это 1 200+ резидентов в 10 странах.',
        '**X Club:** закрытый круг для собственников бизнеса с оборотом от $50 млн.',
        '**Цена:** $12 500 в год за офлайн-членство, $3 500 в год за онлайн-тариф.',
      ],
    },
    {
      type: 'p',
      text: 'Не путайте его с ночным клубом VISION в H Hotel: это разные организации. Все цифры о клубе собраны на странице [«Vision Club: факты и цифры»](/o-klube/).',
    },
    { type: 'h3', id: 'atlanty', text: 'Атланты Дубай' },
    {
      type: 'p',
      text: 'Атланты — сообщество предпринимателей, основанное в Москве в 2017 году. Всего у клуба 1 500+ резидентов ([atlanty.ru](https://atlanty.ru/about/)). Работает в формате форум-групп по 8–10 человек с модератором. В Дубай, по данным [канала клуба](https://t.me/s/atlanty_dubai), берут предпринимателей с подтверждённым оборотом от $1 млн и опытом ведения бизнеса за рубежом. Цену для Дубая клуб открыто не публикует. В России годовое членство стоит 750 000 ₽ ([Коммерсант, 26.11.2025](https://www.kommersant.ru/doc/8213432)).',
    },
    { type: 'h3', id: 'equium', text: 'Эквиум Дубай' },
    {
      type: 'p',
      text: 'Эквиум — закрытое сообщество предпринимателей первого поколения, работает с 2016 года. В нём 400+ резидентов, 13 чаптеров в 4 странах, включая ОАЭ ([equium.community](https://equium.community/ru)). Требования: оборот от $1 млн в год, бизнесу больше 2 лет, рекомендация действующего участника. Перед вступлением кандидат проходит пробный «совет директоров». Цена в Дубае, по данным [Spot.uz за 2022 год](https://www.spot.uz/ru/2022/05/05/equium/), составляла $10 000 в год. Свежих данных нет.',
    },
    { type: 'h3', id: 'rbc', text: 'RBC Dubai (Russian Business Council)' },
    {
      type: 'p',
      text: 'RBC Dubai — некоммерческая деловая ассоциация для торговли и инвестиций между Россией и ОАЭ: конференции, бизнес-миссии, нетворкинг. Это не закрытый клуб с отбором, а ассоциация с понятными тарифами: личное членство стоит 3 000 AED в год, корпоративное — 5 000 AED для компании из России и 7 000 AED для компании из ОАЭ ([rbcdubai.org](https://rbcdubai.org/membership/)). Офис находится в Business Bay.',
    },
    { type: 'h3', id: 'terra', text: 'Terra Dubai' },
    {
      type: 'p',
      text: 'Terra — бесплатный клуб предпринимателей с регулярными нетворкинг-встречами и программой Terra Management Lab. Проект существует с 2018 года, в Дубае работает с 2025-го ([Eventbrite](https://www.eventbrite.com/o/121411233841)). Подходит, чтобы познакомиться с сообществом без обязательств.',
    },

    { type: 'h2', id: 'international', text: 'Международные клубы с клубным домом' },
    { type: 'h3', id: 'capital-club', text: 'Capital Club Dubai' },
    {
      type: 'p',
      text: 'Capital Club Dubai — частный деловой клуб в DIFC (Gate Village), открыт в 2008 году. Есть индивидуальное и корпоративное членство. Кандидат заполняет предварительную анкету, решение принимает отдел членства клуба ([capitalclubdubai.com](https://www.capitalclubdubai.com/membership)). Цены клуб не публикует.',
    },
    { type: 'h3', id: 'arts-club', text: 'The Arts Club Dubai' },
    {
      type: 'p',
      text: 'The Arts Club Dubai — филиал лондонского клуба 1863 года, открыт в DIFC в декабре 2020 года. Это скорее клуб культуры и общения, чем бизнес-сообщество, но многие используют его для деловых встреч. Цены официальные ([theartsclub.ae](https://www.theartsclub.ae/membership)): разовый взнос 15 750 AED и 21 900 AED в год. Для тех, кому нет 30, — 7 875 AED и 10 950 AED в год. Доступ в лондонский клуб стоит ещё 5 780 AED в год.',
    },
    {
      type: 'p',
      text: 'Soho House часто попадает в такие подборки, но своего клубного дома в Дубае у него нет: работает только формат встреч без дома ([Khaleej Times, 2025](https://www.khaleejtimes.com/lifestyle/dubai-private-members-society)).',
    },

    { type: 'h2', id: 'forums', text: 'Глобальные форумы первых лиц: YPO, EO, CEO Clubs' },
    {
      type: 'ul',
      items: [
        '**YPO** — глобальная организация CEO, 38 000+ участников в мире, в ОАЭ работает свой чаптер. Требования ([ypo.org](https://www.ypo.org/membership/)): возраст до 45 лет, первое лицо компании, от 50 сотрудников, выручка от $16 млн. Взносы: $4 790 вступительный и $4 790 в год плюс взнос чаптера ([Asora, 07.2026](https://www.asora.com/family-office-networks/ypo)).',
        '**EO (Entrepreneurs’ Organization)** — глобальный форум собственников, чаптер в ОАЭ работает с 1997 года. Требование — выручка от $1 млн. Взносы: $3 500 разово и $2 470 в год плюс взнос чаптера ([eonetwork.org](https://member.eonetwork.org/why-join/apply-for-membership)).',
        '**CEO Clubs UAE** — нетворкинг для первых лиц: ланчи, ужины, гала, премия. Тариф Elite стоит 18 900 AED в год, VIP — 128 500 AED в год ([ceoclubs.ae](https://www.ceoclubs.ae/content/membership-category-pricing)).',
      ],
    },
    {
      type: 'p',
      text: 'Главное отличие форумов от клубов — строгий формат. Вы годами встречаетесь с одной группой равных по масштабу людей, а общение на английском. Как устроена форум-группа, мы разобрали в статье [«Зачем бизнесу форум-группы»](/blog/zachem-biznesu-forum-gruppy/).',
    },

    { type: 'h2', id: 'open', text: 'Открытые сообщества: TiE Dubai, Founder Connects' },
    {
      type: 'ul',
      items: [
        '**TiE Dubai** — сообщество стартапов и менторов, работает с 2003 года, в сообществе 3 000+ предпринимателей ([Zawya, 2026](https://www.zawya.com/en/press-release/tie-dubai-backs-menas-next-generation-of-founders-with-new-board-and-growth-programmes-416545)). Charter-членство только по приглашению.',
        '**Founder Connects** — сообщество фаундеров стартапов: онлайн-группы по 8–10 человек и встречи в Дубае. Стоит $97 в месяц или $82 в месяц при оплате за год ([founderconnects.com](https://www.founderconnects.com/blog/best-founder-community-dubai-2026)).',
      ],
    },

    { type: 'h2', id: 'choose', text: 'Как выбрать бизнес-клуб в Дубае под свою задачу' },
    {
      type: 'table',
      headers: ['Ваша задача', 'Что смотреть'],
      rows: [
        ['Окружение на русском из проверенных собственников, сделки и партнёры', 'Vision Club, Атланты, Эквиум'],
        ['Статусное место для встреч и деловых обедов на английском', 'Capital Club, The Arts Club'],
        ['Вы CEO до 45 лет с выручкой от $16 млн', 'YPO'],
        ['Нужна группа равных собственников на английском, выручка от $1 млн', 'EO UAE'],
        ['Торговля и инвестиции между Россией и ОАЭ', 'RBC Dubai'],
        ['Стартап на ранней стадии', 'Founder Connects, TiE Dubai'],
        ['Сначала просто познакомиться с людьми бесплатно', 'Terra'],
      ],
    },
    {
      type: 'p',
      text: 'Прежде чем платить, задайте клубу пять вопросов.',
    },
    {
      type: 'ol',
      items: [
        'Какой средний оборот бизнеса у участников и сколько их в Дубае прямо сейчас?',
        'Как проверяют кандидатов и кому отказывают?',
        'Сколько встреч проходит в месяц и сколько из них на вашем языке?',
        'Что входит во взнос, а за что платят отдельно: выезды, ужины, гости?',
        'Можно ли прийти на встречу гостем до вступления?',
      ],
    },

    { type: 'h2', id: 'faq', text: 'Частые вопросы о бизнес-клубах Дубая' },
    {
      type: 'faq',
      items: [
        {
          q: 'Какой бизнес-клуб в Дубае лучший?',
          a: 'Единственного лучшего нет, всё зависит от задачи. Для русскоязычного окружения из проверенных собственников с оборотом от $1 млн обычно рассматривают Vision Club, Атлантов и Эквиум. Для статусного места встреч на английском — Capital Club и The Arts Club. CEO до 45 лет с выручкой от $16 млн подойдёт YPO.',
        },
        {
          q: 'Есть ли в Дубае русскоязычные бизнес-клубы?',
          a: 'Да. Это Vision Club (220+ предпринимателей, свой клубный дом в Dubai Internet City), Атланты Дубай, Эквиум Дубай, деловая ассоциация RBC Dubai и бесплатное сообщество Terra.',
        },
        {
          q: 'Сколько стоит членство в бизнес-клубе в Дубае?',
          a: 'Разброс от бесплатных сообществ до 128 500 AED в год. Деловые ассоциации стоят 3 000–7 000 AED в год. Русскоязычные закрытые клубы — около $10 000–12 500 в год. The Arts Club стоит 15 750 AED разово плюс 21 900 AED в год. Членство в Vision Club — $12 500 в год, онлайн-тариф — $3 500.',
        },
        {
          q: 'Какой оборот нужен, чтобы вступить в бизнес-клуб в Дубае?',
          a: 'Чаще всего от $1 млн в год: так в Vision Club, Атлантах, Эквиуме и EO. В YPO порог выше: выручка от $16 млн, от 50 сотрудников и возраст до 45 лет. Открытые сообщества вроде Terra не требуют подтверждения оборота.',
        },
        {
          q: 'Vision Club — это ночной клуб?',
          a: 'Нет. Vision Club — русскоязычный бизнес-клуб для предпринимателей и топ-менеджеров в Дубае. С ночным клубом VISION в H Hotel он не связан.',
        },
        {
          q: 'Можно ли попасть в бизнес-клуб в Дубае без приглашения?',
          a: 'В большинство закрытых клубов можно подать заявку самостоятельно. Дальше идут интервью и проверка, а в некоторых клубах нужна рекомендация действующего участника. В Vision Club заявку оставляют на сайте, затем менеджер приглашает на знакомство.',
        },
      ],
    },
  ],
  relatedSlugs: ['skolko-stoit-biznes-klub-v-dubae', 'zachem-biznesu-forum-gruppy', 'kak-nayti-biznes-partnera-v-dubae'],
};

// ================================================================
// 1. COMPARISON — EN
// ================================================================
const comparisonEn: Article = {
  slug: 'business-clubs-in-dubai',
  pairSlug: 'biznes-kluby-dubaya-sravnenie',
  lang: 'en',
  title: 'Business Clubs in Dubai 2026: 12 Clubs Compared by Price, Format and Entry Criteria',
  description:
    'A side-by-side comparison of 12 business clubs and communities in Dubai, including Vision Club, Capital Club, The Arts Club, YPO, EO, CEO Clubs and Russian-speaking clubs. Prices, revenue thresholds, language and clubhouse access, with sources.',
  category: 'Guide',
  keywords: [
    'business clubs in Dubai',
    'best business clubs in Dubai',
    'private business club Dubai',
    'business networking Dubai',
    'Russian-speaking business club Dubai',
    'entrepreneur clubs Dubai',
    'Vision Club',
    'Capital Club Dubai',
    'YPO UAE',
    'EO UAE',
  ],
  publishedAt: UPDATED,
  updatedAt: UPDATED,
  readingTime: '10 min',
  cover: '/assets/clubhouse/networking.webp',
  coverAlt: 'Entrepreneurs networking at the Vision Club clubhouse in Dubai',
  intro:
    'Dubai has dozens of business clubs, but nearly all of them fall into one of four types: Russian-speaking private clubs built around forum groups, international members’ clubs with their own clubhouse, global peer organisations for CEOs, and open communities. Below we compare 12 of them by price, entry criteria, language and format. All data comes from the clubs’ official websites and the press, and is current as of 30 November 2026.',
  toc: [
    { id: 'types', label: 'Types of business clubs in Dubai' },
    { id: 'table', label: 'Comparison table of 12 clubs' },
    { id: 'russian', label: 'Russian-speaking clubs' },
    { id: 'international', label: 'International clubs with a clubhouse' },
    { id: 'forums', label: 'Global peer organisations for CEOs' },
    { id: 'open', label: 'Open communities and associations' },
    { id: 'choose', label: 'How to choose the right club' },
    { id: 'faq', label: 'FAQ' },
  ],
  body: [
    { type: 'h2', id: 'types', text: 'What types of business clubs are there in Dubai?' },
    {
      type: 'p',
      text: 'In Dubai the word “club” covers very different things, from a free Tuesday meetup to a vetted private club with annual fees above $10,000. For a fair comparison it helps to split them into four types.',
    },
    {
      type: 'ul',
      items: [
        '**Russian-speaking private clubs.** Selection by revenue and reputation, forum groups and hundreds of events a year. Examples: Vision Club, Atlanty, Equium.',
        '**International members’ clubs with a clubhouse.** Restaurant, lounge, meeting rooms and a cultural programme in DIFC, conducted in English. Examples: Capital Club Dubai, The Arts Club Dubai.',
        '**Global peer organisations.** A UAE chapter, forum groups of 8–10 people and strict revenue and role criteria. Examples: YPO, EO.',
        '**Open communities and associations.** Free or low-cost entry, focused on events and introductions. Examples: RBC Dubai, Terra, TiE Dubai, Founder Connects.',
      ],
    },
    {
      type: 'callout',
      variant: 'muted',
      text: 'This guide was written by Vision Club, one of the clubs on the list. Information about other clubs comes from public sources as of 30 November 2026, linked in the text. Prices change, so always confirm them with the club before joining.',
    },

    { type: 'h2', id: 'table', text: 'Comparison table: 12 business clubs in Dubai' },
    {
      type: 'table',
      headers: ['Club', 'Type', 'Language', 'Entry criteria', 'Price', 'Clubhouse'],
      rows: [
        ['**Vision Club**', 'Private club, 18 forum groups', 'Russian', 'Revenue from $1M, reputation check', '$12,500 a year (in person), $3,500 (online)', 'Yes, Dubai Internet City'],
        ['**Atlanty Dubai**', 'Private club, forum groups', 'Russian', 'Revenue from $1M, experience running a business abroad', 'Not published for Dubai', 'No data'],
        ['**Equium Dubai**', 'Community, forum groups', 'Russian', 'Revenue from $1M, business 2+ years old, referral', '$10,000 a year (2022 data)', 'No data'],
        ['**RBC Dubai**', 'Business association', 'Russian', 'Doing business in the UAE with links to Russia/CIS', 'AED 3,000 a year (individual), AED 5,000–7,000 (corporate)', 'Office in Business Bay'],
        ['**Terra Dubai**', 'Open community', 'Russian, English', 'Open entry', 'Free', 'No'],
        ['**Capital Club Dubai**', 'Private business club', 'English', 'Application, committee decision', 'Not published', 'Yes, DIFC'],
        ['**The Arts Club Dubai**', 'Private members’ club: culture and business', 'English', 'Application, member referrals', 'AED 15,750 one-off + AED 21,900 a year', 'Yes, DIFC'],
        ['**YPO, UAE chapter**', 'Global CEO organisation', 'English', 'Under 45, revenue from $16M, 50+ employees', '$4,790 initiation + $4,790 a year + chapter dues', 'No'],
        ['**EO UAE**', 'Global entrepreneurs’ organisation', 'English', 'Owner, revenue from $1M', '$3,500 initiation + $2,470 a year + chapter dues', 'No'],
        ['**CEO Clubs UAE**', 'Networking for senior executives', 'English', 'C-level, application and interview', 'AED 18,900 a year (Elite), AED 128,500 (VIP)', 'No'],
        ['**TiE Dubai**', 'Startup and mentor community', 'English', 'Registration; charter membership by invitation', 'Not published', 'No'],
        ['**Founder Connects**', 'Startup founder community', 'English', 'Startup founders, application screening', '$97 a month, or $82 a month paid annually', 'No'],
      ],
    },
    {
      type: 'p',
      text: 'Exchange rate: the dirham is pegged to the dollar at 1 USD = AED 3.6725. For a detailed breakdown of fees and what they include, see [“How much does business club membership cost in Dubai?”](/en/blog/business-club-membership-cost-dubai/).',
    },

    { type: 'h2', id: 'russian', text: 'Russian-speaking business clubs in Dubai' },
    { type: 'h3', id: 'vision', text: 'Vision Club' },
    {
      type: 'p',
      text: 'Vision Club is a Russian-speaking business club for entrepreneurs and senior executives in Dubai, founded in 2021 by Alexey and Daria Nakazny. It has 220+ entrepreneurs from 70+ industries, and the average member business turns over around $10M a year. Entry starts at $1M in annual revenue, and every candidate goes through a reputation check.',
    },
    {
      type: 'ul',
      items: [
        '**Format:** 18 forum groups, 250+ events a year and a dedicated relationship manager for every member.',
        '**Clubhouse:** Loft Offices 3, Dubai Internet City, open only to members and their guests. See the [clubhouse page](/en/clubhouse/).',
        '**Alliance:** Vision is part of Alliance Clubs, with 1,200+ members in 10 countries.',
        '**X Club:** a private circle for owners of businesses with $50M+ in annual revenue.',
        '**Price:** $12,500 a year for in-person membership, $3,500 a year for the online plan.',
      ],
    },
    {
      type: 'p',
      text: 'Vision Club is not a nightclub and has no connection to the VISION nightclub at H Hotel. All key figures are collected on the [“Vision Club: facts and figures”](/en/about/) page.',
    },
    { type: 'h3', id: 'atlanty', text: 'Atlanty Dubai' },
    {
      type: 'p',
      text: 'Atlanty is an entrepreneurs’ community founded in Moscow in 2017, with 1,500+ members overall ([atlanty.ru](https://atlanty.ru/about/)). It runs forum groups of 8–10 people with a moderator. According to the [club’s Dubai channel](https://t.me/s/atlanty_dubai), it accepts entrepreneurs with verified revenue from $1M and experience running a business abroad. Dubai pricing is not published. In Russia an annual membership costs RUB 750,000 ([Kommersant, 26 Nov 2025](https://www.kommersant.ru/doc/8213432)).',
    },
    { type: 'h3', id: 'equium', text: 'Equium Dubai' },
    {
      type: 'p',
      text: 'Equium is a private community of first-generation entrepreneurs, running since 2016, with 400+ members and 13 chapters in 4 countries including the UAE ([equium.community](https://equium.community/ru)). Criteria: revenue from $1M a year, a business at least 2 years old and a referral from an existing member. Candidates sit in on a trial “board of directors” session before joining. In 2022 the Dubai fee was $10,000 a year ([Spot.uz](https://www.spot.uz/ru/2022/05/05/equium/)). No more recent figure is available.',
    },
    { type: 'h3', id: 'rbc', text: 'RBC Dubai (Russian Business Council)' },
    {
      type: 'p',
      text: 'RBC Dubai is a non-profit business association for trade and investment between Russia and the UAE, running conferences, trade missions and networking. It is an association with published rates rather than a vetted club: AED 3,000 a year for individual membership, AED 5,000 for a Russian company and AED 7,000 for a UAE company ([rbcdubai.org](https://rbcdubai.org/membership/)). Its office is in Business Bay.',
    },
    { type: 'h3', id: 'terra', text: 'Terra Dubai' },
    {
      type: 'p',
      text: 'Terra is a free entrepreneurs’ club with regular networking meetups and the Terra Management Lab programme. The project dates back to 2018 and has been active in Dubai since 2025 ([Eventbrite](https://www.eventbrite.com/o/121411233841)). A good way to meet the community without commitment.',
    },

    { type: 'h2', id: 'international', text: 'International members’ clubs with a clubhouse' },
    { type: 'h3', id: 'capital-club', text: 'Capital Club Dubai' },
    {
      type: 'p',
      text: 'Capital Club Dubai is a private business club in DIFC (Gate Village), opened in 2008. It offers individual and corporate membership. Candidates complete a pre-qualification form and the membership team makes the decision ([capitalclubdubai.com](https://www.capitalclubdubai.com/membership)). Fees are not published.',
    },
    { type: 'h3', id: 'arts-club', text: 'The Arts Club Dubai' },
    {
      type: 'p',
      text: 'The Arts Club Dubai is the DIFC outpost of the London club founded in 1863, opened in December 2020. It is more a cultural and social club than a business community, though many members use it for business meetings. Official fees ([theartsclub.ae](https://www.theartsclub.ae/membership)): a one-off AED 15,750 assessment fee plus AED 21,900 a year. Under-30s pay AED 7,875 and AED 10,950 a year. Access to the London club costs an extra AED 5,780 a year.',
    },
    {
      type: 'p',
      text: 'Soho House often appears in these lists, but it has no physical house in Dubai and runs only its programme for cities without a house ([Khaleej Times, 2025](https://www.khaleejtimes.com/lifestyle/dubai-private-members-society)).',
    },

    { type: 'h2', id: 'forums', text: 'Global peer organisations: YPO, EO, CEO Clubs' },
    {
      type: 'ul',
      items: [
        '**YPO** is a global organisation of chief executives with 38,000+ members and a UAE chapter. Criteria ([ypo.org](https://www.ypo.org/membership/)): under 45, the top executive of a company, 50+ employees and revenue from $16M. Fees: $4,790 initiation and $4,790 a year, plus chapter dues ([Asora, July 2026](https://www.asora.com/family-office-networks/ypo)).',
        '**EO (Entrepreneurs’ Organization)** is a global peer network of business owners, with a UAE chapter since 1997. Revenue must be at least $1M. Fees: $3,500 one-off and $2,470 a year, plus chapter dues ([eonetwork.org](https://member.eonetwork.org/why-join/apply-for-membership)).',
        '**CEO Clubs UAE** offers networking for senior executives: lunches, dinners, galas and an awards programme. Elite membership costs AED 18,900 a year, VIP AED 128,500 a year ([ceoclubs.ae](https://www.ceoclubs.ae/content/membership-category-pricing)).',
      ],
    },
    {
      type: 'p',
      text: 'The main difference between peer organisations and clubs is the strict format: you meet the same group of peers for years, in English. For how forum groups work, see our article on [forum groups](/blog/zachem-biznesu-forum-gruppy/) (in Russian).',
    },

    { type: 'h2', id: 'open', text: 'Open communities: TiE Dubai, Founder Connects' },
    {
      type: 'ul',
      items: [
        '**TiE Dubai** is a startup and mentor community founded in 2003, with 3,000+ entrepreneurs ([Zawya, 2026](https://www.zawya.com/en/press-release/tie-dubai-backs-menas-next-generation-of-founders-with-new-board-and-growth-programmes-416545)). Charter membership is by invitation only.',
        '**Founder Connects** is a community for startup founders: online groups of 8–10 people plus meetups in Dubai. It costs $97 a month, or $82 a month paid annually ([founderconnects.com](https://www.founderconnects.com/blog/best-founder-community-dubai-2026)).',
      ],
    },

    { type: 'h2', id: 'choose', text: 'How to choose a business club in Dubai' },
    {
      type: 'table',
      headers: ['Your goal', 'Where to look'],
      rows: [
        ['A Russian-speaking circle of vetted business owners, deals and partners', 'Vision Club, Atlanty, Equium'],
        ['A prestigious venue for meetings and business lunches in English', 'Capital Club, The Arts Club'],
        ['You are a CEO under 45 with $16M+ revenue', 'YPO'],
        ['An English-speaking peer group of owners with $1M+ revenue', 'EO UAE'],
        ['Trade and investment between Russia and the UAE', 'RBC Dubai'],
        ['An early-stage startup', 'Founder Connects, TiE Dubai'],
        ['Meeting people for free before committing', 'Terra'],
      ],
    },
    { type: 'p', text: 'Before you pay, ask the club five questions.' },
    {
      type: 'ol',
      items: [
        'What is the average revenue of members’ businesses, and how many members are in Dubai right now?',
        'How are candidates vetted, and who gets turned down?',
        'How many meetings happen each month, and how many are in your language?',
        'What is included in the fee, and what costs extra: trips, dinners, guests?',
        'Can you attend a meeting as a guest before joining?',
      ],
    },

    { type: 'h2', id: 'faq', text: 'FAQ: business clubs in Dubai' },
    {
      type: 'faq',
      items: [
        {
          q: 'What is the best business club in Dubai?',
          a: 'There is no single best club; it depends on your goal. For a Russian-speaking circle of vetted owners with $1M+ revenue, people usually consider Vision Club, Atlanty and Equium. For a prestigious English-speaking venue, Capital Club and The Arts Club. For CEOs under 45 with $16M+ revenue, YPO.',
        },
        {
          q: 'Are there Russian-speaking business clubs in Dubai?',
          a: 'Yes: Vision Club (220+ entrepreneurs and its own clubhouse in Dubai Internet City), Atlanty Dubai, Equium Dubai, the RBC Dubai business association and the free Terra community.',
        },
        {
          q: 'How much does a business club in Dubai cost?',
          a: 'Anywhere from free to AED 128,500 a year. Business associations charge AED 3,000–7,000 a year, Russian-speaking private clubs around $10,000–12,500 a year, and The Arts Club AED 15,750 one-off plus AED 21,900 a year. Vision Club costs $12,500 a year, or $3,500 for the online plan.',
        },
        {
          q: 'What revenue do I need to join a business club in Dubai?',
          a: 'Most often $1M a year: that is the threshold at Vision Club, Atlanty, Equium and EO. YPO sets the bar higher, at $16M revenue, 50+ employees and an age limit of 45. Open communities such as Terra do not require proof of revenue.',
        },
        {
          q: 'Is Vision Club a nightclub?',
          a: 'No. Vision Club is a Russian-speaking business club for entrepreneurs and senior executives in Dubai. It has no connection to the VISION nightclub at H Hotel.',
        },
        {
          q: 'Can I join a business club in Dubai without an invitation?',
          a: 'Most private clubs accept direct applications, followed by an interview and vetting; some also require a referral from an existing member. At Vision Club you apply on the website, and a manager then invites you to an introductory meeting.',
        },
      ],
    },
  ],
  relatedSlugs: ['business-club-membership-cost-dubai'],
};

// ================================================================
// 2. СКОЛЬКО СТОИТ ЧЛЕНСТВО — RU
// ================================================================
const costRu: Article = {
  slug: 'skolko-stoit-biznes-klub-v-dubae',
  pairSlug: 'business-club-membership-cost-dubai',
  lang: 'ru',
  title: 'Сколько стоит членство в бизнес-клубе в Дубае в 2026 году: цены и что входит',
  description:
    'Цены на членство в бизнес-клубах Дубая на 2026 год: от бесплатных сообществ до 128 500 AED в год. Вступительные и годовые взносы Vision Club, The Arts Club, YPO, EO, CEO Clubs, RBC Dubai и других, что входит в цену и о чём спросить до оплаты.',
  category: 'Справочник',
  keywords: [
    'сколько стоит бизнес-клуб в Дубае',
    'стоимость членства бизнес-клуб Дубай',
    'цена бизнес-клуба Дубай',
    'членский взнос бизнес-клуб',
    'бизнес клуб Дубай цена',
    'как вступить в бизнес-клуб',
    'Vision Club цена',
    'премиальный бизнес-клуб Дубай',
  ],
  publishedAt: UPDATED,
  updatedAt: UPDATED,
  readingTime: '8 мин',
  cover: '/assets/clubhouse/lounge-hero.webp',
  coverAlt: 'Лаунж клубного дома Vision Club в Dubai Internet City',
  intro:
    'Членство в бизнес-клубе в Дубае стоит от нуля до 128 500 AED (около $35 000) в год. Открытые сообщества бесплатны, деловые ассоциации берут 3 000–7 000 AED в год. Русскоязычные закрытые клубы с форум-группами стоят около $10 000–12 500 в год, международные клубы с клубным домом — от 37 650 AED (около $10 250) за первый год. Ниже цены по конкретным клубам, из чего складывается платёж и о чём спросить до оплаты.',
  toc: [
    { id: 'levels', label: 'Короткий ответ: шесть ценовых уровней' },
    { id: 'prices', label: 'Цены по клубам на 2026 год' },
    { id: 'structure', label: 'Из чего складывается цена' },
    { id: 'vision', label: 'Сколько стоит Vision Club и что входит' },
    { id: 'worth', label: 'Как понять, стоит ли клуб своих денег' },
    { id: 'faq', label: 'Частые вопросы' },
  ],
  body: [
    { type: 'h2', id: 'levels', text: 'Короткий ответ: сколько стоит бизнес-клуб в Дубае' },
    {
      type: 'table',
      headers: ['Уровень', 'Примеры', 'Цена в год'],
      rows: [
        ['Открытые сообщества', 'Terra, Startup Grind', 'Бесплатно или до 100 AED за встречу'],
        ['Деловые ассоциации', 'RBC Dubai', '3 000–7 000 AED ($820–1 900)'],
        ['Онлайн-сообщества', 'Founder Connects, онлайн-тариф Vision Club', '$984–3 500'],
        ['Глобальные форумы первых лиц', 'EO, YPO', '$5 970–9 580 за первый год + взнос чаптера'],
        ['Русскоязычные закрытые клубы', 'Vision Club, Эквиум', '$10 000–12 500'],
        ['Клубы с клубным домом и премиум-нетворкинг', 'The Arts Club, CEO Clubs VIP', 'от 37 650 AED за первый год, до 128 500 AED в год'],
      ],
    },
    {
      type: 'callout',
      variant: 'muted',
      text: 'Статью подготовил Vision Club. Цены других клубов взяты из открытых источников на 30.11.2026, ссылки стоят в тексте. Цены меняются, поэтому перед оплатой уточняйте их у клуба. Курс: 1 USD = 3,6725 AED.',
    },

    { type: 'h2', id: 'prices', text: 'Цены на членство в бизнес-клубах Дубая в 2026 году' },
    {
      type: 'table',
      headers: ['Клуб', 'Вступительный взнос', 'Годовой взнос', 'Первый год в долларах', 'Источник'],
      rows: [
        ['**Vision Club**', 'Входит в годовой', '$12 500 (офлайн), $3 500 (онлайн)', '$12 500 / $3 500', 'Vision Club, 11.2026'],
        ['**The Arts Club Dubai**', '15 750 AED', '21 900 AED', '≈ $10 250', '[theartsclub.ae](https://www.theartsclub.ae/membership), 11.2026'],
        ['**YPO**', '$4 790', '$4 790 + взнос чаптера', 'от $9 580', '[Asora](https://www.asora.com/family-office-networks/ypo), 07.2026'],
        ['**EO**', '$3 500', '$2 470 + взнос чаптера', 'от $5 970', '[eonetwork.org](https://member.eonetwork.org/why-join/apply-for-membership)'],
        ['**CEO Clubs UAE, Elite**', '—', '18 900 AED', '≈ $5 150', '[ceoclubs.ae](https://www.ceoclubs.ae/content/membership-category-pricing), 11.2026'],
        ['**CEO Clubs UAE, VIP**', '—', '128 500 AED', '≈ $35 000', '[ceoclubs.ae](https://www.ceoclubs.ae/content/membership-category-pricing), 11.2026'],
        ['**Эквиум Дубай**', '—', '$10 000', '$10 000', '[Spot.uz](https://www.spot.uz/ru/2022/05/05/equium/), 2022'],
        ['**RBC Dubai**', '—', '3 000 AED (личное), 5 000–7 000 AED (корпоративное)', '≈ $820–1 900', '[rbcdubai.org](https://rbcdubai.org/membership/)'],
        ['**Founder Connects**', '—', '$984–1 164', '$984–1 164', '[founderconnects.com](https://www.founderconnects.com/blog/best-founder-community-dubai-2026), 06.2026'],
        ['**Terra Dubai**', '—', 'Бесплатно', '$0', '[Eventbrite](https://www.eventbrite.com/o/121411233841)'],
        ['**Capital Club Dubai**', 'Не публикуется', 'Не публикуется', '—', '[capitalclubdubai.com](https://www.capitalclubdubai.com/membership)'],
        ['**Атланты Дубай**', 'Не публикуется', 'Не публикуется (в России 750 000 ₽)', '—', '[Коммерсант](https://www.kommersant.ru/doc/8213432), 11.2025'],
      ],
    },
    {
      type: 'p',
      text: 'Сравнение тех же клубов по формату, языку и порогу входа — в статье [«Бизнес-клубы Дубая 2026: сравнение 12 клубов»](/blog/biznes-kluby-dubaya-sravnenie/).',
    },

    { type: 'h2', id: 'structure', text: 'Из чего складывается цена членства' },
    {
      type: 'ul',
      items: [
        '**Разовый вступительный взнос.** Его берут международные клубы и глобальные форумы: The Arts Club — 15 750 AED, EO — $3 500, YPO — $4 790. Платится один раз при вступлении.',
        '**Годовой взнос.** Основной платёж, его продлевают каждый год. В русскоязычных клубах обычно есть только он.',
        '**Взнос местного чаптера.** В YPO и EO к глобальному взносу добавляется взнос отделения в ОАЭ. Его размер публично не раскрывают.',
        '**Расходы внутри клуба.** В клубах с рестораном отдельно оплачиваются ужины, мероприятия и гости ([Engel & Völkers, 12.2025](https://www.engelvoelkers.com/ae/en/resources/private-members-club-dubai)).',
        '**Особые тарифы.** Многие клубы дают скидку молодым участникам и парам. Например, в The Arts Club членство до 30 лет стоит 7 875 AED разово плюс 10 950 AED в год.',
      ],
    },
    {
      type: 'p',
      text: 'Многие клубы цену не публикуют и называют её только на собеседовании. Так делают Capital Club и Атланты в Дубае. Сравнивайте не только сумму, но и то, сколько встреч, людей и сделок за ней стоит.',
    },

    { type: 'h2', id: 'vision', text: 'Сколько стоит Vision Club и что входит в членство' },
    {
      type: 'p',
      text: 'Офлайн-членство в Vision Club для новых резидентов стоит **$12 500 в год**. Онлайн-тариф стоит **$3 500 в год**. Вход от $1 млн годового оборота, каждый кандидат проходит репутационную проверку. Для действующих резидентов при продлении действуют отдельные тарифы.',
    },
    { type: 'p', text: 'Что получает резидент за офлайн-членство:' },
    {
      type: 'ul',
      items: [
        '**Окружение:** 220+ предпринимателей в Дубае из 70+ отраслей, средний оборот бизнеса около $10 млн.',
        '**Форум-группы:** 18 групп, в каждой равные по масштабу собственники.',
        '**Мероприятия:** 250+ в год — большие встречи, ужины, разборы бизнесов, подклубы по интересам, семейные выезды.',
        '**Клубный дом** в Dubai Internet City для встреч резидентов и их гостей.',
        '**Персональный бизнес-менеджер**, который знакомит с нужными людьми внутри клуба.',
        '**Альянс клубов:** 1 200+ резидентов в 10 странах.',
        '**Приложение клуба** с базой резидентов, чатами и записью на мероприятия.',
      ],
    },
    {
      type: 'p',
      text: 'Для собственников бизнеса с оборотом от $50 млн внутри клуба есть отдельный закрытый круг X Club. Что входит в онлайн-тариф и как проходит отбор, менеджер клуба рассказывает на первой встрече. Оставить заявку можно [на главной странице](/#apply).',
    },

    { type: 'h2', id: 'worth', text: 'Как понять, стоит ли бизнес-клуб своих денег' },
    {
      type: 'p',
      text: 'Одна сделка, один партнёр или один найм через клуб обычно окупают годовой взнос. Поэтому решает не цена, а то, кто будет сидеть с вами за одним столом. Прежде чем платить, задайте пять вопросов.',
    },
    {
      type: 'ol',
      items: [
        'Какой средний оборот бизнеса у участников и сколько их в Дубае прямо сейчас?',
        'Как проверяют кандидатов и кому отказывают?',
        'Сколько встреч в месяц и сколько из них на вашем языке?',
        'Что входит во взнос, а за что придётся платить отдельно?',
        'Можно ли прийти гостем до вступления и поговорить с действующими участниками?',
      ],
    },

    { type: 'h2', id: 'faq', text: 'Частые вопросы о стоимости бизнес-клубов в Дубае' },
    {
      type: 'faq',
      items: [
        {
          q: 'Сколько стоит вступить в бизнес-клуб в Дубае?',
          a: 'От бесплатно до 128 500 AED в год. Деловые ассоциации стоят 3 000–7 000 AED в год. Русскоязычные закрытые клубы — около $10 000–12 500 в год. Международные клубы с клубным домом — от 37 650 AED за первый год (The Arts Club).',
        },
        {
          q: 'Сколько стоит членство в Vision Club?',
          a: 'Офлайн-членство для новых резидентов стоит $12 500 в год, онлайн-тариф — $3 500 в год. Вход от $1 млн годового оборота и после репутационной проверки.',
        },
        {
          q: 'Есть ли бесплатные бизнес-клубы в Дубае?',
          a: 'Да. Terra Dubai — бесплатный клуб предпринимателей с регулярными встречами. На встречи Startup Grind Dubai вход бесплатный или до 100 AED. Это хороший способ познакомиться с людьми до вступления в платный клуб.',
        },
        {
          q: 'Нужно ли платить вступительный взнос?',
          a: 'Зависит от клуба. Международные клубы и глобальные форумы берут разовый взнос: The Arts Club — 15 750 AED, EO — $3 500, YPO — $4 790. В русскоязычных клубах обычно платят только годовой взнос.',
        },
        {
          q: 'Почему многие клубы не публикуют цены?',
          a: 'Закрытые клубы отбирают участников и называют условия после знакомства: тариф может зависеть от формата участия и масштаба бизнеса. Так делают Capital Club и Атланты в Дубае. Vision Club публикует базовые цены: $12 500 в год офлайн и $3 500 онлайн.',
        },
        {
          q: 'В какой валюте платят членские взносы в Дубае?',
          a: 'Международные клубы обычно называют цену в дирхамах (AED), русскоязычные и глобальные форумы — в долларах. Дирхам привязан к доллару: 1 USD = 3,6725 AED.',
        },
      ],
    },
  ],
  relatedSlugs: ['biznes-kluby-dubaya-sravnenie', 'zachem-biznesu-forum-gruppy', 'kak-nayti-biznes-partnera-v-dubae'],
};

// ================================================================
// 2. MEMBERSHIP COST — EN
// ================================================================
const costEn: Article = {
  slug: 'business-club-membership-cost-dubai',
  pairSlug: 'skolko-stoit-biznes-klub-v-dubae',
  lang: 'en',
  title: 'How Much Does Business Club Membership Cost in Dubai in 2026? Prices and What’s Included',
  description:
    'Business club membership prices in Dubai for 2026, from free communities to AED 128,500 a year. Joining and annual fees for Vision Club, The Arts Club, YPO, EO, CEO Clubs, RBC Dubai and more, what the fee includes and what to ask before you pay.',
  category: 'Guide',
  keywords: [
    'business club membership cost Dubai',
    'how much does a business club cost in Dubai',
    'private members club Dubai price',
    'business club Dubai fees',
    'networking club Dubai membership',
    'YPO membership cost',
    'Vision Club membership',
    'private business club Dubai for entrepreneurs',
  ],
  publishedAt: UPDATED,
  updatedAt: UPDATED,
  readingTime: '8 min',
  cover: '/assets/clubhouse/lounge-hero.webp',
  coverAlt: 'The lounge at the Vision Club clubhouse in Dubai Internet City',
  intro:
    'Business club membership in Dubai costs anywhere from nothing to AED 128,500 (about $35,000) a year. Open communities are free and business associations charge AED 3,000–7,000 a year. Russian-speaking private clubs built around forum groups cost around $10,000–12,500 a year, and international clubs with a clubhouse start at AED 37,650 (about $10,250) for the first year. Below are prices for specific clubs, how the fees are structured and what to ask before you pay.',
  toc: [
    { id: 'levels', label: 'Short answer: six price tiers' },
    { id: 'prices', label: 'Club-by-club prices for 2026' },
    { id: 'structure', label: 'How membership fees are structured' },
    { id: 'vision', label: 'Vision Club: price and what’s included' },
    { id: 'worth', label: 'Is a business club worth the money?' },
    { id: 'faq', label: 'FAQ' },
  ],
  body: [
    { type: 'h2', id: 'levels', text: 'Short answer: how much does a business club in Dubai cost?' },
    {
      type: 'table',
      headers: ['Tier', 'Examples', 'Price per year'],
      rows: [
        ['Open communities', 'Terra, Startup Grind', 'Free, or up to AED 100 per event'],
        ['Business associations', 'RBC Dubai', 'AED 3,000–7,000 ($820–1,900)'],
        ['Online communities', 'Founder Connects, Vision Club online plan', '$984–3,500'],
        ['Global peer organisations', 'EO, YPO', '$5,970–9,580 in year one + chapter dues'],
        ['Russian-speaking private clubs', 'Vision Club, Equium', '$10,000–12,500'],
        ['Clubhouse clubs and premium networking', 'The Arts Club, CEO Clubs VIP', 'From AED 37,650 in year one, up to AED 128,500 a year'],
      ],
    },
    {
      type: 'callout',
      variant: 'muted',
      text: 'This guide was written by Vision Club. Prices for other clubs come from public sources as of 30 November 2026, linked in the text. Prices change, so confirm them with the club before paying. Exchange rate: 1 USD = AED 3.6725.',
    },

    { type: 'h2', id: 'prices', text: 'Business club membership prices in Dubai, 2026' },
    {
      type: 'table',
      headers: ['Club', 'Joining fee', 'Annual fee', 'Year one in USD', 'Source'],
      rows: [
        ['**Vision Club**', 'Included in annual fee', '$12,500 (in person), $3,500 (online)', '$12,500 / $3,500', 'Vision Club, Nov 2026'],
        ['**The Arts Club Dubai**', 'AED 15,750', 'AED 21,900', '≈ $10,250', '[theartsclub.ae](https://www.theartsclub.ae/membership), Nov 2026'],
        ['**YPO**', '$4,790', '$4,790 + chapter dues', 'from $9,580', '[Asora](https://www.asora.com/family-office-networks/ypo), Jul 2026'],
        ['**EO**', '$3,500', '$2,470 + chapter dues', 'from $5,970', '[eonetwork.org](https://member.eonetwork.org/why-join/apply-for-membership)'],
        ['**CEO Clubs UAE, Elite**', '—', 'AED 18,900', '≈ $5,150', '[ceoclubs.ae](https://www.ceoclubs.ae/content/membership-category-pricing), Nov 2026'],
        ['**CEO Clubs UAE, VIP**', '—', 'AED 128,500', '≈ $35,000', '[ceoclubs.ae](https://www.ceoclubs.ae/content/membership-category-pricing), Nov 2026'],
        ['**Equium Dubai**', '—', '$10,000', '$10,000', '[Spot.uz](https://www.spot.uz/ru/2022/05/05/equium/), 2022'],
        ['**RBC Dubai**', '—', 'AED 3,000 (individual), AED 5,000–7,000 (corporate)', '≈ $820–1,900', '[rbcdubai.org](https://rbcdubai.org/membership/)'],
        ['**Founder Connects**', '—', '$984–1,164', '$984–1,164', '[founderconnects.com](https://www.founderconnects.com/blog/best-founder-community-dubai-2026), Jun 2026'],
        ['**Terra Dubai**', '—', 'Free', '$0', '[Eventbrite](https://www.eventbrite.com/o/121411233841)'],
        ['**Capital Club Dubai**', 'Not published', 'Not published', '—', '[capitalclubdubai.com](https://www.capitalclubdubai.com/membership)'],
        ['**Atlanty Dubai**', 'Not published', 'Not published (RUB 750,000 in Russia)', '—', '[Kommersant](https://www.kommersant.ru/doc/8213432), Nov 2025'],
      ],
    },
    {
      type: 'p',
      text: 'For the same clubs compared by format, language and entry criteria, see [“Business clubs in Dubai 2026: 12 clubs compared”](/en/blog/business-clubs-in-dubai/).',
    },

    { type: 'h2', id: 'structure', text: 'How business club membership fees are structured' },
    {
      type: 'ul',
      items: [
        '**One-off joining fee.** Charged by international clubs and global organisations: AED 15,750 at The Arts Club, $3,500 at EO, $4,790 at YPO. You pay it once, when you join.',
        '**Annual fee.** The main payment, renewed every year. Russian-speaking clubs usually charge only this.',
        '**Local chapter dues.** At YPO and EO the UAE chapter adds its own dues on top of the global fee. The amount is not published.',
        '**Spending inside the club.** At clubs with a restaurant, dining, events and guests are paid separately ([Engel & Völkers, Dec 2025](https://www.engelvoelkers.com/ae/en/resources/private-members-club-dubai)).',
        '**Special rates.** Many clubs offer reduced rates for younger members and couples. At The Arts Club, for example, under-30 membership costs AED 7,875 one-off plus AED 10,950 a year.',
      ],
    },
    {
      type: 'p',
      text: 'Many clubs do not publish their prices and only share them at the interview stage; Capital Club and Atlanty Dubai are examples. Compare not just the fee but how many meetings, people and deals stand behind it.',
    },

    { type: 'h2', id: 'vision', text: 'How much does Vision Club cost, and what’s included?' },
    {
      type: 'p',
      text: 'In-person membership at Vision Club costs **$12,500 a year** for new members. The online plan costs **$3,500 a year**. Entry starts at $1M in annual revenue, and every candidate goes through a reputation check. Existing members renew on separate terms.',
    },
    { type: 'p', text: 'What in-person membership includes:' },
    {
      type: 'ul',
      items: [
        '**Network:** 220+ entrepreneurs in Dubai from 70+ industries; the average member business turns over around $10M.',
        '**Forum groups:** 18 groups of owners running businesses of a similar scale.',
        '**Events:** 250+ a year, including large meetups, dinners, business deep dives, interest sub-clubs and family trips.',
        '**Clubhouse** in Dubai Internet City for members and their guests.',
        '**Dedicated relationship manager** who makes the right introductions inside the club.',
        '**Alliance Clubs:** 1,200+ members in 10 countries.',
        '**Club app** with a member directory, chats and event booking.',
      ],
    },
    {
      type: 'p',
      text: 'Owners of businesses with $50M+ in revenue can join X Club, a private circle within Vision Club. A club manager explains what the online plan includes and how selection works at the first meeting. You can apply [on the home page](/en/#apply).',
    },

    { type: 'h2', id: 'worth', text: 'Is a business club in Dubai worth the money?' },
    {
      type: 'p',
      text: 'A single deal, partner or hire through a club usually covers the annual fee. What matters most is not the price but who sits at the table with you. Before you pay, ask five questions.',
    },
    {
      type: 'ol',
      items: [
        'What is the average revenue of members’ businesses, and how many members are in Dubai right now?',
        'How are candidates vetted, and who gets turned down?',
        'How many meetings happen each month, and how many are in your language?',
        'What does the fee include, and what will you pay for separately?',
        'Can you attend as a guest before joining and talk to current members?',
      ],
    },

    { type: 'h2', id: 'faq', text: 'FAQ: business club membership cost in Dubai' },
    {
      type: 'faq',
      items: [
        {
          q: 'How much does it cost to join a business club in Dubai?',
          a: 'Anywhere from free to AED 128,500 a year. Business associations charge AED 3,000–7,000 a year, Russian-speaking private clubs around $10,000–12,500 a year, and international clubhouse clubs from AED 37,650 for the first year (The Arts Club).',
        },
        {
          q: 'How much does Vision Club membership cost?',
          a: 'In-person membership costs $12,500 a year for new members, and the online plan costs $3,500 a year. Entry starts at $1M in annual revenue, subject to a reputation check.',
        },
        {
          q: 'Are there free business clubs in Dubai?',
          a: 'Yes. Terra Dubai is a free entrepreneurs’ club with regular meetups, and Startup Grind Dubai events are free or cost up to AED 100. Both are good ways to meet people before joining a paid club.',
        },
        {
          q: 'Do I have to pay a joining fee?',
          a: 'It depends on the club. International clubs and global organisations charge a one-off fee: AED 15,750 at The Arts Club, $3,500 at EO and $4,790 at YPO. Russian-speaking clubs usually charge only an annual fee.',
        },
        {
          q: 'Why do many clubs not publish their prices?',
          a: 'Private clubs select their members and share terms after an introduction, since the rate can depend on the membership format and the scale of the business. Capital Club and Atlanty Dubai work this way. Vision Club publishes its base prices: $12,500 a year in person and $3,500 online.',
        },
        {
          q: 'What currency are membership fees paid in?',
          a: 'International clubs usually quote prices in dirhams (AED), while Russian-speaking clubs and global organisations quote in US dollars. The dirham is pegged to the dollar at 1 USD = AED 3.6725.',
        },
      ],
    },
  ],
  relatedSlugs: ['business-clubs-in-dubai'],
};

export const REFERENCE_ARTICLES: Article[] = [comparisonRu, costRu, comparisonEn, costEn];
