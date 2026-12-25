import type { DomainId } from '../domain/domains'
import type { HousingType, SettlementType } from '../domain/filters'
import type { TrackId } from '../domain/tracks'

// All the Hebrew text in the interface, in one place.
// To add Arabic or English: copy this file to ar.ts / en.ts with the same keys, then pick the language in index.ts.
// The Record<...> types make TypeScript complain if a domain, track or type is missing a name.

const domains: Record<DomainId, { name: string; fullName: string }> = {
  community: { name: 'קהילה', fullName: 'קהילה וחיי קהילה' },
  education: { name: 'חינוך', fullName: 'חינוך ומצוינות' },
  housing: { name: 'דיור', fullName: 'דיור וזמינות קרקע' },
  nature: { name: 'טבע', fullName: 'טבע, נוף ושקט' },
  employment: { name: 'תעסוקה', fullName: 'תעסוקה ומוקדי עבודה' },
  health: { name: 'בריאות', fullName: 'בריאות ושירותים' },
  transport: { name: 'תחבורה', fullName: 'תחבורה ונגישות' },
  culture: { name: 'תרבות', fullName: 'תרבות, פנאי וספורט' },
}

// How each domain reads inside a sentence: "אתם מחפשים <phrase> ו<phrase>."
const domainPhrases: Record<DomainId, string> = {
  community: 'קהילה פעילה ומלכדת',
  education: 'מערכת חינוך חזקה',
  housing: 'דיור זמין ובמחיר נגיש',
  nature: 'טבע, נוף ושקט',
  employment: 'קרבה למקומות עבודה',
  health: 'שירותי בריאות נגישים',
  transport: 'תחבורה נוחה',
  culture: 'חיי תרבות ופנאי עשירים',
}

const tracks: Record<TrackId, { name: string; description: string }> = {
  family: { name: 'משפחה', description: 'מחפשים בית לכל המשפחה' },
  professional: { name: 'איש/אשת מקצוע', description: 'עוברים בעקבות עבודה או תחום עיסוק' },
  educator: { name: 'איש/אשת חינוך', description: 'מורים, גננות ואנשי צוות חינוכי' },
  returning: { name: 'תושבים חוזרים', description: 'חוזרים לגור בגליל המזרחי' },
}

const settlementTypes: Record<SettlementType, string> = {
  city: 'עיר',
  localCouncil: 'מועצה מקומית',
  community: 'יישוב קהילתי',
  moshav: 'מושב',
  kibbutz: 'קיבוץ',
}

const housingTypes: Record<HousingType, string> = {
  selfBuild: 'בנייה עצמית',
  apartment: 'דירה',
  rental: 'שכירות',
}

