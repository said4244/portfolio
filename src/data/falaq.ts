// Copy for the Falaq app pages (support + privacy), NL and EN. Kept out of the templates so both
// pages and both languages share one structure. Facts must match the app; do not add promises here.
export type Lang = 'nl' | 'en';
export const EMAIL = 'said444b@gmail.com';

export const routes = {
  support: { nl: '/falaq/support', en: '/en/falaq/support' },
  privacy: { nl: '/falaq/privacy', en: '/en/falaq/privacy' },
} as const;

export const support = {
  nl: {
    metaTitle: 'Falaq ondersteuning',
    metaDescription: 'Hulp en contact voor Falaq, de gratis wekker die je wakker maakt voor Fajr. Veelgestelde vragen en e-mailadres.',
    title: 'Falaq ondersteuning',
    intro: 'Falaq is een gratis wekker die je wakker maakt voor Fajr en pas stopt als je echt wakker bent.',
    contactHeading: 'Contact',
    contactText: 'Heb je een vraag, een probleem of een idee voor de app? Stuur een e-mail naar',
    contactTextEnd: 'Vermeld je iPhone-model en iOS-versie als het om een probleem gaat.',
    button: 'Mail ons',
    faqHeading: 'Veelgestelde vragen',
    faq: [
      ['Mijn wekker ging niet af. Wat kan ik doen?', 'Controleer of Falaq toestemming heeft om wekkers te zetten. Die vraagt de app bij de eerste keer openen. Je kunt dit later aanpassen in de Instellingen-app van je iPhone, onder Falaq. Controleer ook of de wekker aan staat en op de juiste dagen is ingesteld.'],
      ['De gebedstijden wijken af van mijn moskee. Hoe kan dat?', "Falaq berekent de gebedstijden op je iPhone op basis van je locatie. Moskeeën gebruiken soms een andere rekenmethode of een eigen rooster. In de instellingen van Falaq kun je de rekenmethode voor Fajr en Isha kiezen (18°/17° of 12°/12°), en Shafi'i of Hanafi voor de Asr-tijd. Kies de methode die het best past bij jouw moskee."],
      ['Waarom vraagt Falaq om mijn locatie?', 'Alleen om de gebedstijden voor jouw plek te berekenen. Dat gebeurt volledig op je iPhone, ook zonder internet. Je locatie verlaat je telefoon nooit.'],
      ['Hoe stop ik de wekker?', 'Tik op "Start mission" en rond alle uitdagingen af die je voor die wekker hebt gekozen. Daarna stopt de wekker. Reageer je tijdens een uitdaging een tijdje niet, dan gaat de wekker weer af.'],
      ['Kan ik de uitdagingen aanpassen?', 'Ja. Per wekker kies je welke uitdagingen je wilt (rekenen of overtypen), in welke volgorde, hoeveel rondes en hoe moeilijk.'],
      ['Zit er muziek of reclame in de app?', 'Nee. Falaq gebruikt Koranrecitaties als wekkergeluid. Er zit geen muziek, geen instrumenten en geen reclame in de app.'],
      ['Wat kost Falaq?', 'Falaq is gratis, zonder reclame en zonder aankopen in de app.'],
      ['Hoe verwijder ik mijn gegevens?', 'Al je wekkers en instellingen staan alleen op je iPhone. Als je Falaq verwijdert, worden ze ook verwijderd. Wij hebben geen account of gegevens van je.'],
    ],
    privacyLink: 'Privacybeleid',
  },
  en: {
    metaTitle: 'Falaq support',
    metaDescription: 'Help and contact for Falaq, the free alarm clock that wakes you up for Fajr. Frequently asked questions and email address.',
    title: 'Falaq support',
    intro: 'Falaq is a free alarm clock that wakes you up for Fajr and only stops once you are truly awake.',
    contactHeading: 'Contact',
    contactText: 'Have a question, a problem or an idea for the app? Email',
    contactTextEnd: 'If you are reporting a problem, please include your iPhone model and iOS version.',
    button: 'Email us',
    faqHeading: 'Frequently asked questions',
    faq: [
      ["My alarm didn't go off. What can I do?", "Check that Falaq is allowed to set alarms. The app asks for this the first time you open it. You can change it later in your iPhone's Settings app, under Falaq. Also check that the alarm is switched on and set for the right days."],
      ['The prayer times differ from my mosque. Why?', "Falaq calculates prayer times on your iPhone based on your location. Mosques sometimes use a different calculation method or their own timetable. In Falaq's settings you can choose the calculation method for Fajr and Isha (18°/17° or 12°/12°), and Shafi'i or Hanafi for Asr. Pick the method that best matches your mosque."],
      ['Why does Falaq ask for my location?', 'Only to calculate the prayer times for where you are. This happens entirely on your iPhone, even without internet. Your location never leaves your phone.'],
      ['How do I stop the alarm?', 'Tap "Start mission" and complete all the missions you chose for that alarm. The alarm then stops. If you stop responding during a mission, the alarm rings again.'],
      ['Can I change the missions?', 'Yes. For each alarm you choose which missions you want (math or typing), in which order, how many rounds and how difficult.'],
      ['Does the app contain music or ads?', 'No. Falaq uses Quran recitations as alarm sounds. There is no music, no instruments and no advertising in the app.'],
      ['How much does Falaq cost?', 'Falaq is free, with no ads and no in-app purchases.'],
      ['How do I delete my data?', "All your alarms and settings are stored only on your iPhone. Deleting Falaq deletes them too. We don't have an account or any data from you."],
    ],
    privacyLink: 'Privacy policy',
  },
} as const;

