/* =====================================================================
   ВСЕ ТЕКСТЫ САЙТА — ЗДЕСЬ
   ---------------------------------------------------------------------
   Как править:
   • Каждый текст записан парой  { ru: "…", en: "…" }  — меняйте текст
     внутри кавычек, сами кавычки и запятые не трогайте.
   • Чтобы добавить картинку, положите файл в папку images/ и впишите
     путь в кавычки, например:  image: "images/naimikrut-cover.webp"
     Пустые кавычки ""  значит «картинки пока нет» — сайт покажет
     текстовую обложку или просто ничего не выведет.
   • У каждой обложки два файла: для RU и для EN (имя с -en на конце).
     Чтобы поменять английскую обложку, просто замените файл
     images/<кейс>-en.webp — в этом файле ничего править не нужно.
   • Порядок кейсов на сайте = порядок в списке cases.
   ===================================================================== */

window.SITE = {

  /* ---------- Шапка и контакты ---------- */
  name:  { ru: "Жанерке Закенова", en: "Zhanerke Zakenova" },
  hello: { ru: "Привет, я", en: "Hello, I’m" },
  shortName: { ru: "Жанерке", en: "Zhanerke" },
  role:  { ru: "Продуктовый дизайнер (UI/UX)", en: "Product Designer (UI/UX)" },
  nowLabel: { ru: "Сейчас в", en: "Now at" },
  nowCompany: "naimi.kz",
  nowWhat: { ru: "маркетплейс услуг", en: "services marketplace" },

  photo: "images/photo.jpg",   /* например "images/photo.jpg"; пусто — покажутся инициалы */
  initials: "ЖЗ",

  email: "zakenovazhanerke@gmail.com",
  telegram: "https://t.me/zhanerke_zz",
  linkedin: "https://www.linkedin.com/in/zhanerke-zakenova/",
  resume: { ru: "resume/Zakenova_Zhanerke_CV_RU.pdf", en: "resume/Zakenova_Zhanerke_CV_EN.pdf" },

  /* Статистика посещений: код сайта на goatcounter.com. Пусто — статистика выключена. */
  goatcounter: "zzhanerke",

  /* ---------- Подписи интерфейса ---------- */
  ui: {
    navHome:   { ru: "Главная", en: "Home" },
    navWork:   { ru: "Кейсы", en: "Work" },
    navAbout:  { ru: "Обо мне", en: "About me" },
    solved:    { ru: "Решённые задачи", en: "Solved" },
    more:      { ru: "Ещё проекты", en: "More projects" },
    back:      { ru: "Все кейсы", en: "All work" },
    toc:       { ru: "Содержание", en: "Contents" },
    overview:  { ru: "Обзор", en: "Overview" },
    problem:   { ru: "Проблема", en: "Problem" },
    check:     { ru: "Как проверить", en: "How to measure" },
    next:      { ru: "Следующий кейс", en: "Next case" },
    role:      { ru: "Роль", en: "Role" },
    company:   { ru: "Компания", en: "Company" },
    period:    { ru: "Период", en: "Period" },
    platform:  { ru: "Платформа", en: "Platform" },
    status:    { ru: "Статус", en: "Status" },
    resume:    { ru: "Резюме", en: "Resume" },
    openToWork: { ru: "Открыта к предложениям", en: "Open to opportunities" },
    writeMe:   { ru: "Связаться со мной в Telegram", en: "Contact me on Telegram" },
    writeMeShort: { ru: "Написать в Telegram", en: "Telegram" },
    copy:      { ru: "Скопировать", en: "Copy" },
    copied:    { ru: "Скопировано", en: "Copied" },
    contacts:  { ru: "Контакты", en: "Contacts" },
    footer:    { ru: "Открыта к работе в офисе и удалённо", en: "Open to on-site and remote roles" }
  },

  /* ---------- Кейсы ---------- */
  cases: [

    {
      id: "naimikrut",
      company: "naimi.kz",
      logo: { image: "images/logo-naimi.svg", text: "n", bg: "transparent", fg: "#ffffff" },
      role:     { ru: "UX/UI-дизайнер", en: "UX/UI Designer" },
      period:   { ru: "2025 – н. в.", en: "2025 – now" },
      platform: { ru: "iOS и Android", en: "iOS & Android" },
      status:   { ru: "Запущено", en: "Shipped" },
      tags:     { ru: ["Геймификация", "Вовлечённость", "Amplitude"], en: ["Gamification", "Engagement", "Amplitude"] },
      cover: {
        image: { ru: "images/naimikrut.webp", en: "images/naimikrut-en.webp" },
        bg: "#f3c54c", fg: "#1a1405",
        big:  { ru: "Крутим", en: "Spin it" },
        note: { ru: "геймификация naimi", en: "naimi gamification" }
      },
      title: {
        ru: "naimiКрут: игра, которая за 13 дней вовлекла 2,95 тыс. пользователей",
        en: "NaimiKrut: a game that engaged 2,950 users in 13 days"
      },
      lead: {
        ru: "Спроектировала розыгрыши с прокрутами и призами. 72,9% открывших экран сыграли, а доля специалистов, запросивших отзыв в первые сутки, выросла с 27,5% до 34,7%.",
        en: "I designed prize draws built on spins and rewards. 72.9% of users who opened the screen played, and the share of specialists requesting a review within 24 hours rose from 27.5% to 34.7%."
      },
      metrics: [
        { value: { ru: "2,95 тыс.", en: "2,950" }, label: { ru: "игроков за 13 дней", en: "players in 13 days" } },
        { value: { ru: "23 тыс.+", en: "23K+" }, label: { ru: "прокрутов", en: "spins" } },
        { value: { ru: "72,9%", en: "72.9%" }, label: { ru: "открывших экран сыграли", en: "of visitors played" } },
        { value: { ru: "+7,2 п. п.", en: "+7.2 pp" }, label: { ru: "специалистов просят отзыв в первые сутки", en: "specialists asking for a review within 24 h" } }
      ],
      sections: [
        {
          h: { ru: "Контекст", en: "Context" },
          p: {
            ru: "naimi.kz — маркетплейс услуг: клиенты создают заявки, специалисты откликаются и выполняют работу. Пользователи открывали приложение, только когда им была нужна услуга, а специалисты редко просили клиентов оставить отзыв.",
            en: "naimi.kz is a services marketplace: clients post requests, specialists respond and do the work. Users opened the app only when they needed a service, and specialists rarely asked clients for a review."
          },
          cards: [
            { h: { ru: "Цель", en: "Goal" }, p: { ru: "Чаще возвращать пользователей в приложение и подталкивать к полезным действиям, например к запросу отзыва.", en: "Bring users back more often and nudge them toward useful actions, such as asking for a review." } },
            { h: { ru: "Задача", en: "Task" }, p: { ru: "Спроектировать игру: задания, монеты, прокруты, призы и их получение.", en: "Design a game: tasks, coins, spins, prizes and prize redemption." } },
            { h: { ru: "Аудитория", en: "Audience" }, p: { ru: "Пользователи приложения naimi — клиенты и специалисты.", en: "naimi app users, both clients and specialists." } },
            { h: { ru: "Моя роль", en: "My role" }, p: { ru: "Механику придумывали вместе с PM, анимации выигрыша отрабатывала с разработчиками. Я отвечала за сценарии и дизайн всех экранов игры.", en: "I shaped the mechanics with the PM and worked out the win animations with developers. I owned the flows and design of every game screen." } }
          ]
        },
        {
          h: { ru: "Исследование", en: "Research" },
          p: {
            ru: "Посмотрела, как геймификацию делают маркетплейсы, в том числе Ozon. Интерес к механике проверили до разработки: баннером, пушем и промо-экраном. Прототип показывала коллегам и смотрела, понимают ли они правила с первого взгляда.",
            en: "I studied how marketplaces do gamification, including Ozon. We checked interest in the mechanic before development with a banner, a push and a promo screen. I showed the prototype to colleagues to see whether they understood the rules at a glance."
          },
          cards: [
            { h: { ru: "Призы видны сразу", en: "Prizes up front" }, p: { ru: "Если не видно, что можно выиграть, крутить незачем. Призы нужно показать на первом экране.", en: "If people can’t see what they can win, there’s no reason to spin. Prizes belong on the first screen." } },
            { h: { ru: "Повод вернуться завтра", en: "A reason to come back" }, p: { ru: "Награда за ежедневный вход, которая растёт с каждым днём подряд, даёт причину открывать приложение без заказа.", en: "A daily login reward that grows with every day in a row gives people a reason to open the app without an order." } },
            { h: { ru: "Игра связана с продуктом", en: "The game serves the product" }, p: { ru: "Монеты стоит давать за действия, которые нужны маркетплейсу, а не только за вход.", en: "Coins should reward actions the marketplace needs, not just logging in." } },
            { h: { ru: "Правила с первого взгляда", en: "Rules at a glance" }, p: { ru: "Цена прокрута и способ получить монеты должны читаться без подсказок. Это проверяла на коллегах.", en: "The spin price and how to earn coins must be clear without hints. I checked this with colleagues." } }
          ]
        },
        {
          h: { ru: "Варианты механики", en: "Mechanic options" },
          p: {
            ru: "Вместе с PM перебрали много идей: от мини-игр до изучения казахского или английского языка прямо в приложении. Мини-игры и языковые задания отложили: на их разработку ушло бы слишком много времени, а небольшой команде было важно запуститься быстро.",
            en: "Together with the PM we went through many ideas, from mini-games to learning Kazakh or English right in the app. We set mini-games and language tasks aside: they would have taken too long to build, and the small team needed to launch fast."
          },
          cards: [
            { h: { ru: "Мини-игры — отложили", en: "Mini-games — set aside" }, p: { ru: "Каждая игра — отдельная механика, графика и баланс наград. Слишком долго для первой версии.", en: "Each game is its own mechanic, graphics and reward balance. Too long for a first version." } },
            { h: { ru: "Изучение языков — отложили", en: "Language learning — set aside" }, p: { ru: "Нужны контент, уровни и проверка ответов. Это затянуло бы разработку.", en: "It needs content, levels and answer checking. That would have dragged out development." } },
            { h: { ru: "Розыгрыш с прокрутами — выбрали", en: "Spin-to-win draw — chosen" }, p: { ru: "Одна понятная механика, которую можно быстро запустить и связать с действиями в продукте через задания.", en: "One clear mechanic that can launch quickly and connect to product actions through tasks." } }
          ]
        },
        {
          h: { ru: "Гипотезы", en: "Hypotheses" },
          p: { ru: "Каждую гипотезу привязала к проблеме и метрике, по которой её можно проверить после релиза.", en: "Each hypothesis is tied to a problem and to a metric that can check it after release." },
          hyp: [
            { id: "H1", h: { ru: "Монеты за задания", en: "Coins for tasks" }, problem: { ru: "Специалисты редко запрашивают отзывы.", en: "Specialists rarely request reviews." }, check: { ru: "Доля специалистов, запросивших отзыв в первые сутки после встречи.", en: "Share of specialists requesting a review within 24 hours of a meeting." } },
            { id: "H2", h: { ru: "Призы на первом экране", en: "Prizes on the first screen" }, problem: { ru: "Непонятно, ради чего играть.", en: "It’s unclear why to play." }, check: { ru: "Доля открывших экран, которые сделали прокрут.", en: "Share of screen visitors who spin." } }
          ]
        },
        {
          h: { ru: "Решение", en: "Solution" },
          media: [
            { video: "media/naimikrut-demo.mp4", poster: "media/naimikrut-demo.webp", bg: "#f3c54b", fg: "#1a1405",
              caption: { ru: "Путь игрока: вход с главной, монеты за ежедневный вход, задания, прокрут и выигрыш.", en: "The player journey: entry from home, daily login coins, tasks, a spin and a win." } }
          ],
          items: [
            { tag: "H2", h: { ru: "Экран «Крути и выигрывай призы»", en: "“Spin and win prizes” screen" }, p: { ru: "Призы, цена прокрута и кнопка — на одном экране. Точки входа ведут сюда из ключевых разделов приложения.", en: "Prizes, spin price and the button on one screen. Entry points lead here from key app sections." } },
            { tag: "", h: { ru: "Монеты за ежедневный вход", en: "Daily login coins" }, p: { ru: "Неделя с растущей наградой: от 5 монет в первый день до 35 в седьмой.", en: "A week of growing rewards: from 5 coins on day one to 35 on day seven." } },
            { tag: "H1", h: { ru: "Список заданий", en: "Task list" }, p: { ru: "Задания приносят монеты: получить оценки 5.0, оплатить заказ через приложение, пройти верификацию. Чем ценнее действие для маркетплейса, тем больше монет — от 50 до 800. Прокрут стоит 5 монет.", en: "Tasks earn coins: get 5.0 ratings, pay for an order in the app, complete verification. The more valuable the action for the marketplace, the more coins, from 50 to 800. A spin costs 5 coins." } },
            { tag: "", h: { ru: "Выигрыш и его получение", en: "Winning and redeeming" }, p: { ru: "Экран выигрыша с промокодом, подтверждение получения приза, «Мои выигрыши» и розыгрыши месяца.", en: "A win screen with a promo code, prize confirmation, “My prizes” and monthly draws." } },
            { tag: "", h: { ru: "Анимация выигрыша", en: "Win animation" }, p: { ru: "Вместе с разработчиками отработала несколько вариантов анимации выигрыша приза.", en: "Together with developers I worked through several variations of the prize-win animation." } }
          ]
        },
        {
          h: { ru: "Итоги", en: "Results" },
          p: {
            ru: "За первые 13 дней в игру сыграли 2,95 тыс. человек и сделали больше 23 тыс. прокрутов. 39% активных пользователей версии с naimiКрут открыли игру, 72,9% из них сыграли (H2), в среднем 8 прокрутов на игрока. Доля специалистов, запросивших отзыв в первые сутки, выросла с 27,5% до 34,7% (H1). Рост посчитан по версиям приложения, а не в A/B-тесте, поэтому это сильный сигнал, но не доказанный эффект одной фичи: в релиз вошли и другие изменения.",
            en: "In the first 13 days 2,950 people played and made over 23,000 spins. 39% of active users on the NaimiKrut release opened the game, 72.9% of them played (H2), averaging 8 spins per player. The share of specialists requesting a review within 24 hours rose from 27.5% to 34.7% (H1). The lift was measured across app versions rather than in an A/B test, so it is a strong signal but not a proven effect of one feature: the release included other changes too."
          }
        }
      ],
      gallery: []   /* скриншоты: ["images/krut-1.webp", "images/krut-2.webp"] */
    },

    {
      id: "verification",
      company: "naimi.kz",
      logo: { image: "images/logo-naimi.svg", text: "n", bg: "transparent", fg: "#ffffff" },
      role:     { ru: "UX/UI-дизайнер", en: "UX/UI Designer" },
      period:   { ru: "2025 – н. в.", en: "2025 – now" },
      platform: { ru: "iOS и Android", en: "iOS & Android" },
      status:   { ru: "Запущено", en: "Shipped" },
      tags:     { ru: ["Финтех", "Доверие", "Сложная логика"], en: ["Fintech", "Trust", "Complex logic"] },
      cover: {
        image: { ru: "images/verification.webp", en: "images/verification-en.webp" },
        bg: "#1c3a6d", fg: "#e9efff",
        big:  { ru: "Это я", en: "It’s me" },
        note: { ru: "в 5 способах", en: "5 ways to verify" }
      },
      title: {
        ru: "Верификация, которую можно пройти удобным способом",
        en: "Identity verification people can complete their own way"
      },
      lead: {
        ru: "Перепроектировала проверку личности: пять способов на выбор, понятные ошибки и запасной путь, если способ не сработал. Запущено в продакшн.",
        en: "I redesigned identity verification: five methods to choose from, clear errors and a fallback when a method fails. Shipped to production."
      },
      metrics: [],
      sections: [
        {
          h: { ru: "Контекст", en: "Context" },
          p: {
            ru: "На маркетплейсе услуг клиент часто пускает специалиста к себе домой, поэтому подтверждённая личность — основа доверия. При этом у пользователей разные банки, а у нерезидентов может не быть счёта в казахстанском банке, поэтому проверка должна работать для всех.",
            en: "On a services marketplace a client often lets a specialist into their home, so a verified identity is the basis of trust. Users bank with different banks, and non-residents may have no Kazakh bank account, so verification has to work for everyone."
          },
          cards: [
            { h: { ru: "Цель", en: "Goal" }, p: { ru: "Больше пользователей проходят верификацию и не застревают на ошибках.", en: "More users complete verification and don’t get stuck on errors." } },
            { h: { ru: "Задача", en: "Task" }, p: { ru: "Пересобрать верификацию вокруг нескольких способов, понятных ошибок и запасных путей.", en: "Rebuild verification around several methods, clear errors and fallbacks." } },
            { h: { ru: "Ограничения", en: "Constraints" }, p: { ru: "Интеграции с банками и eGov, нерезиденты без счёта в казахстанском банке, iOS и Android.", en: "Bank and eGov integrations, non-residents without a Kazakh bank account, iOS and Android." } },
            { h: { ru: "Аудитория", en: "Audience" }, p: { ru: "Пользователи naimi, включая нерезидентов РК.", en: "naimi users, including non-residents of Kazakhstan." } },
            { h: { ru: "Моя роль", en: "My role" }, p: { ru: "Работала в паре с тимлидом: вместе проектировали сценарии, способы проверки и экраны ошибок.", en: "I worked in tandem with the team lead: together we designed the flows, verification methods and error screens." } }
          ]
        },
        {
          h: { ru: "Исследование", en: "Research" },
          p: {
            ru: "Разобрала обращения в поддержку про верификацию, посмотрела воронку в Amplitude по шагам и сравнила, как проверяют личность другие сервисы. Решения показывала коллегам на прототипе.",
            en: "I went through support tickets about verification, looked at the step-by-step funnel in Amplitude and compared how other services verify identity. I tested solutions on a prototype with colleagues."
          },
          cards: [
            { h: { ru: "Поддержка", en: "Support tickets" }, p: { ru: "Чаще всего писали, что не проходит фото документа, нет подходящего банка или ИИН и что закончились попытки.", en: "The most common issues: the document photo fails, no suitable bank or IIN, and running out of attempts." } },
            { h: { ru: "Воронка", en: "Funnel" }, p: { ru: "Разобрала воронку верификации в Amplitude по шагам, чтобы понять, где пользователи останавливаются.", en: "I broke down the verification funnel in Amplitude step by step to see where users stop." } },
            { h: { ru: "Другие сервисы", en: "Other services" }, p: { ru: "Посмотрела банковские приложения, сервисы такси и доставки и маркетплейсы. У одних взяла выбор способа проверки, у других — подсказки к фото и понятные тексты ошибок.", en: "I looked at banking apps, ride-hailing and delivery services and marketplaces. From some I took the choice of verification method, from others the photo tips and clear error messages." } },
            { h: { ru: "Тест на коллегах", en: "Hallway test" }, p: { ru: "Проверяла, понятно ли, какой способ выбрать и что делать после ошибки.", en: "I checked whether it was clear which method to pick and what to do after an error." } }
          ]
        },
        {
          h: { ru: "Гипотезы", en: "Hypotheses" },
          hyp: [
            { id: "H1", h: { ru: "Выбор из пяти способов", en: "A choice of five methods" }, problem: { ru: "У части пользователей нет счёта в нужном банке.", en: "Some users don’t bank with the required bank." } },
            { id: "H2", h: { ru: "Понятная причина ошибки", en: "Clear error reasons" }, problem: { ru: "Пользователь не понимает, почему проверка не прошла.", en: "Users don’t understand why verification failed." } },
            { id: "H3", h: { ru: "Запасной путь после лимита", en: "A fallback after the limit" }, problem: { ru: "После нескольких неудач пользователь упирается в тупик.", en: "After a few failures users hit a dead end." } },
            { id: "H4", h: { ru: "Нерезиденты сразу на фото", en: "Non-residents go straight to photo" }, problem: { ru: "Способы через банки им не подходят.", en: "Bank methods don’t work for them." } }
          ]
        },
        {
          h: { ru: "Решение", en: "Solution" },
          items: [
            { tag: "H1", h: { ru: "Пять способов на выбор", en: "Five methods to choose from" }, p: { ru: "Kaspi, Halyk, Freedom, SMS через eGov и фото документа во вкладках на одном экране.", en: "Kaspi, Halyk, Freedom, eGov SMS and a document photo as tabs on one screen." } },
            { tag: "H4", h: { ru: "Отдельный путь для нерезидентов", en: "A separate path for non-residents" }, p: { ru: "На первом экране выбор «для резидентов» и «для нерезидентов РК»; нерезиденты сразу попадают на фото документа.", en: "The first screen splits residents and non-residents; non-residents go straight to the document photo." } },
            { tag: "", h: { ru: "Фото документа с проверкой лица", en: "Document photo with a face check" }, p: { ru: "Подсказки к селфи, проверка Liveness и сверка лица с документом.", en: "Selfie tips, a liveness check and face matching against the document." } },
            { tag: "H2", h: { ru: "Ошибки с причиной", en: "Errors with a reason" }, p: { ru: "Экраны «Документ не распознан» и «Не смогли подтвердить личность» называют причину и предлагают следующий шаг.", en: "The “Document not recognized” and “Couldn’t confirm your identity” screens name the reason and offer a next step." } },
            { tag: "H3", h: { ru: "Лимит попыток без тупика", en: "An attempt limit without a dead end" }, p: { ru: "Когда попытки загрузить документ закончились, экран предлагает пройти проверку через SMS или другим способом.", en: "When document upload attempts run out, the screen offers to verify by SMS or another method." } },
            { tag: "", h: { ru: "Ручная проверка", en: "Manual review" }, p: { ru: "Если автоматическая проверка не дала ответа, заявка уходит сотруднику, а верификация завершается после его решения.", en: "If the automatic check gives no answer, the request goes to a staff member and verification completes after their decision." } }
          ]
        },
        {
          h: { ru: "Итоги", en: "Results" },
          p: {
            ru: "Новая верификация запущена в продакшн. Пользователь выбирает тот способ, который у него есть, а при ошибке видит причину и следующий шаг вместо тупика.",
            en: "The new verification shipped to production. Users pick a method they actually have, and when something fails they see the reason and a next step instead of a dead end."
          }
        }
      ],
      gallery: []
    },

    {
      id: "miniapp",
      company: "naimi × Freedom SuperApp",
      logo: { image: "images/logo-naimi.svg", text: "n", bg: "transparent", fg: "#ffffff" },
      role:     { ru: "UX/UI-дизайнер", en: "UX/UI Designer" },
      period:   { ru: "2025 – н. в.", en: "2025 – now" },
      platform: { ru: "Мини-приложение в Freedom SuperApp", en: "Mini app in Freedom SuperApp" },
      status:   { ru: "Готово к разработке", en: "Ready for development" },
      tags:     { ru: ["Мини-приложение", "Суперапп", "Маркетплейс"], en: ["Mini app", "Super app", "Marketplace"] },
      cover: {
        image: { ru: "images/miniapp.webp", en: "images/miniapp-en.webp" },
        bg: "#1c1c1c", fg: "#e7f8ee",
        big:  { ru: "Внутри", en: "Inside" },
        note: { ru: "naimi в Freedom SuperApp", en: "naimi in Freedom SuperApp" }
      },
      title: {
        ru: "Маркетплейс услуг внутри суперприложения",
        en: "A services marketplace inside a super app"
      },
      lead: {
        ru: "Перенесла путь клиента naimi от поиска услуги до оплаты и оценки в мини-приложение Freedom SuperApp. 10 разделов готовы к разработке.",
        en: "I brought the naimi client journey, from finding a service to payment and rating, into a mini app in Freedom SuperApp. 10 sections are ready for development."
      },
      metrics: [],
      sections: [
        {
          h: { ru: "Контекст", en: "Context" },
          p: {
            ru: "Мини-приложение открывает naimi аудитории Freedom SuperApp: пользователю не нужно ставить отдельное приложение. Ключевые сценарии маркетплейса нужно было уместить в формат мини-аппа и не потерять в понятности.",
            en: "The mini app opens naimi to the Freedom SuperApp audience: users don’t need to install a separate app. The marketplace’s key flows had to fit the mini app format without losing clarity."
          },
          cards: [
            { h: { ru: "Цель", en: "Goal" }, p: { ru: "Привести в naimi пользователей Freedom SuperApp без установки отдельного приложения.", en: "Bring Freedom SuperApp users to naimi without a separate install." } },
            { h: { ru: "Задача", en: "Task" }, p: { ru: "Перенести путь клиента от поиска услуги до оплаты и оценки в мини-приложение.", en: "Move the client journey from finding a service to payment and rating into the mini app." } },
            { h: { ru: "Ограничения", en: "Constraints" }, p: { ru: "Рамки и паттерны Freedom SuperApp, меньше функций, чем в основном приложении naimi.", en: "Freedom SuperApp patterns and limits, fewer features than the main naimi app." } },
            { h: { ru: "Аудитория", en: "Audience" }, p: { ru: "Пользователи Freedom SuperApp, которым нужна услуга.", en: "Freedom SuperApp users who need a service." } },
            { h: { ru: "Моя роль", en: "My role" }, p: { ru: "Вела мини-приложение полностью сама: от разбора сценариев основного приложения до макетов всех разделов и новых UI-виджетов.", en: "I owned the mini app end to end, from reviewing the main app’s flows to the designs of every section and the new UI widgets." } }
          ]
        },
        {
          h: { ru: "Исследование", en: "Research" },
          p: {
            ru: "Изучила ограничения и гайдлайны Freedom SuperApp и собрала референсы из самого супераппа. Посмотрела, как устроены мини-приложения в других супераппах. Затем разобрала сценарии основного приложения naimi и решила, какие перенести, а какие убрать.",
            en: "I studied Freedom SuperApp’s limits and guidelines and collected references from the super app itself. I looked at how mini apps work in other super apps. Then I went through the main naimi app’s flows and decided which to bring over and which to drop."
          },
          cards: [
            { h: { ru: "Как часть супераппа", en: "Feels native" }, p: { ru: "Интерфейс опирается на паттерны Freedom SuperApp, чтобы не ощущаться отдельным приложением.", en: "The UI follows Freedom SuperApp patterns so it doesn’t feel like a separate app." } },
            { h: { ru: "Только главный путь", en: "Only the core journey" }, p: { ru: "Поиск услуги, заявка, отклики, оплата и оценка. Остальное из основного приложения — во второй очереди.", en: "Find a service, post a request, review responses, pay and rate. Everything else from the main app comes later." } },
            { h: { ru: "Кешбэк как повод", en: "Cashback as a hook" }, p: { ru: "Для аудитории банка понятный аргумент — кешбэк на услуги, поэтому он вынесен на главную.", en: "For a bank audience cashback on services is a clear reason to try, so it sits on the home screen." } }
          ]
        },
        {
          h: { ru: "Решение", en: "Solution" },
          items: [
            { tag: "", h: { ru: "Главная", en: "Home" }, p: { ru: "Мои заявки, оплата счёта, поиск специалиста и баннер кешбэка до 19%.", en: "My requests, bill payment, specialist search and a cashback banner of up to 19%." } },
            { tag: "", h: { ru: "Каталог и поиск", en: "Catalog and search" }, p: { ru: "Категории услуг и поиск по ним.", en: "Service categories and search." } },
            { tag: "", h: { ru: "Заявка и отклики", en: "Requests and responses" }, p: { ru: "Создание и управление заявкой, отклики и анкеты специалистов с рейтингом и ценой.", en: "Creating and managing requests, specialist responses and profiles with rating and price." } },
            { tag: "", h: { ru: "Оплата и оценка", en: "Payment and rating" }, p: { ru: "Оплата внутри супераппа и оценка исполнителя.", en: "Paying inside the super app and rating the specialist." } },
            { tag: "", h: { ru: "Калькулятор, сторис, лояльность", en: "Calculator, stories, loyalty" }, p: { ru: "Расчёт стоимости услуги, сторис и программа лояльности.", en: "A service cost calculator, stories and a loyalty program." } },
            { tag: "", h: { ru: "Новые UI-виджеты", en: "New UI widgets" }, p: { ru: "Карточки заявок со статусами, блок гарантий, выбор тарифа уборки, карточки специалистов с бейджами «ТОП», «Кешбэк до 19%» и «Верифицированный», профиль специалиста и новичка, оценка в шторке, статусы заказа и отзывы с фото.", en: "Request cards with statuses, a guarantees block, cleaning plan selection, specialist cards with “Top”, “Up to 19% cashback” and “Verified” badges, specialist and newcomer profiles, rating in a bottom sheet, order statuses and reviews with photos." },
              media: [ { image: "media/miniapp-widgets.webp", wide: true, plain: true, caption: { ru: "Новые виджеты мини-приложения", en: "New mini app widgets" } } ] }
          ]
        },
        {
          h: { ru: "Статус", en: "Status" },
          p: {
            ru: "Все 10 разделов доведены до готовности к разработке, мини-приложение готовится к запуску.",
            en: "All 10 sections are ready for development, and the mini app is being prepared for launch."
          }
        },
        {
          h: { ru: "Что проверю после запуска", en: "What I’ll measure after launch" },
          items: [
            { tag: "", h: { ru: "Конверсия в заявку", en: "Request conversion" }, p: { ru: "Сравнить переход от открытия до заявки с основным приложением.", en: "Compare open-to-request conversion with the main app." } },
            { tag: "", h: { ru: "Какие разделы нужны", en: "Which sections matter" }, p: { ru: "Посмотреть, какими разделами пользуются, и решить, что добавить из основного приложения.", en: "See which sections people use and decide what to bring over from the main app." } }
          ]
        }
      ],
      gallery: []
    },

    {
      id: "idoctor",
      company: "Freedom Holding · IDoctor",
      logo: { image: "images/logo-freedom.svg", text: "F", bg: "#ffffff", fg: "#055532" },
      role:     { ru: "Продуктовый дизайнер", en: "Product Designer" },
      period:   { ru: "2023–2025", en: "2023–2025" },
      platform: { ru: "Мобильное приложение и веб", en: "Mobile & web" },
      status:   { ru: "Частично запущено", en: "Partly shipped" },
      tags:     { ru: ["Healthtech", "Суперапп", "Редизайн"], en: ["Healthtech", "Super app", "Redesign"] },
      cover: {
        image: { ru: "images/idoctor.webp", en: "images/idoctor-en.webp" },
        bg: "#cee2f5", fg: "#e6fbf7",
        big:  { ru: "К врачу", en: "See a doctor" },
        note: { ru: "IDoctor в Freedom SuperApp", en: "IDoctor in Freedom SuperApp" }
      },
      title: {
        ru: "Запись к врачу: от поиска до оплаты с кешбэком",
        en: "Booking a doctor: from search to payment with cashback"
      },
      lead: {
        ru: "Спроектировала сервис записи к врачам и в медцентры внутри Freedom SuperApp — мобильная версия и веб. Часть сценариев запущена.",
        en: "I designed a service for booking doctors and clinics inside Freedom SuperApp, on mobile and web. Part of the flows shipped."
      },
      metrics: [],
      sections: [
        {
          h: { ru: "Контекст", en: "Context" },
          p: {
            ru: "IDoctor — сервис записи к врачам внутри суперприложения Freedom. Пользователю нужно быстро найти подходящего врача, записаться на удобное время и оплатить приём, не выходя из приложения банка.",
            en: "IDoctor is a doctor booking service inside the Freedom super app. Users need to find the right doctor quickly, book a convenient time and pay without leaving the banking app."
          },
          cards: [
            { h: { ru: "Цель", en: "Goal" }, p: { ru: "Пользователь находит врача и записывается, не выходя из супераппа.", en: "Users find a doctor and book without leaving the super app." } },
            { h: { ru: "Задача", en: "Task" }, p: { ru: "Спроектировать поиск и запись и переделать неудобные старые экраны.", en: "Design search and booking and rework the awkward old screens." } },
            { h: { ru: "Аудитория", en: "Audience" }, p: { ru: "Пользователи Freedom SuperApp, в том числе те, кто записывает родственников.", en: "Freedom SuperApp users, including people booking for relatives." } },
            { h: { ru: "Моя роль", en: "My role" }, p: { ru: "Продуктовый дизайнер на фрилансе: поиск, запись и редизайн старых экранов.", en: "Freelance product designer: search, booking and a redesign of the old screens." } }
          ]
        },
        {
          h: { ru: "Исследование", en: "Research" },
          p: {
            ru: "Начала с разбора старых экранов: выписала, где запись была неудобной. Основным референсом стал СберЗдоровье — посмотрела, как там устроены поиск, карточка врача и выбор времени. Каждое решение проходило ревью с тимлидом.",
            en: "I started by auditing the old screens and noting where booking was awkward. SberZdorovye was the main reference: I studied its search, doctor profile and time picker. Every decision went through review with the team lead."
          },
          cards: [
            { h: { ru: "Что переделать", en: "What to rework" }, p: { ru: "Разбор показал, что сильнее всего нужно переделать запись в медцентр, карту клиник и карточку врача.", en: "The audit showed that clinic booking, the clinic map and the doctor profile needed the most work." } },
            { h: { ru: "Референс: СберЗдоровье", en: "Reference: SberZdorovye" }, p: { ru: "Расписание и выбор времени прямо в карточке врача, без лишних переходов.", en: "Schedule and time picking right in the doctor card, without extra steps." } },
            { h: { ru: "Пограничные случаи заранее", en: "Edge cases up front" }, p: { ru: "Нет геопозиции, нет свободных слотов на ближайшие дни, клиника отменила приём — эти сценарии продумали до разработки.", en: "No location access, no free slots soon, a clinic cancelling — these cases were worked out before development." } }
          ]
        },
        {
          h: { ru: "Решение", en: "Solution" },
          items: [
            { tag: "", h: { ru: "Поиск врачей и клиник", en: "Doctor and clinic search" }, p: { ru: "Специализации, фильтры, списки и карта медцентров.", en: "Specialties, filters, lists and a clinic map." } },
            { tag: "", h: { ru: "Карточка врача со временем приёма", en: "Doctor card with booking times" }, p: { ru: "Стаж, цены, рейтинг, медцентры и свободные слоты на ближайшие дни.", en: "Experience, prices, rating, clinics and free slots for the coming days." } },
            { tag: "", h: { ru: "Запись и оплата", en: "Booking and payment" }, p: { ru: "Выбор медцентра, даты и времени, оплата сразу или позже с кешбэком по Freedom Card.", en: "Choosing a clinic, date and time, paying now or later with Freedom Card cashback." } },
            { tag: "", h: { ru: "Управление записью", en: "Managing a booking" }, p: { ru: "Статусы, перенос и отмена, в том числе со стороны клиники.", en: "Statuses, rescheduling and cancellation, including by the clinic." } },
            { tag: "", h: { ru: "Отзывы, избранное, семья", en: "Reviews, favorites, family" }, p: { ru: "Отзывы и рейтинги, избранные врачи и семейный профиль.", en: "Reviews and ratings, favorite doctors and a family profile." } },
            { tag: "", h: { ru: "Пограничные случаи", en: "Edge cases" }, p: { ru: "Нет доступа к геопозиции, маршрут до клиники, запись дальше чем на 2 недели, поддержка.", en: "No location access, directions to the clinic, booking more than 2 weeks ahead, support." } },
            { tag: "", h: { ru: "Новые UI-виджеты", en: "New UI widgets" }, p: { ru: "Выбор врача в карусели, отзывы, карточка медцентра с маршрутом и звонком, метки клиник на карте, карточка врача с ценой, кешбэком и слотами, статусы записи — от «Ожидает подтверждения» до «Приём завершён».", en: "Doctor picker carousel, reviews, a clinic card with directions and call buttons, clinic pins on the map, a doctor card with price, cashback and slots, and booking statuses from “Awaiting confirmation” to “Visit completed”." },
              media: [ { image: "media/idoctor-widgets.webp", wide: true, plain: true, caption: { ru: "Новые виджеты IDoctor", en: "New IDoctor widgets" } } ] }
          ]
        },
        {
          h: { ru: "Итоги", en: "Results" },
          p: {
            ru: "Часть спроектированных сценариев запущена в продакшн внутри Freedom SuperApp.",
            en: "Part of the designed flows shipped to production inside Freedom SuperApp."
          }
        }
      ],
      gallery: []
    },

    {
      id: "spaces",
      company: "MNU · Spaces",
      logo: { image: "images/logo-mnu.svg", text: "M", bg: "#1f1f22", fg: "#ffffff" },
      role:     { ru: "Продуктовый дизайнер", en: "Product Designer" },
      period:   { ru: "2024", en: "2024" },
      platform: { ru: "Мобильное приложение и десктоп", en: "Mobile & desktop" },
      status:   { ru: "Дизайн с нуля", en: "Designed from scratch" },
      tags:     { ru: ["EdTech", "Роли и согласование", "Бронирование"], en: ["EdTech", "Roles & approvals", "Booking"] },
      cover: {
        image: { ru: "images/spaces.webp", en: "images/spaces-en.webp" },
        bg: "#1c1c1c", fg: "#2a0e05",
        big:  { ru: "Бронь", en: "Booked" },
        note: { ru: "аудитории и техника MNU", en: "rooms & gear at MNU" }
      },
      title: {
        ru: "Spaces: бронирование аудиторий и техники в университете",
        en: "Spaces: booking rooms and equipment at a university"
      },
      lead: {
        ru: "Сервис, в котором сотрудники и студенты MNU бронируют помещения, технику и места на мероприятия, а ответственные подтверждают заявки.",
        en: "A service where MNU staff and students book rooms, equipment and event seats, and the people in charge approve requests."
      },
      metrics: [],
      sections: [
        {
          h: { ru: "Контекст", en: "Context" },
          p: {
            ru: "В Maqsut Narikbayev University аудитории, переговорные и техника нужны многим сразу. Spaces собирает бронирование в одном месте и даёт ответственным понятную очередь заявок.",
            en: "At Maqsut Narikbayev University many people need the same rooms and equipment. Spaces puts booking in one place and gives the people in charge a clear request queue."
          },
          cards: [
            { h: { ru: "Цель", en: "Goal" }, p: { ru: "Собрать бронирование помещений, техники и мест на мероприятия в одном сервисе.", en: "Bring booking of rooms, equipment and event seats into one service." } },
            { h: { ru: "Задача", en: "Task" }, p: { ru: "Спроектировать сервис для двух ролей — бронирующего и ответственного — на телефоне и десктопе.", en: "Design a service for two roles, requester and approver, on mobile and desktop." } },
            { h: { ru: "Аудитория", en: "Audience" }, p: { ru: "Сотрудники и студенты MNU, ответственные за помещения и технику, администраторы.", en: "MNU staff and students, people in charge of rooms and equipment, admins." } },
            { h: { ru: "Моя роль", en: "My role" }, p: { ru: "Продуктовый дизайнер на фрилансе, дизайн с нуля.", en: "Freelance product designer, designed from scratch." } }
          ]
        },
        {
          h: { ru: "Исследование", en: "Research" },
          p: {
            ru: "Узнала, как в университете бронировали раньше, и поговорила с сотрудниками и ответственными за аудитории. Посмотрела, как устроены сервисы бронирования переговорок.",
            en: "I found out how booking worked at the university before and talked to staff and the people in charge of rooms. I looked at meeting room booking tools."
          },
          cards: [
            { h: { ru: "Две роли — две задачи", en: "Two roles, two jobs" }, p: { ru: "Бронирующему важно быстро найти свободный слот, ответственному — разобрать очередь заявок.", en: "Requesters need a free slot fast; approvers need to work through a request queue." } },
            { h: { ru: "Отказ с объяснением", en: "Declines with a reason" }, p: { ru: "Если заявку отклонили, человеку нужно понять почему и что делать дальше.", en: "When a request is declined, people need to know why and what to do next." } },
            { h: { ru: "Правила у ресурса", en: "Rules live on the resource" }, p: { ru: "Доступное время, длительность слота и дни-исключения задаёт администратор, а не каждый бронирующий.", en: "Available hours, slot length and exception days are set by the admin, not by each requester." } }
          ]
        },
        {
          h: { ru: "Решение", en: "Solution" },
          items: [
            { tag: "", h: { ru: "Каталог ресурсов", en: "Resource catalog" }, p: { ru: "Лекционные, переговорные и читательские залы; аудио-, видео- и световое оборудование. Поиск, фильтры по этажам и раздел «Популярное».", en: "Lecture halls, meeting and reading rooms; audio, video and lighting gear. Search, floor filters and a “Popular” section." } },
            { tag: "", h: { ru: "Бронь в календаре", en: "Booking in a calendar" }, p: { ru: "Выбор даты и слота, статус брони во вкладках «Запросы» и «Обработанные».", en: "Picking a date and slot, booking status in “Requests” and “Processed”." } },
            { tag: "", h: { ru: "Подтверждение и отказ", en: "Approve or decline" }, p: { ru: "Ответственный подтверждает или отклоняет заявку с причиной.", en: "The approver accepts or declines a request with a reason." } },
            { tag: "", h: { ru: "Создание ресурса", en: "Resource setup" }, p: { ru: "Вместимость, этаж, фото, ответственные, доступное время, длительность слота, дни-исключения.", en: "Capacity, floor, photos, owners, available hours, slot length, exception days." } },
            { tag: "", h: { ru: "Места на мероприятия", en: "Event seats" }, p: { ru: "Бронирование мест с лимитом: счётчик показывает, сколько занято, например 450 из 500.", en: "Seat booking with a limit: a counter shows how many are taken, for example 450 of 500." } },
            { tag: "", h: { ru: "Вход и язык", en: "Sign-in and language" }, p: { ru: "Вход через Outlook, переключение языка, ошибки и валидация.", en: "Outlook sign-in, a language switch, errors and validation." } }
          ]
        },
        {
          h: { ru: "Итоги", en: "Results" },
          p: {
            ru: "Спроектировала сервис с нуля для двух ролей на телефоне и десктопе: от поиска аудитории или техники до подтверждения брони и настройки ресурсов администратором.",
            en: "I designed the service from scratch for two roles on mobile and desktop: from finding a room or equipment to approving a booking and setting up resources as an admin."
          }
        }
      ],
      gallery: []
    },

    {
      id: "human-recovery",
      company: "SanaMed · Human Recovery",
      logo: { text: "H", bg: "#2d5fd3", fg: "#ffffff" },
      role:     { ru: "Продуктовый дизайнер", en: "Product Designer" },
      period:   { ru: "2023–2025", en: "2023–2025" },
      platform: { ru: "Веб-кабинет врача, приложение пациента, лендинг", en: "Doctor web app, patient app, landing page" },
      status:   { ru: "Дизайн с нуля", en: "Designed from scratch" },
      tags:     { ru: ["Healthtech", "ИИ", "B2B"], en: ["Healthtech", "AI", "B2B"] },
      cover: {
        image: { ru: "images/human-recovery.webp", en: "images/human-recovery-en.webp" },
        bg: "#1c1c1c", fg: "#0c2148",
        big:  { ru: "Восстановление", en: "Recovery" },
        note: { ru: "реабилитация с ИИ", en: "rehab with AI" }
      },
      title: {
        ru: "Платформа реабилитации с ИИ-ассистентом врача",
        en: "A rehabilitation platform with an AI assistant for doctors"
      },
      lead: {
        ru: "Спроектировала Human Recovery для реабилитологов и пациентов: карта пациента, конструктор программ упражнений и ИИ-функции.",
        en: "I designed Human Recovery for rehabilitation doctors and patients: a patient record, an exercise program builder and AI features."
      },
      metrics: [],
      sections: [
        {
          h: { ru: "Контекст", en: "Context" },
          p: {
            ru: "Human Recovery — продукт компании SanaMed для реабилитационных центров. Врачу нужно вести пациентов, собирать программы упражнений и следить за прогрессом, а центру — видеть статистику своей работы.",
            en: "Human Recovery is a SanaMed product for rehabilitation centers. Doctors need to manage patients, build exercise programs and track progress, and the center needs to see its own statistics."
          },
          cards: [
            { h: { ru: "Цель", en: "Goal" }, p: { ru: "Дать реабилитологу один инструмент для пациентов, программ и прогресса.", en: "Give rehab doctors one tool for patients, programs and progress." } },
            { h: { ru: "Задача", en: "Task" }, p: { ru: "Спроектировать кабинет врача, приложение пациента и лендинг.", en: "Design the doctor’s workspace, the patient app and the landing page." } },
            { h: { ru: "Аудитория", en: "Audience" }, p: { ru: "Врачи-реабилитологи, пациенты и руководители центров.", en: "Rehabilitation doctors, patients and center managers." } },
            { h: { ru: "Моя роль", en: "My role" }, p: { ru: "Продуктовый дизайнер на фрилансе, дизайн с нуля.", en: "Freelance product designer, designed from scratch." } }
          ]
        },
        {
          h: { ru: "Исследование", en: "Research" },
          p: {
            ru: "Общалась с врачами-реабилитологами: как они ведут пациентов и собирают программы упражнений. Изучила медицинские документы — реабилитационную карту и выписной эпикриз, чтобы карта пациента повторяла привычную врачам структуру.",
            en: "I talked to rehabilitation doctors about how they manage patients and build exercise programs. I studied medical documents, the rehabilitation chart and the discharge summary, so the patient record follows the structure doctors already know."
          },
          cards: [
            { h: { ru: "Привычная структура", en: "Familiar structure" }, p: { ru: "Разделы карты пациента повторяют реабилитационную карту и эпикриз, к которым врачи привыкли.", en: "Patient record sections mirror the rehab chart and discharge summary doctors are used to." } },
            { h: { ru: "Программа из блоков", en: "Programs from blocks" }, p: { ru: "Врач собирает программу из библиотеки упражнений и шаблонов, а не пишет её с нуля.", en: "Doctors assemble programs from an exercise library and templates instead of writing them from scratch." } },
            { h: { ru: "ИИ как помощник", en: "AI as an assistant" }, p: { ru: "ИИ предлагает план и упражнения, а решение остаётся за врачом.", en: "AI suggests a plan and exercises, and the doctor makes the call." } }
          ]
        },
        {
          h: { ru: "Решение", en: "Solution" },
          items: [
            { tag: "", h: { ru: "Карта пациента", en: "Patient record" }, p: { ru: "Реабилитационная карта, план реабилитации, выписной эпикриз и архив документов.", en: "Rehab chart, rehab plan, discharge summary and document archive." } },
            { tag: "", h: { ru: "Конструктор программы", en: "Program builder" }, p: { ru: "Библиотека упражнений с поиском, повторами и подходами, шаблоны и корзина пациента.", en: "A searchable exercise library with reps and sets, templates and a patient cart." } },
            { tag: "", h: { ru: "ИИ-функции", en: "AI features" }, p: { ru: "Ассистент врача, план реабилитации от ИИ, ИИ-диагностика МРТ, подбор комплексных упражнений.", en: "A doctor’s assistant, AI rehab plans, AI-assisted MRI diagnostics, exercise set suggestions." } },
            { tag: "", h: { ru: "Мониторинг и аналитика", en: "Monitoring and analytics" }, p: { ru: "Прогресс пациентов и статистика работы центра.", en: "Patient progress and center statistics." } },
            { tag: "", h: { ru: "Приложение пациента и лендинг", en: "Patient app and landing page" }, p: { ru: "Запись к врачу для пациента и лендинг платформы для клиник.", en: "Doctor booking for patients and a landing page for clinics." } }
          ]
        },
        {
          h: { ru: "Итоги", en: "Results" },
          p: {
            ru: "Спроектировала платформу с нуля: кабинет врача, приложение пациента и лендинг. Платформа работает на human-recovery.kz.",
            en: "I designed the platform from scratch: the doctor’s workspace, the patient app and the landing page. The platform is live at human-recovery.kz."
          }
        }
      ],
      gallery: []
    }
  ],

  /* ---------- Ещё проекты (короткий список под кейсами) ---------- */
  moreProjects: [
    {
      company: "MNU",
      title: { ru: "Геймификация онбординга", en: "Gamified onboarding" },
      text:  { ru: "Квест для первокурсников: зарегистрироваться на каждой платформе вуза, найти ключ и ввести его в игре.", en: "A quest for first-year students: register on each university platform, find a key and enter it in the game." }
    },
    {
      company: "MNU",
      title: { ru: "Endowment MNU", en: "Endowment MNU" },
      text:  { ru: "Сайт эндаумент-фонда: информационная архитектура и сценарий пожертвования.", en: "An endowment fund website: information architecture and a donation flow." }
    },
    {
      company: "MNU",
      title: { ru: "Public Library MNU", en: "Public Library MNU" },
      text:  { ru: "Сайт библиотеки на трёх языках: регистрация, бронирование, правила и график работы.", en: "A library website in three languages: sign-up, booking, rules and opening hours." }
    },
    {
      company: "MNU",
      title: { ru: "Students Life", en: "Students Life" },
      text:  { ru: "Платформа для знакомства студентов с клубами университета.", en: "A platform that introduces students to university clubs." }
    }
  ],

  /* ---------- Обо мне ---------- */
  about: {
    text: {
      ru: "Продуктовый дизайнер с опытом более 4 лет в мобильных и веб-продуктах: маркетплейсы, healthtech, edtech и финтех. Веду фичи от гипотезы и её проверки до запуска и анализа в Amplitude. Люблю сложную логику — верификацию, платежи, роли и согласования — и превращаю её в понятные сценарии.",
      en: "Product designer with 4+ years in mobile and web products: marketplaces, healthtech, edtech and fintech. I take features from hypothesis and validation to launch and analysis in Amplitude. I like complex logic, such as verification, payments, roles and approvals, and turn it into clear flows."
    },
    experienceTitle: { ru: "Опыт", en: "Experience" },
    experience: [
      { company: "naimi.kz", role: { ru: "UX/UI-дизайнер", en: "UX/UI Designer" }, period: { ru: "07/2025 – н. в.", en: "07/2025 – Present" } },
      { company: { ru: "Фриланс: Freedom Holding, MNU, SanaMed", en: "Freelance: Freedom Holding, MNU, SanaMed" }, role: { ru: "Продуктовый дизайнер", en: "Product Designer" }, period: { ru: "06/2023 – 06/2025", en: "06/2023 – 06/2025" } },
      { company: "MOST IT Hub", role: { ru: "UX/UI-дизайнер", en: "UX/UI Designer" }, period: { ru: "04/2022 – 01/2023", en: "04/2022 – 01/2023" } }
    ],
    skillsTitle: { ru: "Навыки", en: "Skills" },
    skills: {
      ru: ["Мобильный дизайн iOS/Android", "Веб-интерфейсы", "Прототипирование", "Информационная архитектура", "Дизайн-системы", "A/B-тесты", "Amplitude", "Юзабилити-тестирование", "Figma"],
      en: ["iOS/Android mobile design", "Web interfaces", "Prototyping", "Information architecture", "Design systems", "A/B testing", "Amplitude", "Usability testing", "Figma"]
    },
    aiTitle: { ru: "ИИ в работе", en: "AI in my work" },
    aiText: {
      ru: "Использую ИИ-инструменты для анализа фидбека, генерации гипотез и UX-текстов, а также для быстрых прототипов. Генерирую с их помощью иллюстрации и картинки для интерфейсов и презентаций. Результат всегда проверяю критически: ИИ ускоряет работу, но решения принимаю на основе данных и тестов.",
      en: "I use AI tools to analyse feedback, generate hypotheses and UX copy, and build quick prototypes. I also use them to create illustrations and images for interfaces and presentations. I always review the results critically: AI speeds up the work, but I make decisions based on data and testing."
    },
    aiTools: [
      { name: "ChatGPT", icon: "images/ai/chatgpt.png" },
      { name: "Claude", icon: "images/ai/claude.png" },
      { name: "Perplexity", icon: "images/ai/perplexity.png", light: true },
      { name: "Figma AI", icon: "images/ai/figma.png", light: true },
      { name: "Figma Make", icon: "images/ai/figma.png", light: true },
      { name: "Lovable", icon: "images/ai/lovable.png", light: true },
      { name: "Midjourney", icon: "images/ai/midjourney.png", light: true },
      { name: "Nano Banana", icon: "images/ai/gemini.png", light: true },
      { name: "Krea", icon: "images/ai/krea.png" }
    ],
    languagesTitle: { ru: "Языки", en: "Languages" },
    languages: { ru: "Казахский (родной) · Русский (C2) · Английский (B2)", en: "Kazakh (native) · Russian (C2) · English (B2)" },
    educationTitle: { ru: "Образование", en: "Education" },
    education: { ru: "Казахстанско-Британский технический университет, бакалавр, 2022", en: "Kazakh-British Technical University, Bachelor’s degree, 2022" }
  }
};
