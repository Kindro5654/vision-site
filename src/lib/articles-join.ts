import type { Article } from '@/lib/articles';

// «Как вступить в Vision Club» — справка для поиска и ИИ-ответов (аудит Q2 + второе мнение ChatGPT, 01.12.2026).
// Все факты — из паспорта клуба (src/lib/passport.ts), FAQ сайта и цен, подтверждённых Алексом 30.11.2026.
// Сроков этапов не указываем: клуб их не публикует. Гостевой месяц закрыт с конца августа 2026 — не обещаем.

const UPDATED = '2026-12-01';

// ================================================================
// RU
// ================================================================
const joinRu: Article = {
  slug: 'kak-vstupit-v-vision-club',
  pairSlug: 'how-to-join-vision-club',
  lang: 'ru',
  title: 'Как вступить в Vision Club: требования, этапы отбора и цена в 2026 году',
  seoTitle: 'Как вступить в бизнес-клуб Vision Club в Дубае',
  seoDescription:
    'Вступить в Vision Club может собственник бизнеса с оборотом от $1 млн в год. 6 этапов от заявки до первой встречи, репутационная проверка, цена $12 500 в год.',
  description:
    'Кто может вступить в Vision Club, как проходит отбор от заявки до первой встречи с резидентами, что проверяет клуб и сколько стоит членство: $12 500 в год офлайн и $3 500 онлайн.',
  category: 'Справочник',
  keywords: [
    'как вступить в бизнес клуб',
    'вступить в бизнес клуб Дубай',
    'как вступить в Vision Club',
    'Vision Club вступление',
    'требования к участникам бизнес-клуба',
    'клуб предпринимателей Дубай вступить',
    'закрытый бизнес-клуб Дубай',
  ],
  publishedAt: UPDATED,
  updatedAt: UPDATED,
  readingTime: '5 мин',
  cover: '/assets/clubhouse/overview.webp',
  coverAlt: 'Клубный дом Vision Club в Dubai Internet City',
  intro:
    'Вступить в Vision Club может собственник действующего бизнеса с годовым оборотом от $1 млн или топ-менеджер компании с оборотом от $50 млн. Путь от заявки до членства проходит в шесть этапов: заявка, разговор с менеджером, знакомство с клубом, репутационная проверка, решение и оплата, старт с бизнес-менеджером. Членство стоит $12 500 в год офлайн и $3 500 в год онлайн.',
  toc: [
    { id: 'who', label: 'Кто может вступить' },
    { id: 'steps', label: '6 этапов вступления' },
    { id: 'check', label: 'Что проверяет клуб' },
    { id: 'price', label: 'Сколько стоит членство' },
    { id: 'first-month', label: 'Что происходит после вступления' },
    { id: 'faq', label: 'Частые вопросы' },
  ],
  body: [
    { type: 'h2', id: 'who', text: 'Кто может вступить в Vision Club' },
    {
      type: 'p',
      text: 'В Vision Club вступают собственники действующего бизнеса с годовым оборотом от $1 млн и топ-менеджеры компаний с оборотом от $50 млн. Средний оборот бизнеса резидентов около $10 млн, в клубе 220+ предпринимателей из 70+ отраслей. Общение в клубе идёт на русском языке.',
    },
    {
      type: 'ul',
      items: [
        '**Оборот.** От $1 млн в год для собственника, от $50 млн в год у компании для топ-менеджера.',
        '**Действующий бизнес.** Есть команда и система, бизнес работает не только на собственнике.',
        '**Понятная ниша.** Вы можете коротко объяснить, чем занимается компания и с кем ищете знакомства.',
        '**Деловая репутация.** Её проверяют до вступления, об этом ниже.',
      ],
    },
    {
      type: 'callout',
      variant: 'muted',
      text: 'Для собственников бизнеса с оборотом от $50 млн внутри клуба есть отдельный закрытый круг X Club.',
    },

    { type: 'h2', id: 'steps', text: '6 этапов вступления в Vision Club' },
    {
      type: 'p',
      text: 'Вступление в Vision Club проходит в 6 этапов: заявка, разговор с менеджером, знакомство с клубом, репутационная проверка, решение и оплата, старт с бизнес-менеджером. Прийти в клуб до решения можно: кандидата приглашают на ближайшую встречу или онлайн-экскурсию по клубному дому.',
    },
    {
      type: 'ol',
      items: [
        '**Заявка.** Форма на сайте, Telegram или WhatsApp. Достаточно имени, контакта и пары слов о бизнесе.',
        '**Разговор с менеджером клуба.** Менеджер расскажет об условиях, спросит о вашем бизнесе и задачах и проверит, подходите ли вы по порогу входа.',
        '**Знакомство с клубом.** Приглашение на ближайшую встречу клуба или онлайн-экскурсию по клубному дому в Dubai Internet City. Можно поговорить с резидентами и понять, ваше ли это окружение.',
        '**Репутационная проверка.** Клуб проверяет деловую репутацию кандидата. Это обязательный этап для всех.',
        '**Решение и оплата.** После проверки клуб подтверждает членство, вы выбираете формат: офлайн или онлайн.',
        '**Старт.** Вас знакомят с командой клуба и персональным бизнес-менеджером, подключают к приложению и чатам, предлагают место в форум-группе.',
      ],
    },

    { type: 'h2', id: 'check', text: 'Что проверяет клуб и почему не всех принимают' },
    {
      type: 'p',
      text: 'Vision Club проверяет каждого кандидата до вступления: реальный ли у него бизнес с оборотом от $1 млн и какая у него деловая репутация. Отбор нужен, чтобы 220+ резидентов могли доверять друг другу и вести дела без долгой проверки. Клуб может отказать, если кандидат не проходит по порогу или репутации.',
    },
    {
      type: 'p',
      text: 'Для резидента это главная ценность закрытого клуба. В открытом сообществе состав случайный, а в клубе с отбором каждый новый знакомый уже прошёл ту же проверку, что и вы. Подробнее о том, как в клубе находят партнёров, — в статье [«Как резиденты Vision Club находят партнёров в Дубае»](/blog/kak-nayti-biznes-partnera-v-dubae/).',
    },

    { type: 'h2', id: 'price', text: 'Сколько стоит членство в Vision Club' },
    {
      type: 'p',
      text: 'Членство в Vision Club стоит $12 500 в год в офлайн-формате для новых резидентов и $3 500 в год в онлайн-формате. Отдельного вступительного взноса нет, цена указана за год членства. Что именно входит в онлайн-формат, менеджер рассказывает на первом разговоре.',
    },
    {
      type: 'table',
      headers: ['Формат', 'Цена в год', 'Для кого'],
      rows: [
        ['Офлайн', '$12 500', 'Живут или часто бывают в Дубае: клубный дом, 250+ встреч в год, форум-группы'],
        ['Онлайн', '$3 500', 'Бывают в Дубае редко и хотят быть в окружении клуба на расстоянии'],
      ],
    },
    {
      type: 'p',
      text: 'Как цены Vision соотносятся с другими клубами Дубая, разобрано в статье [«Сколько стоит членство в бизнес-клубе в Дубае»](/blog/skolko-stoit-biznes-klub-v-dubae/).',
    },

    { type: 'h2', id: 'first-month', text: 'Что происходит в первый месяц после вступления' },
    {
      type: 'p',
      text: 'Первый месяц в Vision Club строится вокруг ваших целей: на онбординг-встрече бизнес-менеджер записывает 3 цели на год и подбирает под них первые знакомства и мероприятия. За месяц новый резидент обычно знакомится с несколькими предпринимателями, приходит на первые встречи и получает предложение войти в одну из 18 форум-групп.',
    },
    {
      type: 'ul',
      items: [
        '**Онбординг-встреча** с бизнес-менеджером: цели, запросы, с кем нужны знакомства.',
        '**Первые знакомства** с резидентами под ваши задачи.',
        '**Мероприятия:** 250+ встреч в год в клубном доме и на выезде.',
        '**Форум-группа:** постоянная группа предпринимателей, которая встречается каждый месяц. Что это и зачем, — в статье [«Зачем бизнесу форум-группы»](/blog/zachem-biznesu-forum-gruppy/).',
        '**Альянс клубов:** доступ к 1 200+ резидентам партнёрских клубов в 10 странах.',
      ],
    },

    { type: 'h2', id: 'faq', text: 'Частые вопросы о вступлении' },
    {
      type: 'faq',
      items: [
        {
          q: 'Можно ли вступить в Vision Club без рекомендации?',
          a: 'Да. Можно оставить заявку на сайте, в Telegram или WhatsApp. Рекомендация резидента не обязательна, но каждый кандидат проходит разговор с менеджером и репутационную проверку.',
        },
        {
          q: 'Какой оборот нужен для вступления?',
          a: 'От $1 млн в год для собственника бизнеса. Топ-менеджеры вступают, если оборот их компании от $50 млн в год.',
        },
        {
          q: 'Можно ли прийти в клуб до вступления?',
          a: 'Да. После заявки и разговора с менеджером кандидата приглашают на ближайшую встречу клуба или онлайн-экскурсию по клубному дому.',
        },
        {
          q: 'Сколько стоит вступить в Vision Club?',
          a: 'Членство стоит $12 500 в год в офлайн-формате и $3 500 в год в онлайн-формате. Отдельного вступительного взноса нет.',
        },
        {
          q: 'Обязательно ли жить в Дубае?',
          a: 'Нет. Для тех, кто бывает в Дубае редко, есть онлайн-формат за $3 500 в год. Офлайн-формат удобнее тем, кто живёт в Дубае или приезжает часто.',
        },
        {
          q: 'На каком языке общаются в клубе?',
          a: 'Vision Club — русскоязычный клуб, встречи и общение проходят на русском. Резиденты Альянса клубов в других странах общаются на разных языках.',
        },
        {
          q: 'Vision Club связан с ночным клубом VISION?',
          a: 'Нет. Vision Club — бизнес-клуб для предпринимателей и топ-менеджеров. С ночным клубом VISION в отеле H Dubai он не связан.',
        },
      ],
    },
    {
      type: 'callout',
      variant: 'accent',
      text: 'Готовы обсудить вступление? [Оставьте заявку](/#apply) — менеджер клуба свяжется с вами, расскажет об условиях и пригласит познакомиться с клубом.',
    },
  ],
  relatedSlugs: ['skolko-stoit-biznes-klub-v-dubae', 'biznes-kluby-dubaya-kak-vybrat', 'zachem-biznesu-forum-gruppy'],
};