export type Block = {
  h: string;
  p?: readonly string[];
  items?: readonly (readonly [string, string])[];
  list?: readonly string[];
  email?: true;
};

export const privacy: Record<Lang, { metaTitle: string; metaDescription: string; title: string; updated: string; supportLink: string; sections: readonly Block[] }> = {
  nl: {
    metaTitle: 'Falaq privacybeleid',
    metaDescription: 'Het privacybeleid van Falaq: de app verzamelt geen persoonsgegevens en alles blijft op je iPhone.',
    title: 'Falaq privacybeleid',
    updated: 'Laatst bijgewerkt: 2 december 2026',
    supportLink: 'Falaq ondersteuning',
    sections: [
      { h: 'Kort gezegd', p: ['Falaq verzamelt geen persoonsgegevens. Alles wat je in de app instelt, blijft op je iPhone.'] },
      { h: 'Wie zijn wij', p: [`Falaq is gemaakt door Said Alhazina in Nederland. Voor vragen over privacy kun je mailen naar ${EMAIL}.`] },
      { h: 'Welke gegevens gebruikt Falaq', items: [
        ['Locatie.', 'Falaq gebruikt je locatie om de gebedstijden voor jouw plek te berekenen. Die berekening gebeurt volledig op je iPhone. Je locatie wordt niet verstuurd, niet opgeslagen op een server en niet gedeeld met anderen. Je kunt locatietoegang altijd intrekken in de Instellingen-app van je iPhone.'],
        ['Wekkers en instellingen.', 'Je wekkers, uitdagingen en instellingen worden alleen op je iPhone opgeslagen. Als je Falaq verwijdert, worden deze gegevens ook verwijderd.'],
        ['Toestemming voor wekkers.', 'Falaq vraagt toestemming om wekkers te zetten, zodat je wekker afgaat als de app gesloten is. Deze toestemming wordt alleen daarvoor gebruikt.'],
      ] },
      { h: 'Wat Falaq niet doet', list: ['Geen account of inloggen', 'Geen analytics of tracking', 'Geen reclame', 'Geen aankopen in de app', 'Geen delen of verkopen van gegevens aan derden'] },
      { h: 'Crashrapporten van Apple', p: ['Als je in de instellingen van je iPhone hebt aangezet dat je analysegegevens deelt met app-ontwikkelaars, kan Apple anonieme crashrapporten met ons delen. Die bevatten geen gegevens waarmee je te herkennen bent. Je kunt dit altijd uitzetten in de Instellingen-app van je iPhone.'] },
      { h: 'Kinderen', p: ['Falaq verzamelt van niemand persoonsgegevens, dus ook niet van kinderen.'] },
      { h: 'Je rechten', p: [`Omdat wij geen persoonsgegevens van je hebben, is er niets om in te zien, aan te passen of te verwijderen. Heb je toch een vraag over je privacy, mail dan naar ${EMAIL}. Je hebt ook altijd het recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens.`] },
      { h: 'Wijzigingen', p: ['Als dit privacybeleid verandert, passen we deze pagina aan en wijzigen we de datum bovenaan.'] },
      { h: 'Contact', email: true },
    ],
  },
  en: {
    metaTitle: 'Falaq privacy policy',
    metaDescription: 'The Falaq privacy policy: the app does not collect any personal data and everything stays on your iPhone.',
    title: 'Falaq privacy policy',
    updated: 'Last updated: 2 December 2026',
    supportLink: 'Falaq support',
    sections: [
      { h: 'In short', p: ['Falaq does not collect any personal data. Everything you set up in the app stays on your iPhone.'] },
      { h: 'Who we are', p: [`Falaq is made by Said Alhazina in the Netherlands. For privacy questions, email ${EMAIL}.`] },
      { h: 'What data Falaq uses', items: [
        ['Location.', "Falaq uses your location to calculate the prayer times for where you are. This calculation happens entirely on your iPhone. Your location is not sent anywhere, not stored on a server and not shared with anyone. You can revoke location access at any time in your iPhone's Settings app."],
        ['Alarms and settings.', 'Your alarms, missions and settings are stored only on your iPhone. Deleting Falaq deletes this data too.'],
        ['Alarm permission.', 'Falaq asks for permission to set alarms, so your alarm rings when the app is closed. This permission is used for nothing else.'],
      ] },
      { h: 'What Falaq does not do', list: ['No account or login', 'No analytics or tracking', 'No advertising', 'No in-app purchases', 'No sharing or selling of data to third parties'] },
      { h: 'Crash reports from Apple', p: ["If you have chosen in your iPhone settings to share analytics with app developers, Apple may share anonymous crash reports with us. These don't contain information that identifies you. You can turn this off at any time in your iPhone's Settings app."] },
      { h: 'Children', p: ['Falaq does not collect personal data from anyone, including children.'] },
      { h: 'Your rights', p: [`Because we don't hold any personal data about you, there is nothing to access, correct or delete. If you still have a question about your privacy, email ${EMAIL}. You always have the right to file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).`] },
      { h: 'Changes', p: ['If this privacy policy changes, we will update this page and the date at the top.'] },
      { h: 'Contact', email: true },
    ],
  },
};
