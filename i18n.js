// Generic site wording in four languages + language selection.
// Language: ?lang= → the visitor's saved choice → the browser's languages → English.
// Brand wording (BRAND.text[lang]) overrides these. {name} {short} {address} {street} {city} {phone} {year} are filled in.
(function () {
  const STR = {
    he: {
      skip: "דלג לתוכן", mainNav: "ניווט ראשי", langLabel: "שפה", modeBtn: "מצב בהיר / כהה", signin: "כניסה", manage: "ניהול", adminLogin: "כניסת מנהל",
      motionOff: "עצירת תנועה ואנימציות", motionOn: "הפעלת תנועה ואנימציות",
      navCollection: "הקולקציה", navBespoke: "עיצוב אישי", navAbout: "אודות", navVisit: "ביקור בחנות", headerWa: "וואטסאפ",
      heroImgAlt: "תכשיט יהלומים", toCollection: "לצפייה בקולקציה", toVisit: "תיאום פגישה בחנות", onGoogle: "בגוגל", reviews: "ביקורות", reviewsN: "{n}+ ביקורות", toContent: "גלילה לתוכן",
      ratingLabel: "דירוג {v} מתוך 5 בגוגל",
      v1h: "זהב אמיתי בלבד", v1p: "14K, 18K ו-21K עם חותמת. לעולם לא ציפוי.",
      v2h: "תעודה לכל יהלום", v2p: "כל אבן מתועדת: חיתוך, צבע, ניקיון ומשקל.",
      v3h: "עבודת יד במקום", v3p: "תיקונים, הגדלות והתאמות בסדנה שלנו.",
      v4h: "אחריות לכל החיים", v4p: "ניקוי וליטוש חינם לכל תכשיט שנקנה אצלנו.",
      catsTitle: "בחרו את הרגע שלכם", collection: "הקולקציה", all: "הכל", rings: "טבעות", necklaces: "שרשראות", earrings: "עגילים", bracelets: "צמידים",
      cardCta: "לפרטים ותיאום מדידה", vat: "המחירים כוללים מע״מ.",
      bespokeTitle: "תכשיט אחד.<br />בדיוק כמו שדמיינתם.",
      bespokeLead: "טבעת אירוסין, תליון עם משמעות או עיבוד מחדש של תכשיט משפחתי. נלווה אתכם מהרעיון הראשון ועד הרגע שהתכשיט על היד.",
      s1b: "פגישת היכרות", s1s: "מה אתם אוהבים, מה התקציב, למי זה.", s2b: "בחירת אבן ושרטוט", s2s: "יהלומים עם תעודה, הדמיה לפני ייצור.",
      s3b: "ייצור בעבודת יד", s3s: "בדרך כלל 3–4 שבועות.", s4b: "מסירה ואחריות", s4s: "עם תעודה, קופסה ושירות לכל החיים.",
      bespokeCta: "לקביעת פגישת עיצוב", bespokeAlt: "טבעת יהלומים בעבודת יד",
      aboutTitle: "{name}, {city}", factRating: "דירוג בגוגל", factReviews: "ביקורות", factOne: "ייעוץ אישי", aboutAlt: "תצוגת תכשיטי זהב בחנות",
      scoreText: "יותר מ-{n} לקוחות דירגו אותנו בגוגל.", scoreTextNoN: "לקוחות דירגו אותנו בגוגל.", reviewsLink: "קראו את הביקורות בגוגל",
      visitTitle: "בואו למדוד.<br />בלי התחייבות.", hoursCap: "שעות פתיחה", navTo: "ניווט לחנות", mapTitle: "מפת הגעה אל {name}",
      faqTitle: "שאלות נפוצות",
      q1: "איך יודעים מה מידת הטבעת?", a1: "הכי פשוט: קפצו לחנות ונמדוד תוך דקה. אם זו הפתעה, הביאו טבעת שכבר מתאימה ונמדוד לפיה.",
      q2: "אפשר להזמין תכשיט בעיצוב אישי?", a2: "בהחלט. מביאים רעיון, תמונה או סקיצה, ואנחנו מלווים אתכם עד התכשיט המוגמר.",
      q3: "מה כוללת האחריות?", a3: "תעודה לכל תכשיט, ניקוי וליטוש חינם לכל החיים, ותיקון פגמי ייצור.",
      q4: "אתם קונים זהב ישן?", a4: "כן. שוקלים ומעריכים במקום, ואפשר לקבל זיכוי לרכישה או תשלום.",
      q5: "אפשר לשמור תכשיט עד שאגיע?", a5: "כן. שלחו לנו את שם התכשיט ונשמור אותו עבורכם.",
      ftrVisit: "ביקור", ftrContact: "יצירת קשר", legal: "© {year} {name} · אתר הדגמה · עיצוב ופיתוח Lumou · תמונות: Pexels", a11yLink: "הצהרת נגישות",
      fab: "יצירת קשר", close: "סגירה", pdMetal: "מתכת", pdStones: "אבנים", pdCert: "תעודה", pdCertVal: "כלולה", pdAvail: "זמינות", pdAvailVal: "במלאי בחנות",
      modalNote: "אפשר גם לשמור את התכשיט ולבוא למדוד בחנות.", ctaWa: "לפרטים בוואטסאפ", ctaCall: "לפרטים: {phone}", newTab: "(נפתח בחלון חדש)",
      waGeneral: "שלום {name}, אשמח לקבל פרטים", waBespoke: "שלום {name}, אשמח לקבוע פגישת עיצוב אישי", waProduct: "שלום, ראיתי באתר את \"{p}\" ({price}) ואשמח לפרטים",
      sunThu: "א׳–ה׳", fri: "ו׳", sat: "ש׳", closed: "סגור",
      catK_rings: "לאירוסין וליום-יום", catK_necklaces: "תליונים ושרשראות", catK_earrings: "צמודים ותלויים", catK_bracelets: "עדינים ומשובצים",
      menu: "תפריט", kColl: "הקולקציות", kSel: "נבחרו עכשיו", kBespoke: "בהזמנה אישית", kHouse: "הבית שלנו", kReviews: "ביקורות בגוגל", kVisit: "ביקור בחנות", kFaq: "שאלות ותשובות", factGold: "סוגי הזהב", factWork: "תיקונים והגדלות", factWorkDd: "במקום", mapCard: "פתחו במפות Google",
      // accessibility statement
      a11yTitle: "הצהרת נגישות", a11yUpdated: "עודכן לאחרונה: {date}", back: "חזרה לאתר",
      a11yIntro: "{name} רואה חשיבות רבה במתן שירות שווה לכל הלקוחות, ופועלת להנגשת האתר לפי חוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח-1998, ותקנות נגישות השירות, התשע״ג-2013.",
      a11yLevelH: "רמת הנגישות", a11yLevel: "האתר הותאם לדרישות התקן הישראלי ת״י 5568 (המבוסס על הנחיות WCAG 2.0) ברמה AA, ונבדק גם מול WCAG 2.1 AA.",
      a11yDoneH: "מה הונגש באתר",
      a11yDone: ["ניווט מלא במקלדת, עם סימון פוקוס ברור וקישור \"דלג לתוכן\".", "התאמה לקוראי מסך: כותרות מסודרות, תיאורי תמונות ותוויות לכל הכפתורים.", "ניגודיות צבעים לפי התקן, ותצוגה תקינה בהגדלה של עד 200%.", "כפתור אחד שעוצר את כל התנועה באתר: הניצוצות והאנימציות. האתר מכבד גם את הגדרת \"הפחתת תנועה\" של מכשירכם.", "האתר זמין בעברית, אנגלית, רוסית וערבית, לפי שפת הדפדפן או לפי בחירה.", "התאמה מלאה לנייד."],
      a11yLimitsH: "מגבלות ידועות", a11yLimits: "הקישור למפה נפתח ב-Google Maps, ונגישותו תלויה ב-Google; הכתובת ושעות הפתיחה מופיעות גם כטקסט. תכשיטים חדשים שנוספים לקטלוג עשויים להופיע בעברית בלבד עד לתרגומם.",
      a11yPlaceH: "נגישות החנות", a11yPlace: "לפרטים על הגעה ונגישות בחנות ב{address}, התקשרו אלינו ונשמח לעזור.",
      a11yContactH: "פנייה בנושא נגישות", a11yContactText: "נתקלתם בקושי? נשמח לעזור ולתקן. איש קשר לנגישות: {contact}, טלפון: {phone}. אנו משיבים לפניות בתוך 5 ימי עסקים.",
    },
    en: {
      skip: "Skip to content", mainNav: "Main navigation", langLabel: "Language", modeBtn: "Light / dark mode", signin: "Sign in", manage: "Manage", adminLogin: "Admin sign-in",
      motionOff: "Pause motion and animations", motionOn: "Play motion and animations",
      navCollection: "Collection", navBespoke: "Bespoke", navAbout: "About", navVisit: "Visit us", headerWa: "WhatsApp",
      heroImgAlt: "Diamond jewelry", toCollection: "View the collection", toVisit: "Book a store visit", onGoogle: "on Google", reviews: "reviews", reviewsN: "{n}+ reviews", toContent: "Scroll to content",
      ratingLabel: "Rated {v} out of 5 on Google",
      v1h: "Real gold only", v1p: "Hallmarked 14K, 18K and 21K. Never plated.",
      v2h: "A certificate for every diamond", v2p: "Every stone documented: cut, color, clarity and carat.",
      v3h: "Handwork on site", v3p: "Repairs, resizing and adjustments in our own workshop.",
      v4h: "Lifetime care", v4p: "Free cleaning and polishing for every piece bought here.",
      catsTitle: "Choose your moment", collection: "The Collection", all: "All", rings: "Rings", necklaces: "Necklaces", earrings: "Earrings", bracelets: "Bracelets",
      cardCta: "Details and fitting", vat: "Prices include VAT.",
      bespokeTitle: "One piece.<br />Exactly as you imagined.",
      bespokeLead: "An engagement ring, a meaningful pendant or a family heirloom reworked. We guide you from the first idea to the moment it is on your hand.",
      s1b: "First meeting", s1s: "What you love, your budget, who it is for.", s2b: "Stone and sketch", s2s: "Certified diamonds, a rendering before production.",
      s3b: "Handmade", s3s: "Usually 3–4 weeks.", s4b: "Delivery and warranty", s4s: "With a certificate, a box and lifetime service.",
      bespokeCta: "Book a design meeting", bespokeAlt: "Handmade diamond ring",
      aboutTitle: "{name}, {city}", factRating: "Google rating", factReviews: "Reviews", factOne: "Personal advice", aboutAlt: "Gold jewelry display in the store",
      scoreText: "More than {n} customers rated us on Google.", scoreTextNoN: "Customers rated us on Google.", reviewsLink: "Read the reviews on Google",
      visitTitle: "Come and try on.<br />No obligation.", hoursCap: "Opening hours", navTo: "Directions", mapTitle: "Map to {name}",
      faqTitle: "Frequently asked questions",
      q1: "How do I know my ring size?", a1: "The easiest way: drop by and we will measure it in a minute. If it is a surprise, bring a ring that already fits and we will size from it.",
      q2: "Can I order a bespoke piece?", a2: "Absolutely. Bring an idea, a photo or a sketch, and we will guide you to the finished piece.",
      q3: "What does the warranty include?", a3: "A certificate for every piece, free lifetime cleaning and polishing, and repair of manufacturing defects.",
      q4: "Do you buy old gold?", a4: "Yes. We weigh and appraise it on the spot, for store credit or payment.",
      q5: "Can you hold a piece until I come?", a5: "Yes. Send us the name of the piece and we will hold it for you.",
      ftrVisit: "Visit", ftrContact: "Contact", legal: "© {year} {name} · Demo site · Design & development: Lumou · Photos: Pexels", a11yLink: "Accessibility statement",
      fab: "Contact us", close: "Close", pdMetal: "Metal", pdStones: "Stones", pdCert: "Certificate", pdCertVal: "Included", pdAvail: "Availability", pdAvailVal: "In stock at the store",
      modalNote: "We can also hold this piece for you to try on in store.", ctaWa: "Ask on WhatsApp", ctaCall: "Details: {phone}", newTab: "(opens in a new window)",
      waGeneral: "Hello {name}, I would like more details", waBespoke: "Hello {name}, I would like to book a bespoke design meeting", waProduct: "Hello, I saw \"{p}\" ({price}) on your website and would like more details",
      sunThu: "Sun–Thu", fri: "Fri", sat: "Sat", closed: "Closed",
      catK_rings: "Engagement and every day", catK_necklaces: "Pendants and chains", catK_earrings: "Studs and drops", catK_bracelets: "Fine and set",
      menu: "Menu", kColl: "The collections", kSel: "Selected pieces", kBespoke: "Bespoke", kHouse: "Our house", kReviews: "Google reviews", kVisit: "Visit us", kFaq: "Questions", factGold: "Gold karats", factWork: "Repairs and resizing", factWorkDd: "On site", mapCard: "Open in Google Maps",
      a11yTitle: "Accessibility statement", a11yUpdated: "Last updated: {date}", back: "Back to the site",
      a11yIntro: "{name} is committed to equal service for every customer and makes this website accessible under the Israeli Equal Rights for Persons with Disabilities Law, 1998, and the Service Accessibility Regulations, 2013.",
      a11yLevelH: "Accessibility level", a11yLevel: "The site meets Israeli Standard SI 5568 (based on WCAG 2.0) at level AA, and was also checked against WCAG 2.1 AA.",
      a11yDoneH: "What we made accessible",
      a11yDone: ["Full keyboard navigation, with a clear focus indicator and a \"Skip to content\" link.", "Screen reader support: structured headings, image descriptions and labels on every button.", "Color contrast that meets the standard, and a layout that works at up to 200% zoom.", "One button that stops all motion on the site: the sparkles and the animations. The site also respects your device's \"reduce motion\" setting.", "The site is available in Hebrew, English, Russian and Arabic, by browser language or by choice.", "Fully adapted to mobile devices."],
      a11yLimitsH: "Known limitations", a11yLimits: "The map link opens Google Maps, and its accessibility depends on Google; the address and opening hours are also given as text. New pieces added to the catalog may appear in Hebrew only until they are translated.",
      a11yPlaceH: "Store accessibility", a11yPlace: "For details on getting to and accessing our store at {address}, call us and we will be glad to help.",
      a11yContactH: "Accessibility contact", a11yContactText: "Having difficulty? We will gladly help and fix it. Accessibility contact: {contact}, phone: {phone}. We reply within 5 business days.",
    },
    ru: {
      skip: "Перейти к содержанию", mainNav: "Главное меню", langLabel: "Язык", modeBtn: "Светлая / тёмная тема", signin: "Вход", manage: "Управление", adminLogin: "Вход для администратора",
      motionOff: "Остановить движение и анимацию", motionOn: "Включить движение и анимацию",
      navCollection: "Коллекция", navBespoke: "На заказ", navAbout: "О нас", navVisit: "Как нас найти", headerWa: "WhatsApp",
      heroImgAlt: "Украшение с бриллиантами", toCollection: "Смотреть коллекцию", toVisit: "Записаться в магазин", onGoogle: "в Google", reviews: "отзывов", reviewsN: "{n}+ отзывов", toContent: "Прокрутить к содержанию",
      ratingLabel: "Рейтинг {v} из 5 в Google",
      v1h: "Только настоящее золото", v1p: "14K, 18K и 21K с пробой. Никакого напыления.",
      v2h: "Сертификат на каждый бриллиант", v2p: "Каждый камень задокументирован: огранка, цвет, чистота и вес.",
      v3h: "Ручная работа на месте", v3p: "Ремонт, подгонка размера и доработка в нашей мастерской.",
      v4h: "Пожизненная гарантия", v4p: "Бесплатная чистка и полировка каждого купленного у нас украшения.",
      catsTitle: "Выберите свой момент", collection: "Коллекция", all: "Все", rings: "Кольца", necklaces: "Цепочки", earrings: "Серьги", bracelets: "Браслеты",
      cardCta: "Подробнее и примерка", vat: "Цены указаны с НДС.",
      bespokeTitle: "Одно украшение.<br />Именно таким, как вы мечтали.",
      bespokeLead: "Помолвочное кольцо, кулон со смыслом или переделка семейной реликвии. Мы проведём вас от первой идеи до момента, когда украшение окажется у вас на руке.",
      s1b: "Знакомство", s1s: "Что вам нравится, бюджет, для кого.", s2b: "Выбор камня и эскиз", s2s: "Бриллианты с сертификатом, визуализация до производства.",
      s3b: "Ручная работа", s3s: "Обычно 3–4 недели.", s4b: "Вручение и гарантия", s4s: "С сертификатом, футляром и пожизненным обслуживанием.",
      bespokeCta: "Записаться на встречу по дизайну", bespokeAlt: "Кольцо с бриллиантами ручной работы",
      aboutTitle: "{name}, {city}", factRating: "Рейтинг в Google", factReviews: "Отзывы", factOne: "Личная консультация", aboutAlt: "Витрина золотых украшений в магазине",
      scoreText: "Более {n} клиентов оценили нас в Google.", scoreTextNoN: "Клиенты оценили нас в Google.", reviewsLink: "Читать отзывы в Google",
      visitTitle: "Приходите примерить.<br />Без обязательств.", hoursCap: "Часы работы", navTo: "Как добраться", mapTitle: "Карта: как добраться до {name}",
      faqTitle: "Частые вопросы",
      q1: "Как узнать размер кольца?", a1: "Проще всего зайти к нам — измерим за минуту. Если это сюрприз, принесите кольцо, которое уже подходит, и мы подберём по нему.",
      q2: "Можно заказать украшение по индивидуальному дизайну?", a2: "Конечно. Принесите идею, фото или эскиз, и мы проведём вас до готового украшения.",
      q3: "Что входит в гарантию?", a3: "Сертификат на каждое украшение, бесплатная пожизненная чистка и полировка и устранение производственных дефектов.",
      q4: "Вы покупаете старое золото?", a4: "Да. Взвешиваем и оцениваем на месте; можно получить зачёт в покупку или оплату.",
      q5: "Можно отложить украшение до моего прихода?", a5: "Да. Пришлите нам название украшения, и мы его отложим.",
      ftrVisit: "Адрес", ftrContact: "Контакты", legal: "© {year} {name} · Демонстрационный сайт · Дизайн и разработка: Lumou · Фото: Pexels", a11yLink: "Заявление о доступности",
      fab: "Связаться", close: "Закрыть", pdMetal: "Металл", pdStones: "Камни", pdCert: "Сертификат", pdCertVal: "Прилагается", pdAvail: "Наличие", pdAvailVal: "В наличии в магазине",
      modalNote: "Мы также можем отложить это украшение для примерки в магазине.", ctaWa: "Узнать в WhatsApp", ctaCall: "Подробнее: {phone}", newTab: "(откроется в новом окне)",
      waGeneral: "Здравствуйте, {name}! Хочу узнать подробнее", waBespoke: "Здравствуйте, {name}! Хочу записаться на встречу по индивидуальному дизайну", waProduct: "Здравствуйте! Я увидел(а) на сайте «{p}» ({price}) и хочу узнать подробнее",
      sunThu: "Вс–Чт", fri: "Пт", sat: "Сб", closed: "Закрыто",
      catK_rings: "Для помолвки и на каждый день", catK_necklaces: "Подвески и цепочки", catK_earrings: "Пусеты и подвески", catK_bracelets: "Тонкие и с камнями",
      menu: "Меню", kColl: "Коллекции", kSel: "Избранное", kBespoke: "На заказ", kHouse: "О нас", kReviews: "Отзывы в Google", kVisit: "Приходите к нам", kFaq: "Вопросы", factGold: "Проба золота", factWork: "Ремонт и подгонка размера", factWorkDd: "На месте", mapCard: "Открыть в Google Картах",
      a11yTitle: "Заявление о доступности", a11yUpdated: "Последнее обновление: {date}", back: "Вернуться на сайт",
      a11yIntro: "{name} стремится обслуживать всех клиентов на равных и делает сайт доступным в соответствии с израильским Законом о равных правах людей с ограниченными возможностями (1998) и Правилами доступности услуг (2013).",
      a11yLevelH: "Уровень доступности", a11yLevel: "Сайт соответствует израильскому стандарту SI 5568 (на основе WCAG 2.0) на уровне AA и также проверен по WCAG 2.1 AA.",
      a11yDoneH: "Что сделано",
      a11yDone: ["Полная навигация с клавиатуры, хорошо заметный фокус и ссылка «Перейти к содержанию».", "Поддержка экранных дикторов: структурированные заголовки, описания изображений и подписи у всех кнопок.", "Контрастность по стандарту, корректное отображение при увеличении до 200%.", "Одна кнопка останавливает всё движение на сайте: блёстки и анимацию. Сайт учитывает настройку «уменьшить движение» вашего устройства.", "Сайт доступен на иврите, английском, русском и арабском — по языку браузера или по выбору.", "Полная адаптация для мобильных устройств."],
      a11yLimitsH: "Известные ограничения", a11yLimits: "Ссылка на карту открывает Google Maps, и её доступность зависит от Google; адрес и часы работы также указаны текстом. Новые украшения в каталоге могут отображаться только на иврите до их перевода.",
      a11yPlaceH: "Доступность магазина", a11yPlace: "Чтобы узнать, как добраться до магазина по адресу {address} и об условиях доступа, позвоните нам — мы с радостью поможем.",
      a11yContactH: "Обращения по доступности", a11yContactText: "Столкнулись с трудностью? Мы поможем и исправим. Контакт по доступности: {contact}, телефон: {phone}. Отвечаем в течение 5 рабочих дней.",
    },
    ar: {
      skip: "انتقل إلى المحتوى", mainNav: "القائمة الرئيسية", langLabel: "اللغة", modeBtn: "الوضع الفاتح / الداكن", signin: "دخول", manage: "إدارة", adminLogin: "دخول المدير",
      motionOff: "إيقاف الحركة والرسوم المتحركة", motionOn: "تشغيل الحركة والرسوم المتحركة",
      navCollection: "المجموعة", navBespoke: "تصميم خاص", navAbout: "من نحن", navVisit: "زيارة المتجر", headerWa: "واتساب",
      heroImgAlt: "مجوهرات ألماس", toCollection: "مشاهدة المجموعة", toVisit: "حجز موعد في المتجر", onGoogle: "على Google", reviews: "تقييمات", reviewsN: "+{n} تقييم", toContent: "انتقل إلى المحتوى",
      ratingLabel: "تقييم {v} من 5 على Google",
      v1h: "ذهب حقيقي فقط", v1p: "14 و18 و21 قيراطًا مع دمغة. بلا طلاء أبدًا.",
      v2h: "شهادة لكل ألماسة", v2p: "كل حجر موثّق: القطع واللون والنقاء والوزن.",
      v3h: "عمل يدوي في المكان", v3p: "تصليح وتعديل المقاسات في ورشتنا.",
      v4h: "ضمان مدى الحياة", v4p: "تنظيف وتلميع مجاني لكل قطعة اشتريتموها منا.",
      catsTitle: "اختاروا لحظتكم", collection: "المجموعة", all: "الكل", rings: "خواتم", necklaces: "سلاسل", earrings: "أقراط", bracelets: "أساور",
      cardCta: "للتفاصيل وتجربة القياس", vat: "الأسعار تشمل ضريبة القيمة المضافة.",
      bespokeTitle: "قطعة واحدة.<br />تمامًا كما تخيّلتموها.",
      bespokeLead: "خاتم خطوبة، قلادة ذات معنى أو إعادة صياغة قطعة عائلية. نرافقكم من الفكرة الأولى حتى اللحظة التي تصبح فيها القطعة في يدكم.",
      s1b: "لقاء تعارف", s1s: "ماذا تحبون، الميزانية، ولمن القطعة.", s2b: "اختيار الحجر والرسم", s2s: "ألماس مع شهادة، وتصوّر قبل التصنيع.",
      s3b: "صناعة يدوية", s3s: "عادةً 3–4 أسابيع.", s4b: "التسليم والضمان", s4s: "مع شهادة وعلبة وخدمة مدى الحياة.",
      bespokeCta: "حجز موعد تصميم", bespokeAlt: "خاتم ألماس مصنوع يدويًا",
      aboutTitle: "{name}، {city}", factRating: "التقييم على Google", factReviews: "تقييمات", factOne: "استشارة شخصية", aboutAlt: "عرض مجوهرات ذهبية في المتجر",
      scoreText: "أكثر من {n} زبونًا قيّمونا على Google.", scoreTextNoN: "زبائننا قيّمونا على Google.", reviewsLink: "اقرؤوا التقييمات على Google",
      visitTitle: "تعالوا وجرّبوا.<br />بلا أي التزام.", hoursCap: "ساعات العمل", navTo: "الاتجاهات إلى المتجر", mapTitle: "خريطة الوصول إلى {name}",
      faqTitle: "أسئلة شائعة",
      q1: "كيف أعرف مقاس الخاتم؟", a1: "الأسهل أن تزورونا ونقيس خلال دقيقة. وإن كانت مفاجأة، أحضروا خاتمًا مناسبًا ونقيس على أساسه.",
      q2: "هل يمكن طلب قطعة بتصميم خاص؟", a2: "بالتأكيد. أحضروا فكرة أو صورة أو رسمًا، ونرافقكم حتى القطعة النهائية.",
      q3: "ماذا يشمل الضمان؟", a3: "شهادة لكل قطعة، تنظيف وتلميع مجاني مدى الحياة، وإصلاح عيوب التصنيع.",
      q4: "هل تشترون الذهب القديم؟", a4: "نعم. نزنه ونقيّمه في المكان، ويمكن الحصول على رصيد للشراء أو دفعة نقدية.",
      q5: "هل يمكن حجز قطعة حتى أصل؟", a5: "نعم. أرسلوا لنا اسم القطعة ونحجزها لكم.",
      ftrVisit: "زيارة", ftrContact: "تواصل", legal: "© {year} {name} · موقع تجريبي · تصميم وتطوير Lumou · الصور: Pexels", a11yLink: "بيان إمكانية الوصول",
      fab: "اتصلوا بنا", close: "إغلاق", pdMetal: "المعدن", pdStones: "الأحجار", pdCert: "شهادة", pdCertVal: "مرفقة", pdAvail: "التوفر", pdAvailVal: "متوفر في المتجر",
      modalNote: "يمكننا أيضًا حجز القطعة لكم لتجربتها في المتجر.", ctaWa: "للتفاصيل عبر واتساب", ctaCall: "للتفاصيل: {phone}", newTab: "(يفتح في نافذة جديدة)",
      waGeneral: "مرحبًا {name}، أود الحصول على تفاصيل", waBespoke: "مرحبًا {name}، أود حجز موعد لتصميم خاص", waProduct: "مرحبًا، رأيت \"{p}\" ({price}) في الموقع وأود معرفة التفاصيل",
      sunThu: "الأحد–الخميس", fri: "الجمعة", sat: "السبت", closed: "مغلق",
      catK_rings: "للخطوبة ولكل يوم", catK_necklaces: "قلادات وسلاسل", catK_earrings: "صغيرة ومتدلّية", catK_bracelets: "رقيقة ومرصّعة",
      menu: "القائمة", kColl: "المجموعات", kSel: "قطع مختارة", kBespoke: "تصميم خاص", kHouse: "عن متجرنا", kReviews: "تقييمات Google", kVisit: "زورونا", kFaq: "أسئلة", factGold: "عيارات الذهب", factWork: "تصليح وتعديل المقاس", factWorkDd: "في المتجر", mapCard: "افتحوا في خرائط Google",
      a11yTitle: "بيان إمكانية الوصول", a11yUpdated: "آخر تحديث: {date}", back: "العودة إلى الموقع",
      a11yIntro: "تحرص {name} على تقديم خدمة متساوية لجميع الزبائن، وتعمل على إتاحة الموقع وفقًا لقانون المساواة في الحقوق للأشخاص ذوي الإعاقة (1998) وأنظمة إتاحة الخدمات (2013).",
      a11yLevelH: "مستوى الإتاحة", a11yLevel: "الموقع مطابق للمعيار الإسرائيلي SI 5568 (المبني على إرشادات WCAG 2.0) بمستوى AA، وتم فحصه أيضًا وفق WCAG 2.1 AA.",
      a11yDoneH: "ما تمت إتاحته",
      a11yDone: ["تنقل كامل بلوحة المفاتيح، مع إبراز واضح للتركيز ورابط \"انتقل إلى المحتوى\".", "دعم قارئات الشاشة: عناوين منظمة، وصف للصور وتسميات لكل الأزرار.", "تباين ألوان وفق المعيار، وعرض سليم عند التكبير حتى 200%.", "زر واحد يوقف كل الحركة في الموقع: البريق والرسوم المتحركة. ويحترم الموقع إعداد \"تقليل الحركة\" في جهازكم.", "الموقع متوفر بالعبرية والإنجليزية والروسية والعربية، حسب لغة المتصفح أو حسب الاختيار.", "ملاءمة كاملة للهواتف المحمولة."],
      a11yLimitsH: "قيود معروفة", a11yLimits: "رابط الخريطة يفتح Google Maps وإتاحته تعتمد على Google؛ العنوان وساعات العمل متوفرة أيضًا كنص. قد تظهر القطع الجديدة في الكتالوج بالعبرية فقط إلى حين ترجمتها.",
      a11yPlaceH: "إتاحة المتجر", a11yPlace: "لمعرفة تفاصيل الوصول إلى المتجر في {address} وإمكانية الدخول، اتصلوا بنا ويسعدنا المساعدة.",
      a11yContactH: "التواصل بشأن الإتاحة", a11yContactText: "واجهتم صعوبة؟ يسعدنا المساعدة والتصحيح. المسؤول عن الإتاحة: {contact}، هاتف: {phone}. نرد على الطلبات خلال 5 أيام عمل.",
    },
  };

  // upgrade 2026-12-18: booking form (no phone on the demo), numbered process, leader lines
  Object.assign(STR.he, {
    bookBtn: "תיאום ביקור", bookTitle: "תיאום ביקור בחנות", bookLead: "בחרו יום ושעה, ונשמור לכם זמן לייעוץ ומדידה.",
    bookName: "שם", bookDate: "יום מועדף", bookTime: "שעה", bookMorning: "בוקר, 9:30–12:00", bookNoon: "צהריים, 12:00–16:00", bookEvening: "ערב, 16:00–19:30",
    bookTopic: "על מה נדבר?", bookT1: "טבעת אירוסין", bookT2: "טבעות נישואין", bookT3: "עיצוב אישי", bookT4: "תכשיט מהקולקציה", bookT5: "תיקון או הגדלה",
    bookNote: "הערה (לא חובה)", bookSend: "שליחת בקשה", bookSendWa: "שליחה בוואטסאפ", bookPrivacy: "הפרטים משמשים רק לתיאום הביקור.",
    bookDemo: "תודה! זה אתר הדגמה, ולכן הבקשה לא נשלחה ולא נשמרה. באתר של החנות היא תגיע ישירות לוואטסאפ של החנות.",
    bookAbout: "לגבי: {p}", waBook: "שלום {name}, אשמח לתאם ביקור.\nשם: {n}\nיום: {d}\nשעה: {t}\nנושא: {s}\n{note}",
    fitCta: "תיאום מדידה בחנות", stepsLabel: "ארבעה שלבים", ftrHoursH: "שעות פתיחה",
    a11yContactNoPhone: "נתקלתם בקושי? נשמח לעזור ולתקן. איש קשר לנגישות: {contact}, בחנות או בטופס תיאום הביקור באתר. אנו משיבים לפניות בתוך 5 ימי עסקים.",
  });
  Object.assign(STR.en, {
    bookBtn: "Book a visit", bookTitle: "Book a store visit", bookLead: "Pick a day and a time, and we will keep it for advice and a fitting.",
    bookName: "Name", bookDate: "Preferred day", bookTime: "Time", bookMorning: "Morning, 9:30–12:00", bookNoon: "Midday, 12:00–16:00", bookEvening: "Evening, 16:00–19:30",
    bookTopic: "What is it about?", bookT1: "Engagement ring", bookT2: "Wedding bands", bookT3: "Bespoke design", bookT4: "A piece from the collection", bookT5: "Repair or resizing",
    bookNote: "Note (optional)", bookSend: "Send request", bookSendWa: "Send on WhatsApp", bookPrivacy: "Your details are used only to arrange the visit.",
    bookDemo: "Thank you! This is a demo site, so the request was not sent or saved. On the store's own site it goes straight to the store's WhatsApp.",
    bookAbout: "About: {p}", waBook: "Hello {name}, I would like to book a visit.\nName: {n}\nDay: {d}\nTime: {t}\nTopic: {s}\n{note}",
    fitCta: "Book a fitting in store", stepsLabel: "Four steps", ftrHoursH: "Opening hours",
    a11yContactNoPhone: "Having difficulty? We will gladly help and fix it. Accessibility contact: {contact}, in store or through the visit form on this site. We reply within 5 business days.",
  });
  Object.assign(STR.ru, {
    bookBtn: "Записаться на визит", bookTitle: "Запись на визит в магазин", bookLead: "Выберите день и время, и мы оставим его для консультации и примерки.",
    bookName: "Имя", bookDate: "Удобный день", bookTime: "Время", bookMorning: "Утро, 9:30–12:00", bookNoon: "День, 12:00–16:00", bookEvening: "Вечер, 16:00–19:30",
    bookTopic: "Тема визита", bookT1: "Помолвочное кольцо", bookT2: "Обручальные кольца", bookT3: "Индивидуальный дизайн", bookT4: "Украшение из коллекции", bookT5: "Ремонт или подгонка",
    bookNote: "Комментарий (необязательно)", bookSend: "Отправить заявку", bookSendWa: "Отправить в WhatsApp", bookPrivacy: "Данные используются только для записи на визит.",
    bookDemo: "Спасибо! Это демонстрационный сайт, поэтому заявка не отправлена и не сохранена. На сайте магазина она придёт прямо в WhatsApp магазина.",
    bookAbout: "Украшение: {p}", waBook: "Здравствуйте, {name}! Хочу записаться на визит.\nИмя: {n}\nДень: {d}\nВремя: {t}\nТема: {s}\n{note}",
    fitCta: "Записаться на примерку", stepsLabel: "Четыре шага", ftrHoursH: "Часы работы",
    a11yContactNoPhone: "Столкнулись с трудностью? Мы поможем и исправим. Контакт по доступности: {contact}, в магазине или через форму записи на сайте. Отвечаем в течение 5 рабочих дней.",
  });
  Object.assign(STR.ar, {
    bookBtn: "حجز زيارة", bookTitle: "حجز زيارة للمتجر", bookLead: "اختاروا اليوم والوقت، ونحجز لكم موعدًا للاستشارة والقياس.",
    bookName: "الاسم", bookDate: "اليوم المفضل", bookTime: "الوقت", bookMorning: "صباحًا، 9:30–12:00", bookNoon: "ظهرًا، 12:00–16:00", bookEvening: "مساءً، 16:00–19:30",
    bookTopic: "موضوع الزيارة", bookT1: "خاتم خطوبة", bookT2: "خواتم زفاف", bookT3: "تصميم خاص", bookT4: "قطعة من المجموعة", bookT5: "تصليح أو تعديل مقاس",
    bookNote: "ملاحظة (اختياري)", bookSend: "إرسال الطلب", bookSendWa: "إرسال عبر واتساب", bookPrivacy: "تُستخدم بياناتكم لتنسيق الزيارة فقط.",
    bookDemo: "شكرًا! هذا موقع تجريبي، لذلك لم يُرسَل الطلب ولم يُحفظ. في موقع المتجر يصل الطلب مباشرة إلى واتساب المتجر.",
    bookAbout: "بخصوص: {p}", waBook: "مرحبًا {name}، أود حجز زيارة.\nالاسم: {n}\nاليوم: {d}\nالوقت: {t}\nالموضوع: {s}\n{note}",
    fitCta: "حجز موعد للقياس في المتجر", stepsLabel: "أربع خطوات", ftrHoursH: "ساعات العمل",
    a11yContactNoPhone: "واجهتم صعوبة؟ يسعدنا المساعدة والتصحيح. المسؤول عن الإتاحة: {contact}، في المتجر أو عبر نموذج حجز الزيارة في الموقع. نرد على الطلبات خلال 5 أيام عمل.",
  });

  const B = window.BRAND, LANGS = B.langs;
  const lang = document.documentElement.lang; // set by the inline script in <head>
  const LRI = "⁦", PDI = "⁩"; // keep phone numbers left-to-right inside RTL text

  function vars(extra) {
    const bt = B.text[lang] || B.text.he;
    return Object.assign({ name: bt.name, short: bt.short, address: bt.address, street: bt.street, city: bt.city,
      phone: LRI + B.phone + PDI, year: new Date().getFullYear(), contact: bt.a11yContact }, extra);
  }
  function t(key, extra) {
    const v = (B.text[lang] || {})[key] ?? STR[lang]?.[key] ?? STR.he[key] ?? key;
    if (Array.isArray(v)) return v;
    const all = vars(extra);
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (k in all ? all[k] : m));
  }
  // data-t="key" → textContent, data-th="key" → innerHTML (trusted strings only), data-ta="attr:key;attr:key"
  function apply(root = document) {
    root.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    root.querySelectorAll("[data-th]").forEach((el) => (el.innerHTML = t(el.dataset.th)));
    root.querySelectorAll("[data-ta]").forEach((el) => el.dataset.ta.split(";").forEach((p) => {
      const [a, k] = p.split(":"); el.setAttribute(a, t(k));
    }));
  }
  function set(l) {
    if (!LANGS.includes(l)) return;
    localStorage.setItem("siteLang", l);
    const u = new URL(location.href); u.searchParams.set("lang", l); location.replace(u);
  }
  const NATIVE = { he: "עברית", en: "English", ru: "Русский", ar: "العربية" };
  window.I18N = { lang, t, apply, set, langs: LANGS, native: NATIVE, rtl: lang === "he" || lang === "ar" };
})();