// ================================================================
// EN
// ================================================================
const joinEn: Article = {
  slug: 'how-to-join-vision-club',
  pairSlug: 'kak-vstupit-v-vision-club',
  lang: 'en',
  title: 'How to join Vision Club in Dubai: requirements, selection steps and cost in 2026',
  seoTitle: 'How to join Vision Club, a business club in Dubai',
  seoDescription:
    'Vision Club is open to business owners with $1M+ annual revenue. Six steps from application to your first introductions, a reputation check, $12,500 a year.',
  description:
    'Who can join Vision Club, how selection works from application to your first introductions, what the club checks and what membership costs: $12,500 a year in person and $3,500 a year online.',
  category: 'Guide',
  keywords: [
    'how to join a business club in Dubai',
    'join business club Dubai',
    'Vision Club membership',
    'how to join Vision Club',
    'business club membership requirements Dubai',
    'private business club Dubai for entrepreneurs',
  ],
  publishedAt: UPDATED,
  updatedAt: UPDATED,
  readingTime: '5 min',
  cover: '/assets/clubhouse/overview.webp',
  coverAlt: 'The Vision Club clubhouse in Dubai Internet City',
  intro:
    'Vision Club is open to owners of established businesses with annual revenue of $1M or more, and to senior executives of companies with revenue of $50M or more. Joining takes six steps: application, a call with the membership team, getting to know the club, a reputation check, approval and payment, and onboarding with a relationship manager. Membership costs $12,500 a year in person and $3,500 a year online.',
  toc: [
    { id: 'who', label: 'Who can join' },
    { id: 'steps', label: 'Six steps to membership' },
    { id: 'check', label: 'What the club checks' },
    { id: 'price', label: 'What membership costs' },
    { id: 'first-month', label: 'Your first month' },
    { id: 'faq', label: 'FAQ' },
  ],
  body: [
    { type: 'h2', id: 'who', text: 'Who can join Vision Club' },
    {
      type: 'p',
      text: 'Vision Club members are owners of established businesses with annual revenue of $1M or more, and senior executives of companies with revenue of $50M or more. The average member business turns over about $10M a year, and the club brings together 220+ entrepreneurs from 70+ industries. The club’s working language is Russian.',
    },
    {
      type: 'ul',
      items: [
        '**Revenue.** $1M a year or more for owners; $50M a year or more at the company level for senior executives.',
        '**An established business.** A team and working systems, not a business that depends on the owner alone.',
        '**A clear niche.** You can explain in a sentence what your company does and who you want to meet.',
        '**Business reputation.** It is checked before you join (see below).',
      ],
    },
    {
      type: 'callout',
      variant: 'muted',
      text: 'Owners of businesses with revenue of $50M or more can also join X Club, a separate private circle within Vision Club.',
    },

    { type: 'h2', id: 'steps', text: 'Six steps to joining Vision Club' },
    {
      type: 'p',
      text: 'Joining Vision Club takes 6 steps: application, a call with the membership team, getting to know the club, a reputation check, approval and payment, and onboarding with a relationship manager. You can see the club before you decide: candidates are invited to an upcoming event or a virtual tour of the clubhouse.',
    },
    {
      type: 'ol',
      items: [
        '**Apply.** Use the form on this website, Telegram or WhatsApp. Your name, contact details and a few words about your business are enough.',
        '**Call with the membership team.** A club manager explains the terms, asks about your business and goals, and checks that you meet the revenue threshold.',
        '**Get to know the club.** You are invited to an upcoming club event or a virtual tour of the clubhouse in Dubai Internet City, and can talk to members to see whether the club is right for you.',
        '**Reputation check.** The club checks every candidate’s business reputation. This step applies to everyone.',
        '**Approval and payment.** Once the check is complete, the club confirms your membership and you choose the in-person or online format.',
        '**Onboarding.** You meet the club team and your relationship manager, get access to the club app and chats, and are offered a place in a forum group.',
      ],
    },

    { type: 'h2', id: 'check', text: 'What the club checks and why not everyone is accepted' },
    {
      type: 'p',
      text: 'Vision Club checks every candidate before they join: whether they run a real business with revenue of $1M or more, and what their business reputation is. Selection lets 220+ members trust each other and do business without lengthy due diligence. The club may decline a candidate who does not meet the revenue threshold or the reputation check.',
    },
    {
      type: 'p',
      text: 'For members, this is the main value of a private club. In an open community anyone can join, while in a club with selection every new contact has passed the same check as you. To see how members find partners, read [How Vision Club members find business partners in Dubai](/en/blog/how-to-find-a-business-partner-in-dubai/).',
    },

    { type: 'h2', id: 'price', text: 'What Vision Club membership costs' },
    {
      type: 'p',
      text: 'Vision Club membership costs $12,500 a year for new members in the in-person format and $3,500 a year online. There is no separate joining fee: the price covers one year of membership. A club manager explains what the online format includes during your first call.',
    },
    {
      type: 'table',
      headers: ['Format', 'Price per year', 'Best for'],
      rows: [
        ['In person', '$12,500', 'Members who live in Dubai or visit often: clubhouse, 250+ events a year, forum groups'],
        ['Online', '$3,500', 'Members who rarely visit Dubai but want to stay connected to the club'],
      ],
    },
    {
      type: 'p',
      text: 'For how Vision’s pricing compares with other clubs in Dubai, see [Business club membership cost in Dubai](/en/blog/business-club-membership-cost-dubai/).',
    },

    { type: 'h2', id: 'first-month', text: 'What happens in your first month' },
    {
      type: 'p',
      text: 'Your first month at Vision Club is built around your goals: at the onboarding meeting your relationship manager records 3 goals for the year and plans your first introductions and events around them. In the first month a new member typically meets several entrepreneurs, attends their first events and is offered a place in one of 18 forum groups.',
    },
    {
      type: 'ul',
      items: [
        '**Onboarding meeting** with your relationship manager: goals, requests and the people you want to meet.',
        '**First introductions** to members who match your goals.',
        '**Events:** 250+ a year at the clubhouse and off-site.',
        '**Forum group:** a small, stable group of entrepreneurs that meets every month. Learn more in [What a forum group is for business owners](/en/blog/what-is-a-forum-group-for-business-owners/).',
        '**Alliance Clubs:** access to 1,200+ members of partner clubs in 10 countries.',
      ],
    },

    { type: 'h2', id: 'faq', text: 'Joining Vision Club: FAQ' },
    {
      type: 'faq',
      items: [
        {
          q: 'Can I join Vision Club without a referral?',
          a: 'Yes. You can apply on the website, in Telegram or on WhatsApp. A referral from a member is not required, but every candidate has a call with the membership team and passes a reputation check.',
        },
        {
          q: 'What revenue do I need to join?',
          a: '$1M a year or more for business owners. Senior executives can join if their company’s revenue is $50M a year or more.',
        },
        {
          q: 'Can I visit the club before joining?',
          a: 'Yes. After you apply and speak with a club manager, you are invited to an upcoming club event or a virtual tour of the clubhouse.',
        },
        {
          q: 'How much does it cost to join Vision Club?',
          a: 'Membership costs $12,500 a year in person and $3,500 a year online. There is no separate joining fee.',
        },
        {
          q: 'Do I need to live in Dubai?',
          a: 'No. The online format, at $3,500 a year, is designed for members who rarely visit Dubai. The in-person format suits those who live in Dubai or visit often.',
        },
        {
          q: 'What language is spoken at the club?',
          a: 'Vision Club is a Russian-speaking club, so events and conversations are in Russian. Members of partner clubs in the Alliance speak a range of languages.',
        },
        {
          q: 'Is Vision Club connected to the VISION nightclub?',
          a: 'No. Vision Club is a business club for entrepreneurs and senior executives. It has no connection to the VISION nightclub at H Hotel Dubai.',
        },
      ],
    },
    {
      type: 'callout',
      variant: 'accent',
      text: 'Ready to talk about membership? [Apply here](/en/#apply) and a club manager will contact you, explain the terms and invite you to get to know the club.',
    },
  ],
  relatedSlugs: ['business-club-membership-cost-dubai', 'business-clubs-in-dubai-how-to-choose', 'what-is-a-forum-group-for-business-owners'],
};

export const JOIN_ARTICLES: Article[] = [joinRu, joinEn];
