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
  domains,
  tracks,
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

  placeholder: {
    inProgress: 'בבנייה',
  },

  pages: {
    familyColor: {
      title: 'הצבע של המשפחה',
      description:
        'טביעת הצבע של המשפחה: קשתות שרוחב כל אחת מהן הוא משקל התחום, פס צבע פרופורציונלי, ותיאור לפי שני התחומים הבולטים (למשל ״קהילה + חינוך״).',
    },
    match: {
      title: 'מפת ההתאמה שלכם',
      description:
        'מפת משושים של האשכול הצבועה לפי ציון ההתאמה, ברמות תא, יישוב ומועצה, לצד רשימה מדורגת של היישובים. יישובים שסוננו מוצגים בנפרד עם סיבת הסינון.',
    },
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
