import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, asset } from '@/lib/site';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import MainCTAModal from '@/components/MainCTAModal';
import LangSwitch from '@/components/LangSwitch';
import { ApplyButton } from '@/components/about/AboutClient';
import { alternatesFor, href, OG_LOCALE, SCHEMA_LANG, type Lang } from '@/lib/i18n';
import '@/components/clubhouse/clubhouse.css';

// Страница формата «Форум-группы»: /forum-gruppy/ (ru) и /en/forum-groups/ (en).
// Вёрстка и стили — как у «Клубного дома» (.hse, clubhouse.css), новых стилей нет.
// Факты — из методологии форум-групп клуба (волт: vision-club-bizmanager/fg-source), цифры формата разрешены Алексом 13.08.2026.

const HERO = '/assets/clubhouse/forum.webp';

const COPY = {
  ru: {
    title: 'Форум-группы Vision Club — закрытый совет равных в Дубае',
    description:
      'Форум-группа Vision Club: 8–10 предпринимателей раз в месяц на 4 часа делятся опытом под NDA. 18 групп, модератор, ретрит раз в год. Как устроено и как попасть.',
    ldName: 'Форум-группы Vision Club',
    apply: 'Оставить заявку',
    logoAria: 'Vision Club — на главную',
    home: 'Главная',
    crumb: 'Форум-группы',
    crumbsAria: 'Хлебные крошки',
    pill: 'Основной формат клуба',
    h1: ['Форум-группы', 'Vision Club'],
    heroAlt: 'Резиденты Vision Club на встрече в клубном доме',
    lead: 'Форум-группа Vision Club — постоянный круг из 8–10 предпринимателей, которые раз в месяц на 4 часа собираются в клубном доме и разбирают бизнес- и личные задачи через собственный опыт, без советов и оценок. Всё сказанное остаётся внутри: каждый участник подписывает NDA. Сейчас в клубе 18 таких групп.',
    heroCta: 'Хочу в форум-группу →',
    heroMore: 'Как это устроено',
    factsAria: 'Коротко',
    facts: [
      { b: '8–10 человек', s: 'постоянный состав' },
      { b: '4 часа в месяц', s: 'офлайн в клубном доме или онлайн' },
      { b: '18 групп', s: 'работают в клубе' },
      { b: 'NDA и ретрит', s: 'бессрочная тайна, выезд раз в год' },
    ],
    whatHead: ['Что такое', 'форум-группа'],
    whatSub:
      'Формату больше 50 лет. Его придумали в 1970-х в международном сообществе президентов компаний, первое название — «малый совет директоров». Через форум-группы в мире прошли больше 100 тысяч предпринимателей.',
    isTitle: 'Форум-группа — это',
    is: [
      'Персональный совет директоров для бизнес- и личных задач',
      'Равные по уровню предприниматели без конфликта интересов',
      'Один и тот же состав на годы: обычная жизнь группы — 7 лет',
      'Опыт, который человек прожил сам, а не мнение со стороны',
    ],
    notTitle: 'Это не',
    not: [
      'Совет экспертов и не наставничество',
      'Психологическая группа',
      'Мастермайнд на 3 месяца под одну цель',
      'Тусовка и нетворкинг ради контактов',
    ],
    whyHead: ['Почему это', 'основа клуба'],
    whySub: 'Спикеры дают знания, нетворкинг даёт контакты. Форум-группа закрывает то, что не закрывает ни один другой формат.',
    why: [
      {
        t: 'Место, где можно быть собой',
        p: 'Собственнику не с кем обсудить главное: команде мешает иерархия, семье — контекст, друзьям — масштаб. В группе сидят люди с той же длиной волны.',
      },
      {
        t: 'Вопросы бизнесовые, ответы личные',
        p: 'Задача про найм или партнёра почти всегда упирается в личное. Группа помогает увидеть это и принять решение спокойнее.',
      },
      {
        t: 'Опыт восьми равных',
        p: 'Вместо одного консультанта — восемь предпринимателей, которые уже проходили похожее и рассказывают, как это было у них.',
      },
      {
        t: 'Ради этого остаются в клубе',
        p: 'Есть резиденты, которые уже сходили на всех спикеров и продлевают членство ради своей форум-группы.',
      },
    ],
    rulesHead: ['Как устроена', 'встреча'],
    rulesSub: 'Встреча форум-группы длится 4 часа и идёт по одной структуре: апдейт каждого участника, затем глубокий разбор 2 запросов. Правила формата одинаковы во всём мире, модератор следит, чтобы их соблюдали.',
    rules: [
      {
        t: 'Опыт вместо советов',
        p: 'Никто не говорит «тебе надо». Говорят «в моём опыте было так» или «я бы на твоём месте». Совет можно дать не разобравшись, опыт — только прожитый.',
      },
      {
        t: 'Конфиденциальность 3Н',
        p: 'Никому, ничего, никогда. Каждый подписывает бессрочное NDA, запись на аудио и видео запрещена, обсуждать встречу нельзя даже с семьёй.',
      },
      {
        t: 'Апдейт и два запроса',
        p: 'Каждый оценивает от 1 до 10 бизнес, семью и личное и рассказывает, что радует и что тревожит. Потом группа глубоко разбирает два запроса: бизнесовый и личный, бизнес всегда первым.',
      },
      {
        t: 'Модератор, а не наставник',
        p: 'Модератор держит структуру и время, советов не даёт и равен участникам. У модераторов Vision есть обучение и регулярная супервизия.',
      },
      {
        t: 'Правило 5%',
        p: 'На встречу приносят то, с чем не пошли бы ни к близким, ни к друзьям. Встреча без телефонов, опоздание — не больше 15 минут.',
      },
      {
        t: 'Ретрит раз в год',
        p: 'Три дня на выезде с ретрит-мастером. В фокусе не запросы участников, а сама группа: так она обновляется и не копит невысказанное.',
      },
    ],
    stepsHead: ['Как попасть', 'в форум-группу'],
    stepsSub:
      'Форум-группы открыты только резидентам Vision Club. Путь в группу занимает 5 шагов: вступление в клуб, однодневный Forum Day, подбор состава за 1–3 месяца, первая встреча и дальше годы вместе.',
    links: [
      { label: 'Как вступить в Vision Club', href: '/blog/kak-vstupit-v-vision-club/' },
      { label: 'Клубный дом', href: '/klubnyi-dom/' },
      { label: 'О клубе в цифрах', href: '/o-klube/' },
    ],
    steps: [
      { b: 'Стать резидентом', s: 'Форум-группы доступны только участникам клуба.' },
      { b: 'Пройти Forum Day', s: 'Однодневный практикум в клубном доме: правила, ценности и живые разборы.' },
      { b: 'Подбор состава', s: 'Партнёров и конкурентов не сажают вместе, учитывают опыт и направления. Обычно 1–3 месяца.' },
      { b: 'Первая встреча', s: 'Группа знакомится, договаривается о своих правилах и графике.' },
      { b: 'Годы вместе', s: 'Встреча раз в месяц и ретрит раз в год.' },
    ],
    voicesHead: ['Что говорят', 'резиденты'],
    voicesSub: 'Участники 18 форум-групп Vision чаще всего говорят не о сделках, а о доверии и поддержке, которую трудно найти где-то ещё. Вот 4 отзыва из закрытых чатов групп.',
    voices: [
      'Из раза в раз я начинаю верить в то, что такие комьюнити могут существовать в реальности годами.',
      'После встречи все почувствовали такое облегчение и поддержку, которую ни один психолог не даст.',
      'Как же это бесценно — иметь такую поддержку сильных зрелых жизнелюбов.',
      'Каких-то личностных или бизнес-пересечений у меня нет, но встречи и общение всегда жду с большим нетерпением.',
    ],
    voicesNote: 'Отзывы участников форум-групп Vision, без имён — по правилам конфиденциальности.',
    faqHead: 'Частые вопросы',
    faqIntro: 'Если вопроса нет в списке, менеджер клуба ответит после заявки.',
    faq: [
      {
        q: 'Чем форум-группа отличается от мастермайнда?',
        a: 'Мастермайнд собирают на несколько месяцев под одну измеримую цель, и у него есть наставник. Форум-группа про долгие отношения: один состав живёт годами, наставника нет, модератор равен участникам, а вместо идей и советов — личный опыт.',
      },
      {
        q: 'Зачем форум-группа, если есть психолог?',
        a: 'Психолог работает один и за деньги, и у него может не быть опыта предпринимателя. В форум-группе восемь равных вам собственников, которые сами прошли похожие ситуации. Разбор всегда начинается с бизнес-запроса, поэтому встреча не превращается в терапию.',
      },
      {
        q: 'Можно ли участвовать онлайн?',
        a: 'Да. Часть групп встречается онлайн, а в офлайн-группе онлайн-участие решает сама группа. Камера обязательна. Ретрит раз в год всегда проходит очно.',
      },
      {
        q: 'Как подбирают состав группы?',
        a: 'Перед подбором резидент проходит Forum Day. Потом формируют состав: в одну группу не ставят партнёров и конкурентов, учитывают опыт, сферу и масштаб бизнеса. Обычно на это уходит от 1 до 3 месяцев.',
      },
      {
        q: 'Что если группа не подошла?',
        a: 'Доверие складывается месяцами, поэтому первые встречи редко бывают самыми глубокими. Если человек не подходит составу, менеджер форум-групп клуба помогает найти другую группу.',
      },
      {
        q: 'Что будет, если пропускать встречи?',
        a: 'Группа сама устанавливает свои правила. Общее для всех: два пропуска подряд без объяснения и неявка на третью встречу дают группе право исключить участника.',
      },
    ],
    readMore: 'Подробнее о формате — в статье',
    readMoreLink: 'Зачем бизнесу форум-группы',
    ctaTitle: 'Хотите в форум-группу?',
    ctaBody: 'Оставьте заявку — менеджер клуба расскажет об условиях резидентства и ближайшем Forum Day.',
    updated: 'Обновлено 1 декабря 2026',
    ctaBtn: 'Оставить заявку →',
  },
  en: {
    title: 'Vision Club Forum Groups — a private peer board in Dubai',
    description:
      'Vision Club forum groups: 8–10 entrepreneurs meet 4 hours a month to share experience under an NDA. 18 groups, a moderator, a yearly retreat. How to join.',
    ldName: 'Vision Club Forum Groups',
    apply: 'Apply',
    logoAria: 'Vision Club — home page',
    home: 'Home',
    crumb: 'Forum groups',
    crumbsAria: 'Breadcrumb',
    pill: 'The club’s core format',
    h1: ['Forum groups', 'at Vision Club'],
    heroAlt: 'Vision Club members at a session in the Clubhouse',
    lead: 'A Vision Club forum group is a standing circle of 8–10 entrepreneurs who meet for four hours once a month to work through business and personal challenges by sharing their own experience, with no advice and no judgement. Everything said stays in the room: every member signs an NDA. The club currently runs 18 groups.',
    heroCta: 'Join a forum group →',
    heroMore: 'How it works',
    factsAria: 'At a glance',
    facts: [
      { b: '8–10 people', s: 'the same members every time' },
      { b: '4 hours a month', s: 'at the Clubhouse or online' },
      { b: '18 groups', s: 'running in the club' },
      { b: 'NDA and retreat', s: 'lifelong confidentiality, one retreat a year' },
    ],
    whatHead: ['What is a', 'forum group'],
    whatSub:
      'The format is more than 50 years old. It was created in the 1970s inside an international network of company presidents, where it was first called a “small board of directors”. More than 100,000 entrepreneurs worldwide have been part of one.',
    isTitle: 'A forum group is',
    is: [
      'A personal board of directors for business and personal decisions',
      'Peers at a similar level, with no conflicts of interest',
      'The same members for years: a typical group lasts seven years',
      'Experience people have lived through, not opinions from the sidelines',
    ],
    notTitle: 'It is not',
    not: [
      'A panel of experts or mentoring',
      'A therapy group',
      'A three-month mastermind around a single goal',
      'A party or a networking event',
    ],
    whyHead: ['Why it sits at the', 'core of the club'],
    whySub: 'Speakers bring knowledge and networking brings contacts. A forum group gives what no other format can.',
    why: [
      {
        t: 'A place to be yourself',
        p: 'Owners rarely have anyone to talk to about what matters most: the team has hierarchy, family lacks context, friends work at a different scale. The group shares the same wavelength.',
      },
      {
        t: 'Business questions, personal answers',
        p: 'A question about hiring or a partner almost always touches something personal. The group helps you see it and decide with a clearer head.',
      },
      {
        t: 'The experience of eight peers',
        p: 'Instead of one consultant, eight entrepreneurs who have faced something similar share how it went for them.',
      },
      {
        t: 'Why members stay',
        p: 'Some members have heard every speaker and still renew their membership for the sake of their forum group.',
      },
    ],
    rulesHead: ['How a session', 'works'],
    rulesSub: 'A forum group session lasts 4 hours and follows the same structure every time: an update from each member, then an in-depth look at 2 requests. The rules are the same worldwide, and the moderator makes sure they are kept.',
    rules: [
      {
        t: 'Experience, not advice',
        p: 'Nobody says “you should”. People say “in my experience” or “if I were in your shoes”. Advice can be given without understanding; experience has to be lived.',
      },
      {
        t: 'Strict confidentiality',
        p: 'Nothing, to no one, ever. Every member signs a lifelong NDA, audio and video recording is banned, and sessions are not discussed even with family.',
      },
      {
        t: 'Update and two requests',
        p: 'Each member rates business, family and personal life from 1 to 10 and shares what is going well and what worries them. The group then explores two requests in depth, one business and one personal, business always first.',
      },
      {
        t: 'A moderator, not a mentor',
        p: 'The moderator keeps the structure and the time, gives no advice and is an equal in the room. Vision moderators are trained and have regular supervision.',
      },
      {
        t: 'The 5% rule',
        p: 'Members bring what they would not take to their partner or friends. No phones in the room, and no more than 15 minutes late.',
      },
      {
        t: 'An annual retreat',
        p: 'Three days away with a retreat facilitator. The focus is the group itself rather than individual requests, so it renews and does not let things go unsaid.',
      },
    ],
    stepsHead: ['How to join', 'a forum group'],
    stepsSub:
      'Forum groups are open to Vision Club members only. Getting into a group takes 5 steps: joining the club, a one-day Forum Day, group matching over 1–3 months, the first session, and then years together.',
    links: [
      { label: 'How to join Vision Club', href: '/en/blog/how-to-join-vision-club/' },
      { label: 'The Clubhouse', href: '/en/clubhouse/' },
      { label: 'The club in numbers', href: '/en/about/' },
    ],
    steps: [
      { b: 'Become a member', s: 'Forum groups are open to club members only.' },
      { b: 'Attend Forum Day', s: 'A one-day workshop at the Clubhouse: the rules, the values and live case work.' },
      { b: 'Group matching', s: 'Partners and competitors are never placed together; experience and industries are balanced. Usually 1–3 months.' },
      { b: 'First session', s: 'The group gets to know each other and agrees its own rules and schedule.' },
      { b: 'Years together', s: 'One session a month and one retreat a year.' },
    ],
    voicesHead: ['What members', 'say'],
    voicesSub: 'Members of Vision’s 18 forum groups talk less about deals and more about trust and support they find nowhere else. Here are 4 comments from the groups’ private chats.',
    voices: [
      'Time after time I come to believe that communities like this can really last for years.',
      'After the session everyone felt a relief and support that no therapist could give.',
      'It is priceless to have the support of such strong, mature, life-loving people.',
      'I have no personal or business overlap with the group, yet I always look forward to our sessions.',
    ],
    voicesNote: 'Feedback from Vision forum group members, shared without names in line with confidentiality rules.',
    faqHead: 'FAQ',
    faqIntro: 'If your question is not here, the club team will answer it once you apply.',
    faq: [
      {
        q: 'How is a forum group different from a mastermind?',
        a: 'A mastermind runs for a few months around one measurable goal and usually has a mentor. A forum group is about long-term relationships: the same members stay together for years, there is no mentor, the moderator is an equal, and people share lived experience rather than ideas and advice.',
      },
      {
        q: 'Why a forum group if I can see a therapist?',
        a: 'A therapist works alone, is paid, and may never have run a business. A forum group gives you eight business owners at your level who have been through similar situations. Every session starts with a business request, so it does not turn into therapy.',
      },
      {
        q: 'Can I take part online?',
        a: 'Yes. Some groups meet online, and in an in-person group the members decide whether to accept someone joining online. Cameras stay on. The annual retreat is always in person.',
      },
      {
        q: 'How are groups put together?',
        a: 'Before matching, a member attends Forum Day. The group is then formed so that partners and competitors are never together, with experience, industry and business size taken into account. It usually takes one to three months.',
      },
      {
        q: 'What if the group is not the right fit?',
        a: 'Trust takes months to build, so the first sessions are rarely the deepest. If someone does not fit a group, the club’s forum team helps find another one.',
      },
      {
        q: 'What happens if I miss sessions?',
        a: 'Each group sets its own rules. One applies to all: two missed sessions in a row without explanation and absence from the third give the group the right to remove a member.',
      },
    ],
    readMore: 'More about the format in our article',
    readMoreLink: 'Why business owners need a forum group',
    ctaTitle: 'Want to join a forum group?',
    ctaBody: 'Apply and a member of our team will explain how membership works and when the next Forum Day takes place.',
    updated: 'Updated 1 December 2026',
    ctaBtn: 'Apply for membership →',
  },
};

