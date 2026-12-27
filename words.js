// words.js — 20 concrete 2–4 letter Hebrew nouns covering all 22 letters + all 5 final forms (27/27 glyphs)

const FINAL_TO_BASE = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const BASE_TO_FINAL = { 'כ': 'ך', 'מ': 'ם', 'נ': 'ן', 'פ': 'ף', 'צ': 'ץ' };

const LETTER_INFO = {
  'א': { name: 'Alef', sound: 'vowel / silent' },
  'ב': { name: 'Bet / Vet', sound: 'b / v' },
  'ג': { name: 'Gimel', sound: 'g' },
  'ד': { name: 'Dalet', sound: 'd' },
  'ה': { name: 'He', sound: 'h' },
  'ו': { name: 'Vav', sound: 'v / o / u' },
  'ז': { name: 'Zayin', sound: 'z' },
  'ח': { name: 'Chet', sound: 'ch' },
  'ט': { name: 'Tet', sound: 't' },
  'י': { name: 'Yod', sound: 'y / i' },
  'כ': { name: 'Kaf / Chaf', sound: 'k / ch' },
  'ל': { name: 'Lamed', sound: 'l' },
  'מ': { name: 'Mem', sound: 'm' },
  'נ': { name: 'Nun', sound: 'n' },
  'ס': { name: 'Samech', sound: 's' },
  'ע': { name: 'Ayin', sound: 'vowel / silent' },
  'פ': { name: 'Pe / Fe', sound: 'p / f' },
  'צ': { name: 'Tsadi', sound: 'tz' },
  'ק': { name: 'Kuf', sound: 'k' },
  'ר': { name: 'Resh', sound: 'r' },
  'ש': { name: 'Shin / Sin', sound: 'sh / s' },
  'ת': { name: 'Tav', sound: 't' }
};

const GLYPH_NAME = {
  'א': 'Alef (vowel)',
  'ב': 'Bet / Vet (b / v)',
  'ג': 'Gimel (g)',
  'ד': 'Dalet (d)',
  'ה': 'He (h)',
  'ו': 'Vav (v / o / u)',
  'ז': 'Zayin (z)',
  'ח': 'Chet (ch)',
  'ט': 'Tet (t)',
  'י': 'Yod (y / i)',
  'כ': 'Kaf / Chaf (k / ch)',
  'ך': 'Final Chaf (ch — word end)',
  'ל': 'Lamed (l)',
  'מ': 'Mem (m)',
  'ם': 'Final Mem (m — word end)',
  'נ': 'Nun (n)',
  'ן': 'Final Nun (n — word end)',
  'ס': 'Samech (s)',
  'ע': 'Ayin (vowel)',
  'פ': 'Pe / Fe (p / f)',
  'ף': 'Final Fe (f — word end)',
  'צ': 'Tsadi (tz)',
  'ץ': 'Final Tsadi (tz — word end)',
  'ק': 'Kuf (k)',
  'ר': 'Resh (r)',
  'ש': 'Shin / Sin (sh / s)',
  'ת': 'Tav (t)'
};

// Curated phonetic + visual + final-form distractors for letter-by-letter challenges
const LETTER_CONFUSABLES = {
  'א': ['ע', 'ה', 'ו', 'י'],
  'ב': ['כ', 'ו', 'פ', 'ג'],
  'ג': ['נ', 'ז', 'ד', 'כ'],
  'ד': ['ר', 'ך', 'ת', 'ה'],
  'ה': ['ח', 'ת', 'א', 'ע'],
  'ו': ['ז', 'ן', 'י', 'ב'],
  'ז': ['ו', 'ן', 'ג', 'ס'],
  'ח': ['ה', 'ת', 'כ', 'ך'],
  'ט': ['ת', 'מ', 'ס', 'ד'],
  'י': ['ו', 'ז', 'ן', 'א'],
  'כ': ['ב', 'ק', 'ח', 'ך'],
  'ך': ['כ', 'ר', 'ד', 'ן', 'ח'],
  'ל': ['ך', 'ק', 'ר', 'נ'],
  'מ': ['ם', 'נ', 'ט', 'ס'],
  'ם': ['מ', 'ס', 'ו', 'ן'],
  'נ': ['ן', 'ג', 'כ', 'מ'],
  'ן': ['נ', 'ו', 'ז', 'ך'],
  'ס': ['ש', 'ם', 'ז', 'ט'],
  'ע': ['א', 'צ', 'ץ', 'ה'],
  'פ': ['ף', 'כ', 'ב', 'ט'],
  'ף': ['פ', 'ך', 'ץ', 'ן'],
  'צ': ['ץ', 'ע', 'ס', 'ז'],
  'ץ': ['צ', 'ף', 'ך', 'ע'],
  'ק': ['כ', 'ה', 'ר', 'פ'],
  'ר': ['ד', 'ך', 'ו', 'ל'],
  'ש': ['ס', 'ע', 'צ', 'ת'],
  'ת': ['ט', 'ח', 'ה', 'ד']
};

