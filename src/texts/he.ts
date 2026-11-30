import type { DomainId } from '../domain/domains'
import type { HousingType, SettlementType } from '../domain/filters'
import type { CouncilType } from '../domain/settlements'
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

const councilTypes: Record<CouncilType, string> = {
  city: 'עירייה',
  localCouncil: 'מועצה מקומית',
  regionalCouncil: 'מועצה אזורית',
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
  councilTypes,
  settlementTypes,
  housingTypes,

  layout: {
    skipToContent: 'דלג לתוכן הראשי',
  },

  nav: {
    label: 'ניווט ראשי',
    questionnaire: 'השאלון',
    match: 'מפת התאמה',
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
      maxTravel: 'זמן נסיעה מרבי למקום העבודה',
      minutes: (minutes: number) => `עד ${minutes} דק׳`,
      anyTravel: 'לא משנה',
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
    maxTravel: 'זמן נסיעה לעבודה',
    thresholds: 'ספי חובה',
    any: 'כל הסוגים',
    anyTravel: 'לא משנה',
    minutes: (minutes: number) => `עד ${minutes} דק׳`,
    noThresholds: 'אין',
    thresholdItem: (domainName: string, score: number) => `${domainName}: ${score} ומעלה`,
    showMap: 'הראו לי איפה זה במפה',
    editAnswers: 'שינוי התשובות',
    requestSupport: 'רוצים ליווי אישי במעבר? בקשת ליווי מ-WELCOME',
  },

  dataNotice: {
    synthetic: 'נתוני הדגמה',
    syntheticExplanation: 'שמות היישובים אמיתיים, אבל הציונים בתחומים סינתטיים ואינם משקפים את המצב בפועל.',
    source: 'מקור',
    updated: 'עודכן',
  },

  loading: {
    settlements: 'טוענים את נתוני היישובים…',
    error: 'לא הצלחנו לטעון את נתוני היישובים. בדקו את החיבור לאינטרנט ונסו שוב.',
    retry: 'לנסות שוב',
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
    score: 'התאמה',
    rank: (rank: number) => `מקום ${rank}`,
    reasonsLabel: 'למה כאן',
    details: (name: string) => `פרטים על ${name}`,
    detailsShort: 'פרטים',
    travelNotApplied: 'שימו לב: זמן הנסיעה לעבודה עוד לא נכלל בחישוב, כי עדיין לא שאלנו איפה אתם עובדים.',
    filteredTitle: (count: number) =>
      count === 1 ? 'יישוב אחד לא עבר את הסינון' : `${count} יישובים לא עברו את הסינון`,
    filteredIntro: 'היישובים האלה לא מוצגים בדירוג, וזו הסיבה:',
    reasonSettlementType: (type: string) => `סוג היישוב (${type}) לא נמצא בין הסוגים שבחרתם`,
    reasonHousingType: 'אין בו את סוג הדיור שבחרתם',
    reasonThreshold: (domainName: string, actual: number, required: number) =>
      `${domainName}: ${actual}, מתחת לסף החובה שלכם (${required})`,
  },

  placeholder: {
    inProgress: 'בבנייה',
  },

  pages: {
    settlement: {
      title: 'למה כאן?',
      description:
        'פרטי היישוב: ציון ההתאמה, שלוש הסיבות העיקריות להתאמה לפי התחומים שתרמו הכי הרבה, ומקור ותאריך העדכון של הנתונים.',
      idLabel: 'מזהה יישוב:',
    },
    compare: {
      title: 'השוואת פרופילים',
      description: 'תרשים רדאר שמשווה את פרופיל ההעדפות של המשפחה לפרופילים של עד שלושה יישובים שנבחרו.',
    },
    welcome: {
      title: 'בקשת ליווי מ-WELCOME',
      description:
        'טופס לבקשת ליווי אישי. הפרופיל, האזורים המובילים וסיבות ההתאמה נשלחים לצוות WELCOME רק אחרי סימון הסכמה מפורשת.',
    },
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