const UPDATED = '2026-12-01';

const ARTICLE = {
  ru: '/blog/zachem-biznesu-forum-gruppy/',
  en: '/en/blog/what-is-a-forum-group-for-business-owners/',
};

export function forumMetadata(lang: Lang): Metadata {
  const t = COPY[lang];
  const url = `${SITE.url}${href('forum', lang)}`;
  return {
    title: t.title,
    description: t.description,
    alternates: alternatesFor('forum', lang),
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      url,
      siteName: SITE.name,
      title: t.title,
      description: t.description,
      images: [{ url: HERO, width: 1300, height: 866, alt: t.heroAlt }],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description, images: [HERO] },
  };
}

const Check = ({ yes }: { yes: boolean }) => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={yes ? '#f2851b' : '#8f8b83'} strokeWidth="2">
    {yes ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
  </svg>
);

export default function ForumPage({ lang = 'ru' }: { lang?: Lang }) {
  const t = COPY[lang];
  const en = lang === 'en';
  const PAGE_URL = `${SITE.url}${href('forum', lang)}`;
  const homeUrl = en ? `${SITE.url}/en/` : SITE.url;

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: t.ldName,
    serviceType: en ? 'Peer forum group for business owners' : 'Форум-группа для предпринимателей',
    description: t.description,
    ...(en ? { inLanguage: SCHEMA_LANG.en } : {}),
    url: PAGE_URL,
    image: `${SITE.url}${HERO}`,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: { '@type': 'City', name: 'Dubai' },
    audience: { '@type': 'BusinessAudience', name: en ? 'Business owners and entrepreneurs' : 'Собственники бизнеса и предприниматели' },
  };
  const pageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: t.title,
    description: t.description,
    inLanguage: SCHEMA_LANG[lang],
    dateModified: UPDATED,
    about: { '@id': `${PAGE_URL}#service` },
    isPartOf: { '@id': `${SITE.url}/#website` },
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: homeUrl },
      { '@type': 'ListItem', position: 2, name: t.crumb, item: PAGE_URL },
    ],
  };

  return (
    <>
      <div className="hse">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

        <div className="glow glow--3" aria-hidden="true" />
        <div className="glow glow--4" aria-hidden="true" />
        <div className="glow glow--5" aria-hidden="true" />

        <header className="header">
          <div className="header__row">
            <Link className="header__logo" href={href('home', lang)} aria-label={t.logoAria}>
              <Image src={asset('/assets/logo-vision.png')} alt="Vision Club" width={110} height={24} priority style={{ height: 24, width: 'auto' }} />
            </Link>
            <LangSwitch lang={lang} page="forum" className="okl-lang" />
            <ApplyButton className="btn btn--primary btn--sm header__cta">{t.apply}</ApplyButton>
          </div>
        </header>

        <section className="house-hero">
          <div className="house-hero__halo" aria-hidden="true" />
          <Image
            className="house-hero__photo"
            src={asset(HERO)}
            alt={t.heroAlt}
            width={1300}
            height={866}
            priority
            sizes="(max-width: 640px) 100vw, 56vw"
            style={{ objectPosition: '68% 35%' }}
          />
          <div className="house-hero__fade-x" aria-hidden="true" />
          <div className="house-hero__fade-y" aria-hidden="true" />
          <div className="house-hero__content">
            <nav className="breadcrumbs" aria-label={t.crumbsAria}>
              <Link href={href('home', lang)}>{t.home}</Link> · {t.crumb}
            </nav>
            <span className="pill pill--glass">{t.pill}</span>
            <h1>
              {t.h1[0]}
              <br />
              <span className="accent">{t.h1[1]}</span>
            </h1>
            <p className="house-hero__lead">{t.lead}</p>
            <div className="hero__actions house-hero__actions">
              <ApplyButton className="btn btn--primary">{t.heroCta}</ApplyButton>
              <a className="btn btn--ghost" href="#how">
                {t.heroMore}
              </a>
            </div>
          </div>
        </section>

        <main className="container">
          <section className="facts-strip" aria-label={t.factsAria}>
            {t.facts.map((f, i) => (
              <div className={`fact${i === 3 ? ' fact--accent' : ''}`} key={f.b}>
                <span className="feature__num" aria-hidden="true" style={{ flex: '0 0 40px', width: 40, height: 40 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <b>{f.b}</b>
                  <span>{f.s}</span>
                </div>
              </div>
            ))}
          </section>

          <section className="section" id="what">
            <div className="section__head">
              <h2>
                {t.whatHead[0]}
                <br />
                <span className="accent">{t.whatHead[1]}</span>
              </h2>
              <p>{t.whatSub}</p>
            </div>
            <div className="grid-2">
              <div className="fit fit--yes">
                <div className="fit__title">{t.isTitle}</div>
                <ul>
                  {t.is.map((x) => (
                    <li key={x}>
                      <Check yes />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="fit fit--no">
                <div className="fit__title">{t.notTitle}</div>
                <ul>
                  {t.not.map((x) => (
                    <li key={x}>
                      <Check yes={false} />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="section" id="why">
            <div className="section__head">
              <h2>
                {t.whyHead[0]}
                <br />
                <span className="accent">{t.whyHead[1]}</span>
              </h2>
              <p>{t.whySub}</p>
            </div>
            <div className="grid-2 features">
              {t.why.map((w, i) => (
                <article className="feature" key={w.t}>
                  <span className="feature__num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="feature__body">
                    <h3>{w.t}</h3>
                    <p>{w.p}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="how">
            <div className="section__head">
              <h2>
                {t.rulesHead[0]}
                <br />
                <span className="accent">{t.rulesHead[1]}</span>
              </h2>
              <p>{t.rulesSub}</p>
            </div>
            <div className="grid-2">
              {t.rules.map((r, i) => (
                <article className={`inside-card${i === 1 ? ' inside-card--accent' : ''}`} key={r.t}>
                  <h3>{r.t}</h3>
                  <p>{r.p}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="join">
            <div className="section__head">
              <h2>
                {t.stepsHead[0]} <span className="accent">{t.stepsHead[1]}</span>
              </h2>
              <p>{t.stepsSub}</p>
            </div>
            <ol className="steps">
              {t.steps.map((s, i) => (
                <li className="step" key={s.b}>
                  <span className="step__num">{i + 1}</span>
                  <strong>{s.b}</strong>
                  <span>{s.s}</span>
                </li>
              ))}
            </ol>
            <p className="note">
              {t.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && ' · '}
                  <Link href={l.href}>{l.label}</Link>
                </span>
              ))}
            </p>
          </section>

          <section className="section" id="voices">
            <div className="section__head">
              <h2>
                {t.voicesHead[0]} <span className="accent">{t.voicesHead[1]}</span>
              </h2>
              <p>{t.voicesSub}</p>
            </div>
            <div className="grid-2">
              {t.voices.map((v) => (
                <figure className="inside-card" key={v} style={{ margin: 0 }}>
                  <blockquote style={{ margin: 0 }}>
                    <p style={{ color: 'var(--text-2)', fontSize: 17 }}>«{v}»</p>
                  </blockquote>
                </figure>
              ))}
            </div>
            <p className="note">
              {t.voicesNote} {t.updated}.
            </p>
          </section>

          <section className="section" id="faq">
            <div className="faq">
              <div className="faq__intro">
                <h2>{t.faqHead}</h2>
                <p className="muted">{t.faqIntro}</p>
                <p className="muted">
                  {t.readMore}: <Link href={ARTICLE[lang]}>{t.readMoreLink}</Link>
                </p>
              </div>
              <div className="faq__list">
                {t.faq.map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="cta" id="cta">
            <div className="cta__text">
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaBody}</p>
            </div>
            <div className="cta__actions">
              <ApplyButton className="btn btn--dark">{t.ctaBtn}</ApplyButton>
            </div>
          </section>
        </main>
      </div>
      <Footer lang={lang} page="forum" />
      <StickyCTA lang={lang} />
      <MainCTAModal lang={lang} />
    </>
  );
}