export const he = {
  appName: 'גוונים',
  appTitle: 'גוונים – מצפן המגורים של הגליל המזרחי',
  locale: 'he-IL', // for formatting dates and sorting names
  domains,
  domainPhrases,
  tracks,
  settlementTypes,
  housingTypes,

  layout: {
    skipToContent: 'דילוג לתוכן הראשי',
  },

  nav: {
    label: 'ניווט ראשי',
    questionnaire: 'השאלון',
    match: 'יישובים מתאימים',
    compare: 'השוואה',
    welcome: 'בקשת ליווי',
  },

  footer: {
    project: 'פרויקט בקורס טכנולוגיות אינטרנט מתקדמות, בראודה | בשיתוף אשכול גליל מזרחי ומיזם WELCOME',
    dataNote: 'הנתונים באתר הם להמחשה בלבד ואינם נתונים בפועל של הרשויות.',
    navLabel: 'ממשקים לרשויות ולצוות',
    pro: 'ממשק מקצועי',
    admin: 'ניהול נתונים',
  },

  home: {
    title: 'איפה תרגישו בבית בגליל המזרחי?',
    intro: 'ענו על שאלון קצר וגלו אילו יישובים מתאימים בדיוק למה שחשוב לכם. אין יישוב טוב ויישוב רע: יש התאמה.',
    whoAreYou: 'מי אתם?',
    domainsTitle: 'שמונה תחומי חיים, שמונה צבעים',
  },

  questionnaire: {
    stepOf: (step: number, total: number) => `שלב ${step} מתוך ${total}`,
    progressLabel: 'התקדמות בשאלון',
    intro: {
      title: 'בואו נכיר',
      subtitle: 'מי אתם, ומה חייב להיות במקום הבא שלכם?',
      track: 'מי אתם?',
      settlementTypes: 'סוג יישוב (אפשר לבחור כמה, או לא לבחור כלל)',
      housingTypes: 'סוג דיור',
    },
    importance: {
      title: 'מה חשוב לכם?',
      subtitle: 'הזיזו כל מחוון לפי כמה התחום חשוב לכם.',
      levels: ['כלל לא', 'מעט', 'בינוני', 'חשוב', 'קריטי'],
    },
    thresholds: {
      title: 'ספי חובה',
      subtitle: 'בתחומים שסימנתם כחשובים אפשר לקבוע ציון מינימלי. יישוב מתחת לסף לא יוצע לכם, ותראו למה.',
      toggle: 'סף חובה',
      minScore: (score: number) => `ציון מינימלי: ${score}`,
      sliderLabel: (domainName: string) => `ציון מינימלי: ${domainName}`,
      noneImportant: 'לא סימנתם אף תחום כחשוב. אפשר לחזור לשלב הקודם, או להמשיך בלי ספי חובה.',
    },
    back: 'הקודם',
    next: 'המשך',
    finish: 'הראו לי את הצבע שלנו',
    chooseTrackFirst: 'בחרו מי אתם כדי להמשיך.',
    privacyNote: 'בלי הרשמה. התשובות נשמרות רק בדפדפן הזה ולא נשלחות לשום מקום. אפשר למחוק אותן בכל רגע.',
    clearAnswers: 'מחיקת התשובות',
    clearConfirm: 'למחוק את כל התשובות ולהתחיל מחדש?',
  },

  familyColor: {
    title: 'הצבע שלכם',
    intro: 'זו טביעת הצבע שלכם: כל קשת היא תחום חיים, וככל שהקשת רחבה יותר, התחום חשוב לכם יותר.',
    notStartedTitle: 'עוד אין לכם צבע',
    notStarted: 'ענו על השאלון הקצר, ונראה לכם מה הצבע שלכם ואיפה הוא פוגש את המרחב.',
    startQuestionnaire: 'למילוי השאלון',
    description: (firstPhrase: string, secondPhrase: string) => `אתם מחפשים ${firstPhrase} ו${secondPhrase}.`,
    descriptionSingle: (phrase: string) => `אתם מחפשים בעיקר ${phrase}.`,
    balancedTitle: 'צבע מאוזן',
    balancedDescription: 'כל התחומים חשובים לכם באותה מידה: אתם מחפשים מקום מאוזן, בלי תחום אחד שבולט מעל האחרים.',
    allZeroNote: 'סימנתם את כל התחומים כ״כלל לא״, ולכן כולם נספרים באותה מידה.',
    sharesTitle: 'כמה משקל יש לכל תחום',
    percent: (value: number) => `${value}%`,
    answersTitle: 'מה בחרתם',
    track: 'מסלול',
    settlementTypes: 'סוג יישוב',
    housingTypes: 'סוג דיור',
    thresholds: 'ספי חובה',
    any: 'כל הסוגים',
    noThresholds: 'אין',
    thresholdItem: (domainName: string, score: number) => `${domainName}: ${score} ומעלה`,
    showMatches: 'לרשימת היישובים שמתאימים לכם',
    editAnswers: 'שינוי התשובות',
    requestSupport: 'רוצים ליווי אישי במעבר? בקשת ליווי מ-WELCOME',
  },

  dataNotice: {
    synthetic: 'נתוני הדגמה',
    syntheticExplanation:
      'שמות היישובים אמיתיים, אבל ההדגמה כוללת רק חלק מהיישובים והרשויות באשכול, והציונים בתחומים נוצרו באקראי לצורך הדגמה בלבד ואינם משקפים את המצב בפועל.',
    source: 'מקור',
    updated: 'עודכן',
  },

  loading: {
    settlements: 'טוענים את נתוני היישובים…',
    error: 'לא הצלחנו לטעון את נתוני היישובים. בדקו את החיבור לאינטרנט ונסו שוב.',
    retry: 'לנסות שוב',
    noData: 'כרגע אין נתוני יישובים זמינים. נסו שוב מאוחר יותר.',
  },

  match: {
    title: 'היישובים שמתאימים לכם',
    intro: 'הדירוג הזה אישי: הוא מחושב רק לפי מה שחשוב לכם. אין יישוב טוב ויישוב רע, יש התאמה.',
    notStartedTitle: 'עוד אין לנו מה להתאים',
    notStarted: 'ענו קודם על השאלון הקצר, ונראה לכם אילו יישובים מתאימים בדיוק לכם.',
    startQuestionnaire: 'למילוי השאלון',
    matchesTitle: (count: number) => (count === 1 ? 'יישוב אחד מתאים לכם' : `${count} יישובים מתאימים לכם`),
    noMatches: 'אף יישוב לא עבר את המסננים וספי החובה שבחרתם. נסו להוריד סף חובה או לבחור יותר סוגי יישובים.',
    editAnswers: 'שינוי התשובות',
    score: 'ציון התאמה',
    scoreOutOf: 'מתוך 100',
    reasonsLabel: 'למה כאן',
    reasonsHelp: 'ליד כל יישוב מופיעים התחומים שחשובים לכם שבהם הוא מעל הממוצע באשכול, עם הציון שלו והממוצע.',
    strengthDetail: (score: number, average: number) => `${score} (ממוצע ${average})`,
    noStrengths: 'אין תחום שחשוב לכם שבו היישוב מעל הממוצע באשכול',
    details: (name: string) => `פרטים על ${name}`,
    detailsShort: 'פרטים',
    compareToggle: 'להשוואה',
    compareToggleLabel: (name: string) => `הוספת ${name} להשוואה`,
    compareLink: (count: number, max: number) => `להשוואת היישובים שסימנתם (${count} מתוך ${max})`,
    compareHelp: (max: number) => `סמנו עד ${max} יישובים כדי להשוות ביניהם על תרשים אחד.`,
    balancedTitle: 'קודם ספרו לנו מה חשוב לכם',
    balancedText:
      'דירגתם את כל התחומים באותה מידה, ולכן אין לנו לפי מה להתאים: כל דירוג היה רק ממוצע כללי, וגוונים לא מציג טבלת דירוג כללית של יישובים.',
    setPriorities: 'לדירוג התחומים',
    balancedListTitle: (count: number) =>
      count === 1 ? 'יישוב אחד עובר את המסננים שבחרתם' : `${count} יישובים עוברים את המסננים שבחרתם, לפי סדר האלף־בית`,
    filteredTitle: (count: number) =>
      count === 1 ? 'יישוב אחד לא עבר את הסינון' : `${count} יישובים לא עברו את הסינון`,
    filteredIntro: 'היישובים האלה לא מוצגים בדירוג, וזו הסיבה:',
    reasonSettlementType: (type: string) => `סוג היישוב (${type}) לא נמצא בין הסוגים שבחרתם`,
    reasonHousingType: 'אין בו את סוג הדיור שבחרתם',
    reasonThreshold: (domainName: string, actual: number, required: number) =>
      `${domainName}: ${actual}, מתחת לסף החובה שלכם (${required})`,
  },

  settlement: {
    title: 'פרטי יישוב',
    pageTitle: (name: string) => `למה ${name}?`,
    notFoundTitle: 'היישוב לא נמצא',
    notFound: 'ייתכן שהקישור ישן, או שהיישוב לא נמצא בנתונים הנוכחיים.',
    backToList: 'חזרה לרשימת היישובים',
    yourScore: 'ציון ההתאמה שלכם',
    scoreOutOf: 'מתוך 100',
    filteredTitle: 'היישוב הזה לא עובר את המסננים שבחרתם:',
    whyHereTitle: 'למה כאן?',
    whyHereIntro: (name: string) => `התחומים שחשובים לכם שבהם ${name} מעל הממוצע באשכול:`,
    strengthItem: (score: number, average: number) => `${score} כאן, לעומת ממוצע של ${average} באשכול`,
    noStrengths: (name: string) => `אין תחום שחשוב לכם שבו ${name} מעל הממוצע באשכול.`,
    notStarted: 'ענו על השאלון הקצר כדי לראות את ציון ההתאמה שלכם ליישוב הזה, ולמה הוא מתאים לכם.',
    startQuestionnaire: 'למילוי השאלון',
    breakdownTitle: 'ממה מורכב הציון',
    breakdownIntro:
      'הציון הוא ממוצע משוקלל: הציון של היישוב בכל תחום כפול המשקל שנתתם לתחום. העמודה האחרונה מראה כמה נקודות כל תחום הוסיף לציון.',
    breakdownCaption: (name: string) => `פירוט ציון ההתאמה של ${name} לפי תחום`,
    profileTitle: (name: string) => `הציונים של ${name} לעומת הממוצע באשכול`,
    profileCaption: (name: string) => `הציונים של ${name} בכל תחום לעומת הממוצע באשכול`,
    columnDomain: 'תחום',
    columnWeight: 'המשקל שלכם',
    columnScore: 'ציון היישוב',
    columnAverage: 'ממוצע באשכול',
    columnPoints: 'נקודות בציון',
    total: 'סה״כ',
    roundingNote: 'המספרים בטבלה מעוגלים, ולכן הסכום שלהם עשוי להיות שונה מעט מהסה״כ ומהציון למעלה.',
    requestSupport: 'רוצים ליווי אישי במעבר? בקשת ליווי מ-WELCOME',
  },

  compare: {
    title: 'השוואת יישובים',
    intro: 'הפרופיל של המשפחה שלכם מול עד שלושה יישובים. ככל שצורת היישוב קרובה יותר לצורה שלכם, הוא מתאים יותר למה שחשוב לכם.',
    chooseTitle: 'אילו יישובים להשוות?',
    chooseHelp: (max: number) => `אפשר לבחור עד ${max} יישובים.`,
    full: (max: number) => `בחרתם ${max} יישובים. כדי להוסיף יישוב, הסירו קודם אחד אחר.`,
    nothingChosen: 'עוד לא בחרתם יישובים להשוואה. סמנו עד שלושה יישובים ברשימה למטה, או ברשימת היישובים המתאימים.',
    chartTitle: 'הפרופילים על תרשים אחד',
    chartLabel: 'תרשים רדאר: פרופיל ההעדפות של המשפחה מול היישובים שנבחרו',
    familySeries: 'מה שחשוב לכם',
    familyNote: 'הקו המקווקו הוא הצורה של מה שחשוב לכם: התחום החשוב ביותר מצויר ב-100, והאחרים ביחס אליו. זה לא ציון.',
    noProfileNote: 'עוד לא מילאתם את השאלון, ולכן מוצגים רק הציונים של היישובים. מלאו את השאלון כדי לראות גם את הפרופיל שלכם.',
    tableTitle: 'הציונים בטבלה',
    tableCaption: 'ציוני היישובים שנבחרו בכל תחום, לצד המשקל שנתתם לכל תחום',
    columnDomain: 'תחום',
    columnWeight: 'המשקל שלכם',
    matchRow: 'ציון ההתאמה שלכם',
    filteredMark: 'לא עובר את המסננים שלכם',
    remove: (name: string) => `הסרת ${name} מההשוואה`,
    backToMatches: 'לרשימת היישובים המתאימים',
    requestSupport: 'רוצים ליווי אישי במעבר? בקשת ליווי מ-WELCOME',
  },

  welcome: {
    title: 'בקשת ליווי מ-WELCOME',
    intro:
      'צוות WELCOME מלווה משפחות, אנשי מקצוע ואנשי חינוך שעוברים או חוזרים לגליל המזרחי. השאירו פרטים, והשיחה הראשונה תתחיל ממה שכבר גיליתם כאן.',
    prototypeNote: 'זהו אבטיפוס: הבקשה עוד לא נשלחת בפועל לצוות WELCOME.',
    fullName: 'שם מלא',
    phone: 'טלפון',
    phoneHint: 'לדוגמה: 050-1234567',
    email: 'אימייל (לא חובה)',
    contactTime: 'מתי נוח שנתקשר?',
    contactTimes: { morning: 'בבוקר', noon: 'בצהריים', evening: 'בערב' },
    sentTitle: 'מה יועבר לצוות WELCOME',
    sentContact: 'פרטי הקשר שתמלאו בטופס',
    sentTrack: (track: string) => `המסלול שבחרתם: ${track}`,
    sentColor: (domains: string) => `הצבע שלכם: ${domains}`,
    sentTop: (names: string) => `היישובים המובילים שלכם: ${names}`,
    sentReasons: 'הסיבות להתאמה ("למה כאן") בכל אחד מהם',
    sentNoProfile: 'עוד לא מילאתם את השאלון, ולכן יועברו רק פרטי הקשר.',
    consent: 'אני מסכים/ה שהפרטים והתוצאות שלמעלה יועברו לצוות WELCOME, לצורך ליווי אישי בלבד.',
    submit: 'שליחת בקשת ליווי',
    errorsTitle: 'כדי לשלוח, צריך לתקן:',
    errors: {
      fullName: 'נא לכתוב שם מלא.',
      phoneRequired: 'נא לכתוב מספר טלפון.',
      phoneInvalid: 'מספר הטלפון לא תקין. כתבו 9 או 10 ספרות שמתחילות ב-0.',
      emailInvalid: 'כתובת האימייל לא תקינה.',
      consent: 'בלי הסכמה מפורשת לא נעביר שום מידע. סמנו את תיבת ההסכמה כדי לשלוח.',
    },
    doneTitle: 'הבקשה התקבלה',
    doneSimulated:
      'באבטיפוס הזה הבקשה לא נשלחה בפועל ולא נשמרה בשום מקום. במערכת המלאה היא תעבור לצוות WELCOME, שיחזור אליכם בזמן שבחרתם.',
    backToMatches: 'חזרה ליישובים המתאימים',
  },

  placeholder: {
    inProgress: 'בבנייה',
  },

  pages: {
    pro: {
      title: 'ממשק מקצועי ולוח ביקושים',
      description:
        'לרשויות ולצוות WELCOME, עם התחברות: הדלקה וכיבוי של תחומים, השוואת יישוב לממוצע האשכולי, וגרפים של ביקוש מצרפי ואנונימי.',
    },
    admin: {
      title: 'ניהול נתונים',
      description:
        'עדכון מדדים וציונים לפי יישוב ותחום, טעינת קבצי נתונים, וניהול מקור ותאריך עדכון לכל שכבה. התאריך מוצג גם בממשק הציבורי.',
    },
  },

  notFound: {
    title: 'הדף לא נמצא',
    backHome: 'חזרה לדף הבית',
  },
}