const WORDS = [
  {
    id: 'shemesh',
    hebrew: 'שמש',
    translit: 'shemesh',
    english: 'sun',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="22" fill="#FEF3C7"/>
      <g stroke="#D97706" stroke-width="3.5" stroke-linecap="round">
        <line x1="40" y1="8" x2="40" y2="16"/><line x1="40" y1="64" x2="40" y2="72"/>
        <line x1="8" y1="40" x2="16" y2="40"/><line x1="64" y1="40" x2="72" y2="40"/>
        <line x1="17.4" y1="17.4" x2="23" y2="23"/><line x1="57" y1="57" x2="62.6" y2="62.6"/>
        <line x1="62.6" y1="17.4" x2="57" y2="23"/><line x1="23" y1="57" x2="17.4" y2="62.6"/>
      </g>
      <circle cx="40" cy="40" r="16" fill="#F59E0B"/>
      <circle cx="35" cy="35" r="5" fill="#FDE68A" opacity="0.65"/>
    </svg>`
  },
  {
    id: 'yareach',
    hebrew: 'ירח',
    translit: "yare'ach",
    english: 'moon',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="30" fill="#2B2D42"/>
      <path d="M48 20 A22 22 0 1 0 48 60 A23 23 0 0 1 48 20 Z" fill="#FBBF24"/>
      <circle cx="53" cy="32" r="2" fill="#FEF3C7"/>
      <circle cx="58" cy="44" r="1.5" fill="#FEF3C7"/>
      <path d="M55 21 L56.5 24 L59.5 25.5 L56.5 27 L55 30 L53.5 27 L50.5 25.5 L53.5 24 Z" fill="#FDE68A"/>
    </svg>`
  },
  {
    id: 'kochav',
    hebrew: 'כוכב',
    translit: 'kochav',
    english: 'star',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="41" r="29" fill="#EEF2FF"/>
      <polygon points="40,11 48.2,28.2 67.2,30.8 53.3,44.1 56.8,63 40,54 23.2,63 26.7,44.1 12.8,30.8 31.8,28.2"
        fill="#FBBF24" stroke="#D97706" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="40,18 45,29.5 57,31.2 48,39.8 50.2,52 40,46.4" fill="#FDE68A" opacity="0.6"/>
    </svg>`
  },
  {
    id: 'etz',
    hebrew: 'עץ',
    translit: 'etz',
    english: 'tree',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="40" cy="67" rx="20" ry="4" fill="#D9E8CE"/>
      <path d="M35 66 L37 41 L43 41 L45 66 Z" fill="#8D5B4C"/>
      <circle cx="28" cy="36" r="13" fill="#4F772D"/>
      <circle cx="52" cy="36" r="13" fill="#4F772D"/>
      <circle cx="40" cy="25" r="15" fill="#65A30D"/>
      <circle cx="34" cy="23" r="4" fill="#A3E635" opacity="0.45"/>
    </svg>`
  },
  {
    id: 'perach',
    hebrew: 'פרח',
    translit: 'perach',
    english: 'flower',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 36 Q38 53 40 69" fill="none" stroke="#4F772D" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 56 Q53 48 56 56 Q49 63 40 58 Z" fill="#65A30D"/>
      <g fill="#D1495B">
        <circle cx="52" cy="30" r="8.5"/><circle cx="46" cy="40.4" r="8.5"/>
        <circle cx="34" cy="40.4" r="8.5"/><circle cx="28" cy="30" r="8.5"/>
        <circle cx="34" cy="19.6" r="8.5"/><circle cx="46" cy="19.6" r="8.5"/>
      </g>
      <circle cx="40" cy="30" r="8" fill="#FBBF24"/>
    </svg>`
  },
  {
    id: 'mayim',
    hebrew: 'מים',
    translit: 'mayim',
    english: 'water',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="40" cy="68" rx="22" ry="4.5" fill="none" stroke="#93C5FD" stroke-width="2.5"/>
      <path d="M40 12 C40 12 58 34 58 47 A18 18 0 1 1 22 47 C22 34 40 12 40 12 Z" fill="#3B82F6"/>
      <path d="M30 43 A11 11 0 0 0 35 55" fill="none" stroke="#EFF6FF" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'chatul',
    hebrew: 'חתול',
    translit: 'chatul',
    english: 'cat',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <polygon points="21,38 23,15 37,26" fill="#D97706"/>
      <polygon points="59,38 57,15 43,26" fill="#D97706"/>
      <polygon points="24,33 25.5,20 34,27" fill="#F9A8D4"/>
      <polygon points="56,33 54.5,20 46,27" fill="#F9A8D4"/>
      <circle cx="40" cy="44" r="20" fill="#F59E0B"/>
      <circle cx="33" cy="41" r="2.6" fill="#22223B"/><circle cx="47" cy="41" r="2.6" fill="#22223B"/>
      <polygon points="37.5,46.5 42.5,46.5 40,49.8" fill="#EC4899"/>
      <path d="M35 52 Q37.5 55 40 50.5 Q42.5 55 45 52" fill="none" stroke="#22223B" stroke-width="2" stroke-linecap="round"/>
      <g stroke="#78350F" stroke-width="1.6" stroke-linecap="round">
        <line x1="14" y1="45" x2="25" y2="47"/><line x1="14" y1="50" x2="25" y2="50"/>
        <line x1="55" y1="47" x2="66" y2="45"/><line x1="55" y1="50" x2="66" y2="50"/>
      </g>
    </svg>`
  },
  {
    id: 'kelev',
    hebrew: 'כלב',
    translit: 'kelev',
    english: 'dog',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="19" cy="42" rx="7" ry="15" transform="rotate(14 19 42)" fill="#78350F"/>
      <ellipse cx="61" cy="42" rx="7" ry="15" transform="rotate(-14 61 42)" fill="#78350F"/>
      <circle cx="40" cy="41" r="19" fill="#D4A373"/>
      <ellipse cx="40" cy="48" rx="11" ry="8" fill="#FAF3E0"/>
      <path d="M37 54 Q40 62 43 54 Z" fill="#F472B6"/>
      <circle cx="33" cy="37" r="2.6" fill="#22223B"/><circle cx="47" cy="37" r="2.6" fill="#22223B"/>
      <ellipse cx="40" cy="46" rx="4.2" ry="3" fill="#22223B"/>
      <path d="M35 52 Q40 56 45 52" fill="none" stroke="#22223B" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'dag',
    hebrew: 'דג',
    translit: 'dag',
    english: 'fish',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <polygon points="12,27 27,40 12,53 17,40" fill="#F59E0B"/>
      <path d="M35 27 Q43 17 50 27 Z" fill="#F59E0B"/>
      <ellipse cx="44" cy="40" rx="21" ry="14" fill="#2E7D6F"/>
      <path d="M50 28 Q45 40 50 52" fill="none" stroke="#A7F3D0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="56" cy="37" r="3.2" fill="#FFFFFF"/><circle cx="57" cy="37" r="1.8" fill="#22223B"/>
      <circle cx="68" cy="26" r="2.5" fill="#93C5FD"/><circle cx="64" cy="18" r="1.8" fill="#93C5FD"/>
    </svg>`
  },
  {
    id: 'tzav',
    hebrew: 'צב',
    translit: 'tzav',
    english: 'turtle',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="25" cy="56" rx="4.5" ry="6" fill="#65A30D"/>
      <ellipse cx="48" cy="56" rx="4.5" ry="6" fill="#65A30D"/>
      <polygon points="16,50 10,48 15,45" fill="#65A30D"/>
      <circle cx="62" cy="44" r="8" fill="#65A30D"/>
      <circle cx="65" cy="42" r="1.8" fill="#22223B"/>
      <path d="M16 51 A21 21 0 0 1 58 51 Z" fill="#4F772D"/>
      <path d="M24 50 A13 13 0 0 1 50 50" fill="none" stroke="#A3E635" stroke-width="2"/>
      <line x1="14" y1="51" x2="59" y2="51" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'anan',
    hebrew: 'ענן',
    translit: 'anan',
    english: 'cloud',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M23 53 H58 A10.5 10.5 0 0 0 58.5 32 A15 15 0 0 0 30.5 27.5 A12.5 12.5 0 0 0 23 53 Z"
        fill="#E0F2FE" stroke="#3B82F6" stroke-width="3" stroke-linejoin="round"/>
      <path d="M24 62 H46 M34 68 H54" stroke="#93C5FD" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'bayit',
    hebrew: 'בית',
    translit: 'bayit',
    english: 'house',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <rect x="50" y="17" width="7" height="15" rx="1" fill="#8D5B4C"/>
      <rect x="21" y="36" width="38" height="30" rx="2" fill="#FEF3C7" stroke="#92400E" stroke-width="2.2"/>
      <polygon points="14,38 40,15 66,38" fill="#D1495B" stroke="#9F1239" stroke-width="2" stroke-linejoin="round"/>
      <path d="M31 66 V51 A5 5 0 0 1 41 51 V66 Z" fill="#92400E"/>
      <rect x="46" y="45" width="9" height="9" rx="1.5" fill="#93C5FD" stroke="#92400E" stroke-width="1.8"/>
    </svg>`
  },
  {
    id: 'sefer',
    hebrew: 'ספר',
    translit: 'sefer',
    english: 'book',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <rect x="12" y="22" width="56" height="39" rx="4" fill="#3B6FD4"/>
      <path d="M16 24 Q28 21 40 25 V57 Q28 53 16 56 Z" fill="#FFFDF9"/>
      <path d="M64 24 Q52 21 40 25 V57 Q52 53 64 56 Z" fill="#F8F5EE"/>
      <line x1="40" y1="25" x2="40" y2="58" stroke="#CBD5E1" stroke-width="2"/>
      <g stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round">
        <line x1="21" y1="32" x2="35" y2="32"/><line x1="21" y1="39" x2="35" y2="39"/><line x1="21" y1="46" x2="33" y2="46"/>
        <line x1="45" y1="32" x2="59" y2="32"/><line x1="45" y1="39" x2="59" y2="39"/><line x1="45" y1="46" x2="57" y2="46"/>
      </g>
      <polygon points="38,57 42,57 43,69 40,66 37,69" fill="#D1495B"/>
    </svg>`
  },
  {
    id: 'lechem',
    hebrew: 'לחם',
    translit: 'lechem',
    english: 'bread',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M14 50 C14 28 27 21 40 21 C53 21 66 28 66 50 C66 56 61 59 54 59 H26 C19 59 14 56 14 50 Z"
        fill="#D97706" stroke="#92400E" stroke-width="2.4"/>
      <path d="M18 52 H62" stroke="#FBBF24" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
      <g stroke="#FEF3C7" stroke-width="3" stroke-linecap="round">
        <line x1="27" y1="34" x2="32" y2="27"/>
        <line x1="38" y1="33" x2="43" y2="26"/>
        <line x1="49" y1="34" x2="54" y2="27"/>
      </g>
    </svg>`
  },
  {
    id: 'esh',
    hebrew: 'אש',
    translit: 'esh',
    english: 'fire',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <line x1="22" y1="67" x2="58" y2="59" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
      <line x1="22" y1="59" x2="58" y2="67" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
      <path d="M41 11 C49 23 60 33 58 47 C56 58 48 62 40 62 C32 62 24 58 22 47 C20 34 29 29 31 21 C33 26 36 26 41 11 Z" fill="#D1495B"/>
      <path d="M40 24 C46 33 52 39 50 49 C49 56 44 60 40 60 C36 60 31 56 30 49 C28 40 35 34 40 24 Z" fill="#F59E0B"/>
      <path d="M40 38 C43 43 46 47 45 53 C44 57 42 59 40 59 C38 59 36 57 35 53 C34 47 37 43 40 38 Z" fill="#FEF08A"/>
    </svg>`
  },
  {
    id: 'har',
    hebrew: 'הר',
    translit: 'har',
    english: 'mountain',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="57" cy="22" r="8" fill="#FDE68A"/>
      <polygon points="36,64 56,28 73,64" fill="#64748B"/>
      <polygon points="56,28 49.5,40 54,38 56,41 59,38 62.5,40" fill="#F8FAFC"/>
      <polygon points="9,64 34,17 59,64" fill="#475569"/>
      <polygon points="34,17 25.5,33 30,30 34,34 38,30 42.5,33" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: 'keshet',
    hebrew: 'קשת',
    translit: 'keshet',
    english: 'rainbow',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <g fill="none" stroke-width="4.8" stroke-linecap="round">
        <path d="M14 54 A26 26 0 0 1 66 54" stroke="#D1495B"/>
        <path d="M19 54 A21 21 0 0 1 61 54" stroke="#F59E0B"/>
        <path d="M24 54 A16 16 0 0 1 56 54" stroke="#4F772D"/>
        <path d="M29 54 A11 11 0 0 1 51 54" stroke="#3B6FD4"/>
      </g>
      <circle cx="16" cy="56" r="6" fill="#E0F2FE"/><circle cx="23" cy="57" r="5.5" fill="#E0F2FE"/>
      <circle cx="57" cy="57" r="5.5" fill="#E0F2FE"/><circle cx="64" cy="56" r="6" fill="#E0F2FE"/>
    </svg>`
  },
  {
    id: 'melech',
    hebrew: 'מלך',
    translit: 'melech',
    english: 'king',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <polygon points="16,54 13,27 29,39 40,20 51,39 67,27 64,54"
        fill="#FBBF24" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="15" y="52" width="50" height="8" rx="3" fill="#D1495B" stroke="#9F1239" stroke-width="1.8"/>
      <circle cx="13" cy="25" r="3.2" fill="#D1495B"/>
      <circle cx="40" cy="18" r="3.6" fill="#3B6FD4"/>
      <circle cx="67" cy="25" r="3.2" fill="#2E7D6F"/>
      <polygon points="40,39 44,44 40,49 36,44" fill="#D1495B"/>
    </svg>`
  },
  {
    id: 'gezer',
    hebrew: 'גזר',
    translit: 'gezer',
    english: 'carrot',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="33" cy="19" rx="4" ry="9" transform="rotate(-24 33 19)" fill="#4F772D"/>
      <ellipse cx="47" cy="19" rx="4" ry="9" transform="rotate(24 47 19)" fill="#4F772D"/>
      <ellipse cx="40" cy="17" rx="4" ry="10" fill="#65A30D"/>
      <path d="M29 29 C29 24 51 24 51 29 L42.2 66 C41.2 69.5 38.8 69.5 37.8 66 Z" fill="#EA580C"/>
      <g stroke="#FDBA74" stroke-width="2.2" stroke-linecap="round">
        <line x1="33" y1="36" x2="41" y2="36"/>
        <line x1="39" y1="45" x2="46" y2="45"/>
        <line x1="36" y1="54" x2="42" y2="54"/>
      </g>
    </svg>`
  },
  {
    id: 'atalef',
    hebrew: 'עטלף',
    translit: 'atalef',
    english: 'bat',
    svg: `<svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 38 C30 23 15 24 7 37 C14 37 18 40 19 45 C24 42 28 43 30 48 C34 45 37 45 40 49 C43 45 46 45 50 48 C52 43 56 42 61 45 C62 40 66 37 73 37 C65 24 50 23 40 38 Z"
        fill="#5B4B8A" stroke="#3B2F63" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="32,33 34,20 39,30" fill="#5B4B8A"/>
      <polygon points="48,33 46,20 41,30" fill="#5B4B8A"/>
      <circle cx="40" cy="37" r="9" fill="#6D597A"/>
      <circle cx="36.8" cy="36" r="2" fill="#FDE68A"/><circle cx="43.2" cy="36" r="2" fill="#FDE68A"/>
      <polygon points="37,41 38.5,44 40,41" fill="#FFFFFF"/>
      <polygon points="40,41 41.5,44 43,41" fill="#FFFFFF"/>
    </svg>`
  }
];
