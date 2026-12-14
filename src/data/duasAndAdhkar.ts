import type { DuaItem, LocalizedText } from '../types';

export interface TasbihPhrase {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: LocalizedText;
  target: number;
}

export const TASBIH_PHRASES: TasbihPhrase[] = [
  { id: 'subhanallah', arabic: 'سُبْحَانَ اللَّهِ', transliteration: 'SubhanAllah', meaning: { en: 'Glory be to Allah', ro: 'Allah pak hai', hi: 'Allah paak hai', ar: 'سبحان الله', ur: 'اللہ پاک ہے' }, target: 33 },
  { id: 'alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', transliteration: 'Alhamdulillah', meaning: { en: 'All praise is due to Allah', ro: 'Tamam tareef Allah ke liye hai', hi: 'Saari tareef Allah ke liye hai', ar: 'الحمد لله', ur: 'تمام تعریفیں اللہ کے لیے ہیں' }, target: 33 },
  { id: 'allahuakbar', arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: { en: 'Allah is the Greatest', ro: 'Allah sab se bada hai', hi: 'Allah sabse bada hai', ar: 'الله أكبر', ur: 'اللہ سب سے بڑا ہے' }, target: 34 },
  { id: 'astaghfirullah', arabic: 'أَسْتَغْفِرُ اللَّهَ', transliteration: 'Astaghfirullah', meaning: { en: 'I seek forgiveness from Allah', ro: 'Main Allah se maafi maangti hun', hi: 'Main Allah se maafi maangti hoon', ar: 'أستغفر الله', ur: 'میں اللہ سے معافی مانگتی ہوں' }, target: 100 },
  { id: 'subhanallah_wabihamdihi', arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ', transliteration: 'SubhanAllahi wa bihamdihi, SubhanAllahil-Azim', meaning: { en: 'Glory and praise to Allah, Glory to Allah the Supreme', ro: 'Allah ki pakeezgi aur hamd ke sath, Azmat wala Allah', hi: 'Allah paak hai apni hamd ke saath, azeem Allah', ar: 'سبحان الله وبحمده سبحان الله العظيم', ur: 'اللہ پاک ہے اپنی حمد کے ساتھ، عظمت والا اللہ' }, target: 100 },
  { id: 'lailaha', arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ', transliteration: 'La ilaha illallah', meaning: { en: 'There is no deity worthy of worship except Allah', ro: 'Allah ke siwa koi ma‘bood nahi', hi: 'Allah ke siwa koi ma‘bood nahi', ar: 'لا إله إلا الله', ur: 'اللہ کے سوا کوئی معبود نہیں' }, target: 100 },
  { id: 'lahawla', arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', transliteration: 'La hawla wa la quwwata illa billah', meaning: { en: 'There is no power nor strength except through Allah', ro: 'Gunah se bachne aur neki ki taqat sirf Allah se hai', hi: 'Koi taqat aur quwwat nahi siwa Allah ke', ar: 'لا حول ولا قوة إلا بالله', ur: 'کوئی طاقت اور قوت نہیں مگر اللہ کے ساتھ' }, target: 100 },
  { id: 'hasbunallah', arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', transliteration: 'Hasbunallahu wa ni‘mal-Wakeel', meaning: { en: 'Allah is sufficient for us, the best Disposer of affairs', ro: 'Allah hamare liye kafi hai', hi: 'Allah humare liye kaafi hai', ar: 'حسبنا الله ونعم الوكيل', ur: 'اللہ ہمارے لیے کافی ہے' }, target: 40 },
  { id: 'yunus', arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', transliteration: 'La ilaha illa anta subhanaka inni kuntu minazh-zhalimin', meaning: { en: 'None is worthy of worship but You; Glory to You, I wronged myself', ro: 'Tere siwa koi ma‘bood nahi, tu pak hai', hi: 'Tere siwa koi ma‘bood nahi, tu paak hai', ar: 'لا إله إلا أنت سبحانك إني كنت من الظالمين', ur: 'تیرے سوا کوئی معبود نہیں تو پاک ہے' }, target: 40 },
  { id: 'salawat', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', transliteration: 'Allahumma salli ‘ala Muhammad', meaning: { en: 'O Allah, send blessings upon Muhammad ﷺ', ro: 'Aye Allah Muhammad ﷺ par durood bhej', hi: 'Aye Allah Muhammad ﷺ par durood bhej', ar: 'اللهم صل على محمد', ur: 'اے اللہ محمد ﷺ پر درود نازل فرما' }, target: 100 },
];

export const SAYYIDUL_ISTIGHFAR_SEGMENTS = [
  {
    arabic: 'اَللّٰهُمَّ أَنْتَ رَبِّيْ لَا إِلٰهَ إِلَّا أَنْتَ ،',
    translit: 'Allahumma Anta Rabbi la ilaha illa Anta,',
    en: 'O Allah, You are my Lord, none has the right to be worshipped except You,',
    ro: 'Aye Allah, Tu mera Rab hai, Tere siwa koi ibadat ke laiq nahi,',
  },
  {
    arabic: 'خَلَقْتَنِيْ وَأَنَا عَبْدُكَ ، وَأَنَا عَلَى عَهْدِكَ',
    translit: 'Khalaqtani wa ana ‘abduka, wa ana ‘ala ‘ahdika',
    en: 'You created me and I am Your servant, and I abide to Your covenant',
    ro: 'Tu ne mujhe paida kiya aur main Teri bandi hun, aur main Tere ahd par qayam hun',
  },
  {
    arabic: 'وَوَعْدِكَ مَا اسْتَطَعْتُ ،',
    translit: 'wa wa‘dika mastata‘tu,',
    en: 'and promise [to honour it] as best I can,',
    ro: 'aur apni taqat ke mutabiq Tere wa‘de par qayam hun,',
  },
  {
    arabic: 'أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ ،',
    translit: 'A‘udhu bika min sharri ma sana‘tu,',
    en: 'I take refuge in You from the evil of which I committed',
    ro: 'Main Teri panah maangti hun un cheezon ke shar se jo maine kiye',
  },
  {
    arabic: 'أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ ، وَأَبُوْءُ لَكَ بِذَنْبِيْ',
    translit: 'Abu’u laka bi-ni‘matika ‘alayya, wa abu’u laka bi-dhanbi',
    en: 'I acknowledge Your favour upon me and I acknowledge my sin,',
    ro: 'Main Teri ne‘maton ka iqrar karti hun aur apne gunah ka aitraf karti hun,',
  },
  {
    arabic: 'فَاغْفِرْ لِيْ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوْبَ إِلَّا أَنْتَ ،',
    translit: 'Faghfir li fa-innahu la yaghfirudh-dhunuba illa Anta',
    en: 'so forgive me, for verily none can forgive sins except You',
    ro: 'pas mujhe bakhsh de, beshak Tere siwa koi gunah nahi bakhsh sakta',
  },
];

export const SAYYIDUL_ISTIGHFAR_FULL = SAYYIDUL_ISTIGHFAR_SEGMENTS.map((s) => s.arabic).join(' ');

export interface AdhkarItem extends DuaItem {
  target: number;
  time: 'morning' | 'evening' | 'both';
}

export const ADHKAR_LIST: AdhkarItem[] = [
  {
    id: 'ayatul-kursi',
    time: 'both',
    target: 1,
    title: { en: 'Ayat al-Kursi', ro: 'Ayat al-Kursi', hi: 'Ayat al-Kursi', ar: 'آية الكرسي', ur: 'آیت الکرسی' },
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
    transliteration: 'Allahu la ilaha illa Huwal-Hayyul-Qayyum, la ta’khudhuhu sinatun wa la nawm...',
    meaning: { en: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence.', ro: 'Allah ke siwa koi ma‘bood nahi, woh hamesha zinda aur sab ko thaamne wala hai.', hi: 'Allah ke siwa koi ma‘bood nahi, woh hamesha zinda aur sabko thaamne wala hai.', ar: 'آية الحفظ والسكينة.', ur: 'اللہ کے سوا کوئی معبود نہیں وہ ہمیشہ زندہ اور قائم رکھنے والا ہے۔' },
    reference: 'Qur’an 2:255 · Hisn al-Muslim',
    ayahCode: '002255',
  },
  {
    id: 'three-quls',
    time: 'both',
    target: 3,
    title: { en: 'The Three Quls (Ikhlas, Falaq, Nas)', ro: 'Teeno Qul (3 martaba)', hi: 'Teeno Qul (3 baar)', ar: 'المعوذات الثلاث', ur: 'تینوں قل' },
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ • قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    transliteration: 'Qul huwallahu ahad · Qul a‘udhu bi-Rabbil-falaq · Qul a‘udhu bi-Rabbin-nas',
    meaning: { en: 'Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas three times each for complete protection.', ro: 'Hifazat ke liye teeno suratein 3-3 martaba padhein.', hi: 'Hifazat ke liye teeno surah 3-3 baar padhein.', ar: 'تُقرأ ثلاث مرات للتحصين.', ur: 'حفاظت کے لیے تینوں سورتیں تین تین مرتبہ پڑھیں۔' },
    reference: 'Sunan Abi Dawud 5082 · Hisn al-Muslim',
    ayahCode: '112001',
  },
  {
    id: 'asbahna',
    time: 'morning',
    target: 1,
    title: { en: 'Asbahna wa Asbahal-Mulk', ro: 'Subah ka Zikr (Asbahna)', hi: 'Subah ka Zikr', ar: 'أصبحنا وأصبح الملك لله', ur: 'صبح کا ذکر' },
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Asbahna wa asbahal-mulku lillahi wal-hamdu lillah',
    meaning: { en: 'We have reached the morning and at this very time all sovereignty belongs to Allah.', ro: 'Hum ne aur tamam badshahi ne Allah ke liye subah ki.', hi: 'Humne aur saari baadshahi ne Allah ke liye subah ki.', ar: 'أصبحنا وأصبح الملك لله.', ur: 'ہم نے اور تمام بادشاہی نے اللہ کے لیے صبح کی۔' },
    reference: 'Sahih Muslim 2723 · Hisn al-Muslim',
  },
  {
    id: 'amsayna',
    time: 'evening',
    target: 1,
    title: { en: 'Amsayna wa Amsal-Mulk', ro: 'Shaam ka Zikr (Amsayna)', hi: 'Shaam ka Zikr', ar: 'أمسينا وأمسى الملك لله', ur: 'شام کا ذکر' },
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Amsayna wa amsal-mulku lillahi wal-hamdu lillah',
    meaning: { en: 'We have reached the evening and at this very time all sovereignty belongs to Allah.', ro: 'Hum ne aur tamam badshahi ne Allah ke liye shaam ki.', hi: 'Humne aur saari baadshahi ne Allah ke liye shaam ki.', ar: 'أمسينا وأمسى الملك لله.', ur: 'ہم نے اور تمام بادشاہی نے اللہ کے لیے شام کی۔' },
    reference: 'Sahih Muslim 2723 · Hisn al-Muslim',
  },
  {
    id: 'bika-asbahna',
    time: 'morning',
    target: 1,
    title: { en: 'Allahumma Bika Asbahna', ro: 'Allahumma Bika Asbahna', hi: 'Allahumma Bika Asbahna', ar: 'اللهم بك أصبحنا', ur: 'اللھم بک أصبحنا' },
    arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    transliteration: 'Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilaykan-nushur',
    meaning: { en: 'O Allah, by Your leave we have reached the morning and evening, we live and die, and unto You is the resurrection.', ro: 'Aye Allah teri hi qudrat se subah o shaam karte hain aur tere hi paas laut kar jana hai.', hi: 'Aye Allah teri hi madad se hum subah-shaam karte hain aur tere hi paas lautna hai.', ar: 'دعاء الصباح.', ur: 'اے اللہ تیری ہی قدرت سے ہم صبح اور شام کرتے ہیں۔' },
    reference: 'Jami‘ at-Tirmidhi 3391 · Hisn al-Muslim',
  },
  {
    id: 'bika-amsayna',
    time: 'evening',
    target: 1,
    title: { en: 'Allahumma Bika Amsayna', ro: 'Allahumma Bika Amsayna', hi: 'Allahumma Bika Amsayna', ar: 'اللهم بك أمسينا', ur: 'اللھم بک أمسينا' },
    arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    transliteration: 'Allahumma bika amsayna wa bika asbahna wa bika nahya wa bika namutu wa ilaykal-maseer',
    meaning: { en: 'O Allah, by Your leave we enter the evening and morning, live and die, and unto You is the final return.', ro: 'Aye Allah tere hi sath hum shaam karte hain aur tere hi taraf lautna hai.', hi: 'Aye Allah tere hi saath shaam karte hain aur teri hi taraf lautna hai.', ar: 'دعاء المساء.', ur: 'اے اللہ تیرے ہی ساتھ ہم شام کرتے ہیں۔' },
    reference: 'Jami‘ at-Tirmidhi 3391 · Hisn al-Muslim',
  },
  {
    id: 'bismillah-la-yadurru',
    time: 'both',
    target: 3,
    title: { en: 'Protection from Harm', ro: 'Har Nuqsan se Hifazat', hi: 'Har Nuqsan se Hifazat', ar: 'بسم الله الذي لا يضر', ur: 'ہر نقصان سے حفاظت' },
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillahilladhi la yadurru ma‘asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami‘ul-‘Alim',
    meaning: { en: 'In the Name of Allah, with whose Name nothing on earth or in heaven can harm.', ro: 'Allah ke naam se jis ki barkat se zameen o aasman ki koi cheez nuqsan nahi pahuncha sakti.', hi: 'Allah ke naam se jiske naam ke saath koi cheez nuqsan nahi de sakti.', ar: 'تُقال ثلاث مرات.', ur: 'اللہ کے نام کے ساتھ جس کے نام کے ہوتے ہوئے کوئی چیز نقصان نہیں دیتی۔' },
    reference: 'Sunan Abi Dawud 5088 · Hisn al-Muslim',
  },
  {
    id: 'radheetu',
    time: 'both',
    target: 3,
    title: { en: 'Radheetu Billahi Rabba', ro: 'Allah se Razi hone ki Dua', hi: 'Radheetu Billahi Rabba', ar: 'رضيت بالله ربا', ur: 'رضیت باللہ ربا' },
    arabic: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration: 'Radheetu billahi Rabba, wa bil-Islami deena, wa bi-Muhammadin ﷺ Nabiyya',
    meaning: { en: 'I am pleased with Allah as my Lord, Islam as my religion, and Muhammad ﷺ as my Prophet.', ro: 'Main Allah ko Rab, Islam ko deen aur Muhammad ﷺ ko Nabi maan kar razi hun.', hi: 'Main Allah ko Rab, Islam ko deen aur Muhammad ﷺ ko Nabi maan kar raazi hoon.', ar: 'من قالها ثلاثاً كان حقاً على الله أن يرضيه.', ur: 'میں اللہ کے رب ہونے، اسلام کے دین ہونے اور محمد ﷺ کے نبی ہونے پر راضی ہوں۔' },
    reference: 'Musnad Ahmad 18967 · Hisn al-Muslim',
  },
  {
    id: 'audhu-kalimat',
    time: 'evening',
    target: 3,
    title: { en: 'Evening Refuge (A‘udhu bikalimatillah)', ro: 'Shaam ki Hifazat ki Dua', hi: 'Shaam ki Hifazat Dua', ar: 'أعوذ بكلمات الله التامات', ur: 'شام کی حفاظت کی دعا' },
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: 'A‘udhu bikalimatillahit-tammati min sharri ma khalaq',
    meaning: { en: 'I seek refuge in the perfect words of Allah from the evil of what He has created.', ro: 'Main Allah ke kamil kalimaat ki panah maangti hun har makhlooq ke shar se.', hi: 'Main Allah ke kaamil kalimaat ki panaah maangti hoon har shar se.', ar: 'تُقال ثلاث مرات مساءً.', ur: 'میں اللہ کے کامل کلمات کی پناہ مانگتی ہوں ہر مخلوق کے شر سے۔' },
    reference: 'Sahih Muslim 2709 · Hisn al-Muslim',
  },
  {
    id: 'subhanallah-100',
    time: 'both',
    target: 100,
    title: { en: 'SubhanAllahi wa Bihamdihi', ro: 'SubhanAllahi wa Bihamdihi (100×)', hi: 'SubhanAllahi wa Bihamdihi (100×)', ar: 'سبحان الله وبحمده', ur: 'سبحان اللہ وبحمدہ' },
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'SubhanAllahi wa bihamdihi',
    meaning: { en: 'Glory be to Allah and praise Him — sins forgiven even like foam of the sea.', ro: 'Allah pak hai aur usi ke liye tamam tareefein hain.', hi: 'Allah paak hai apni hamd ke saath.', ar: 'مئة مرة صباحاً ومساءً.', ur: 'اللہ پاک ہے اور اسی کے لیے تمام تعریفیں ہیں۔' },
    reference: 'Sahih al-Bukhari 6405 · Hisn al-Muslim',
  },
  {
    id: 'sayyidul-adhkar',
    time: 'both',
    target: 1,
    title: { en: 'Sayyidul Istighfar', ro: 'Sayyidul Istighfar', hi: 'Sayyidul Istighfar', ar: 'سيد الاستغفار', ur: 'سید الاستغفار' },
    arabic: SAYYIDUL_ISTIGHFAR_FULL,
    transliteration: 'Allahumma Anta Rabbi la ilaha illa Ant, khalaqtani wa ana ‘abduka...',
    meaning: { en: 'The master supplication for forgiveness taught by the Prophet ﷺ.', ro: 'Tauba aur maghfirat ki sab se afzal dua.', hi: 'Maafi ki sabse afzal dua.', ar: 'سيد الاستغفار.', ur: 'مغفرت کی سب سے افضل دعا۔' },
    reference: 'Sahih al-Bukhari 6306 · Hisn al-Muslim',
  },
];

export type MoodKey = 'anxious' | 'sad' | 'grateful' | 'guidance' | 'tired';

export const MOOD_DUAS: Array<{ key: MoodKey; label: LocalizedText; dua: DuaItem }> = [
  {
    key: 'anxious',
    label: { en: 'Anxious', ro: 'Bechain', hi: 'Anxious / Ghabrahat', ar: 'قلق', ur: 'پریشان' },
    dua: {
      id: 'mood-anxious',
      title: { en: 'Dua for Relief from Anxiety', ro: 'Bechaini aur Ghabrahat ki Dua', hi: 'Ghabrahat aur Anxiety ki Dua', ar: 'دعاء تفريج القلق', ur: 'پریشانی اور اضطراب کی دعا' },
      arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ',
      transliteration: 'Allahumma inni a‘udhu bika minal-hammi wal-hazan, wal-‘ajzi wal-kasal, wal-jubni wal-bukhl',
      meaning: { en: 'O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, cowardice and stinginess.', ro: 'Aye Allah main Teri panah maangti hun fiqr, gham, kamzori aur susti se.', hi: 'Aye Allah main Teri panaah maangti hoon anxiety, gham aur kamzori se.', ar: 'دعاء النجاة من الهم والحزن.', ur: 'اے اللہ میں تیری پناہ مانگتی ہوں غم اور پریشانی سے۔' },
      reference: 'Sahih al-Bukhari 6369',
    },
  },
  {
    key: 'sad',
    label: { en: 'Sad', ro: 'Udaas', hi: 'Sad / Udaas', ar: 'حزين', ur: 'اداس' },
    dua: {
      id: 'mood-sad',
      title: { en: 'Dua of Comfort for a Heavy Heart', ro: 'Bhari Dil ke liye Tasalli', hi: 'Heavy Heart ke liye Dua', ar: 'دعاء جبر الخاطر', ur: 'اداس دل کی تسلی کی دعا' },
      arabic: 'إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ',
      transliteration: 'Innama ashku baththi wa huzni ilallah',
      meaning: { en: 'I only complain of my suffering and my grief to Allah.', ro: 'Main apni pareshani aur gham ki faryad sirf Allah se karta hun.', hi: 'Main apna dard aur gham sirf Allah ke saamne rakhti hoon.', ar: 'دعاء يعقوب عليه السلام.', ur: 'میں اپنی پریشانی اور غم کی فریاد صرف اللہ سے کرتا ہوں۔' },
      reference: 'Qur’an 12:86 (Surah Yusuf)',
      ayahCode: '012086',
    },
  },
  {
    key: 'grateful',
    label: { en: 'Grateful', ro: 'Shukar Guzar', hi: 'Grateful / Shukar', ar: 'شاكر', ur: 'شکر گزار' },
    dua: {
      id: 'mood-grateful',
      title: { en: 'Dua of Deep Gratitude', ro: 'Shukar ki Dua', hi: 'Shukar ki Dua', ar: 'دعاء الشكر', ur: 'شکر گزاری کی دعا' },
      arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
      transliteration: 'Alhamdulillahilladhi bi-ni‘matihi tatimmus-salihat',
      meaning: { en: 'All praise is due to Allah, by whose favor good deeds are perfected.', ro: 'Tamam tareef Allah ke liye jis ke fazal se achay kaam poore hote hain.', hi: 'Saari tareef Allah ke liye jiski ne‘mat se acche kaam poore hote hain.', ar: 'الحمد لله الذي بنعمته تتم الصالحات.', ur: 'تمام تعریفیں اللہ کے لیے ہیں جس کی نعمت سے نیک کام مکمل ہوتے ہیں۔' },
      reference: 'Sunan Ibn Majah 3803',
    },
  },
  {
    key: 'guidance',
    label: { en: 'Seeking Guidance', ro: 'Hidayat Talab', hi: 'Guidance chahiye', ar: 'أطلب الهداية', ur: 'ہدایت کی طلب' },
    dua: {
      id: 'mood-guidance',
      title: { en: 'Dua for Steady Guidance', ro: 'Saabit Qadmi aur Hidayat ki Dua', hi: 'Hidayat aur Stability ki Dua', ar: 'دعاء الثبات والهداية', ur: 'ہدایت اور استقامت کی دعا' },
      arabic: 'اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي',
      transliteration: 'Allahummah-dini wa saddidni',
      meaning: { en: 'O Allah, guide me and keep me upright on the straight path.', ro: 'Aye Allah mujhe hidayat de aur seedhe raste par qayam rakh.', hi: 'Aye Allah mujhe hidayat de aur seedhe raaste par qayam rakh.', ar: 'اللهم اهدني وسددني.', ur: 'اے اللہ مجھے ہدایت دے اور سیدھی راہ پر قائم رکھ۔' },
      reference: 'Sahih Muslim 2725',
    },
  },
  {
    key: 'tired',
    label: { en: 'Tired', ro: 'Thaki Hui', hi: 'Tired / Thakan', ar: 'متعب', ur: 'تھکی ہوئی' },
    dua: {
      id: 'mood-tired',
      title: { en: 'Dua for Renewal & Strength', ro: 'Nayi Taqat aur Sukoon ki Dua', hi: 'Sukoon aur Taqat ki Dua', ar: 'دعاء القوة والعافية', ur: 'قوت اور عافیت کی دعا' },
      arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ',
      transliteration: 'Ya Hayyu Ya Qayyum, bi-rahmatika astagheeth, aslih li sha’ni kullahu wa la takilni ila nafsi tarfata ‘ayn',
      meaning: { en: 'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify all my affairs and do not leave me to myself even for the blink of an eye.', ro: 'Aye Hamesha Zinda aur Thaamne wale, Teri rehmat se madad maangti hun, mere tamam kaam sanwar de.', hi: 'Aye Hamesha Zinda, Teri rehmat se madad maangti hoon, mere saare kaam aasaan kar de.', ar: 'دعاء الكرب والهم.', ur: 'اے زندہ اور قائم رکھنے والے، تیری رحمت سے مدد مانگتی ہوں۔' },
      reference: 'Sunan an-Nasa’i (Al-Kubra) 10405',
    },
  },
];

export const RUQYAH_DUAS: DuaItem[] = [
  {
    id: 'ruqyah-1',
    title: { en: 'Seeking Cure from Pain & Heaviness', ro: 'Dard aur Bojh se Shifa', hi: 'Dard aur Relief ki Dua', ar: 'اللهم رب الناس أذهب البأس', ur: 'شفا کی دعا' },
    arabic: 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ',
    transliteration: 'Allahumma Rabban-nas adhhibil-ba’s, ishfi wa Antash-Shafi, la shifa’a illa shifa’uk',
    meaning: { en: 'O Allah, Lord of mankind, remove the hardship and heal; You are the Healer, and there is no healing except Yours.', ro: 'Aye logon ke Rab takleef door farma, shifa de, Tu hi shifa dene wala hai.', hi: 'Aye Rab takleef door kar, shifa de, Tu hi Shafi hai.', ar: 'رقية الشفاء.', ur: 'اے لوگوں کے رب تکلیف دور فرما، شفا عطا فرما۔' },
    reference: 'Sahih al-Bukhari 5675',
  },
  {
    id: 'ruqyah-2',
    title: { en: 'Calmness in Times of Distress', ro: 'Tangdasti aur Pareshani mein Dua', hi: 'Distress mein Relief ki Dua', ar: 'دعاء الكرب', ur: 'کرب کی دعا' },
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ',
    transliteration: 'La ilaha illallahul-‘Azimul-Halim, la ilaha illallahu Rabbul-‘Arshil-‘Azim',
    meaning: { en: 'There is no deity except Allah, the Magnificent, the Forbearing; Lord of the Mighty Throne.', ro: 'Allah ke siwa koi ma‘bood nahi jo Azmat wala aur Burdbar hai.', hi: 'Allah ke siwa koi ma‘bood nahi, woh azeem aur narm hai.', ar: 'لا إله إلا الله العظيم الحليم.', ur: 'اللہ کے سوا کوئی معبود نہیں جو عظمت والا اور بردبار ہے۔' },
    reference: 'Sahih al-Bukhari 6346',
  },
  {
    id: 'ruqyah-3',
    title: { en: 'Opening the Chest (Musa AS)', ro: 'Dil ki Kushadgi ki Dua', hi: 'Dil kholne ki Dua', ar: 'رب اشرح لي صدري', ur: 'شرح صدر کی دعا' },
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    transliteration: 'Rabbish-rah li sadri wa yassir li amri',
    meaning: { en: 'My Lord, expand for me my chest and ease for me my task.', ro: 'Aye mere Rab mera seena khol de aur mera kaam aasan farma.', hi: 'Aye mere Rab mera seena khol de aur mera kaam aasaan kar de.', ar: 'سورة طه ٢٥-٢٦.', ur: 'اے میرے رب میرا سینہ کھول دے اور میرا کام آسان فرما۔' },
    reference: 'Qur’an 20:25–26',
    ayahCode: '020025',
  },
  {
    id: 'ruqyah-4',
    title: { en: 'Protection from Night Fear & Anxiety', ro: 'Raat ke Darr se Panah', hi: 'Raat ke Darr se Hifazat', ar: 'أعوذ بكلمات الله التامات', ur: 'رات کے خوف سے پناہ' },
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ',
    transliteration: 'A‘udhu bikalimatillahit-tammati min ghadabihi wa ‘iqabihi wa sharri ‘ibadihi',
    meaning: { en: 'I seek refuge in Allah’s perfect words from His anger, punishment, and the evil of His servants.', ro: 'Main Allah ke kamil kalimaat ki panah maangti hun har shar se.', hi: 'Main Allah ke kaamil kalimaat ki panaah maangti hoon.', ar: 'دعاء الأرق والقلق.', ur: 'میں اللہ کے کامل کلمات کی پناہ مانگتی ہوں۔' },
    reference: 'Jami‘ at-Tirmidhi 3528',
  },
];

export const DAILY_DUAS: DuaItem[] = [
  { id: 'd-wake', title: { en: 'Upon Waking Up', ro: 'Neend se Uthne ki Dua', hi: 'Uthne ki Dua', ar: 'دعاء الاستيقاظ', ur: 'نیند سے بیدار ہونے کی دعا' }, arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', transliteration: 'Alhamdulillahilladhi ahyana ba‘da ma amatana wa ilayhin-nushur', meaning: { en: 'All praise is due to Allah who gave us life after death, and unto Him is the resurrection.', ro: 'Tamam tareef Allah ke liye jis ne hamein neend ke baad zindagi di.', hi: 'Saari tareef Allah ke liye jisne humein dobara jagaya.', ar: 'دعاء الاستيقاظ من النوم.', ur: 'تمام تعریفیں اللہ کے لیے جس نے ہمیں بیدار کیا۔' }, reference: 'Sahih al-Bukhari 6312' },
  { id: 'd-eat', title: { en: 'Before Eating', ro: 'Khane se Pehle', hi: 'Khane se Pehle', ar: 'قبل الطعام', ur: 'کھانے سے پہلے' }, arabic: 'بِسْمِ اللَّهِ وَعَلَىٰ بَرَكَةِ اللَّهِ', transliteration: 'Bismillahi wa ‘ala barakatillah', meaning: { en: 'In the name of Allah and upon the blessings of Allah.', ro: 'Allah ke naam se aur Allah ki barkat par.', hi: 'Allah ke naam se aur uski barkat ke saath.', ar: 'التسمية قبل الأكل.', ur: 'اللہ کے نام سے اور اللہ کی برکت پر۔' }, reference: 'Sahih al-Bukhari 5376' },
  { id: 'd-leave', title: { en: 'Leaving Home', ro: 'Ghar se Nikalne ki Dua', hi: 'Ghar se Nikalne ki Dua', ar: 'دعاء الخروج من المنزل', ur: 'گھر سے نکلنے کی دعا' }, arabic: 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', transliteration: 'Bismillahi tawakkaltu ‘alallah, wa la hawla wa la quwwata illa billah', meaning: { en: 'In the name of Allah, I place my trust in Allah; there is no power except through Allah.', ro: 'Allah ke naam se maine Allah par bharosa kiya.', hi: 'Allah ke naam se maine Allah par bharosa kiya.', ar: 'التوكل عند الخروج.', ur: 'اللہ کے نام سے میں نے اللہ پر بھروسہ کیا۔' }, reference: 'Sunan Abi Dawud 5095' },
  { id: 'd-sleep', title: { en: 'Before Sleeping', ro: 'Sone ki Dua', hi: 'Sone se Pehle', ar: 'دعاء النوم', ur: 'سونے کی دعا' }, arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', transliteration: 'Bismika Allahumma amutu wa ahya', meaning: { en: 'In Your name, O Allah, I die and I live.', ro: 'Aye Allah Tere naam se marti aur jeeti hun.', hi: 'Aye Allah Tere naam se soti aur uthti hoon.', ar: 'باسمك اللهم أموت وأحيا.', ur: 'اے اللہ تیرے نام کے ساتھ میں مرتی اور جیتی ہوں۔' }, reference: 'Sahih al-Bukhari 6324' },
  { id: 'd-parents', title: { en: 'For Parents', ro: 'Walidain ke liye Dua', hi: 'Parents ke liye Dua', ar: 'دعاء للوالدين', ur: 'والدین کے لیے دعا' }, arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', transliteration: 'Rabbir-hamhuma kama rabbayani sagheera', meaning: { en: 'My Lord, have mercy upon them as they brought me up when I was small.', ro: 'Aye mere Rab un dono par reham farma jaisa unhon ne mujhe bachpan mein pala.', hi: 'Aye mere Rab un par reham farma jaise unhone mujhe bachpan mein pala.', ar: 'الإسراء ٢٤.', ur: 'اے میرے رب ان پر رحم فرما جیسا انہوں نے مجھے بچپن میں پالا۔' }, reference: 'Qur’an 17:24', ayahCode: '017024' },
  { id: 'd-bothworlds', title: { en: 'Good in Both Worlds', ro: 'Dunya o Akhirat ki Bhalai', hi: 'Dono Jahan ki Bhalai', ar: 'ربنا آتنا في الدنيا حسنة', ur: 'دنیا و آخرت کی بھلائی' }, arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar', meaning: { en: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the Fire.', ro: 'Aye hamare Rab hamein dunya aur akhirat mein bhalai de aur aag ke azaab se bacha.', hi: 'Aye Rab humein dunya aur akhirat mein bhalai de.', ar: 'البقرة ٢٠١.', ur: 'اے ہمارے رب ہمیں دنیا اور آخرت میں بھلائی عطا فرما۔' }, reference: 'Qur’an 2:201', ayahCode: '002201' },
  { id: 'd-steady', title: { en: 'Steadfast Heart', ro: 'Dil ki Saabit Qadmi', hi: 'Dil ki Stability ki Dua', ar: 'يا مقلب القلوب', ur: 'ثابت قدمی کی دعا' }, arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ', transliteration: 'Ya Muqallibal-qulub thabbit qalbi ‘ala deenik', meaning: { en: 'O Turner of the hearts, keep my heart firm upon Your religion.', ro: 'Aye dilon ko pherne wale, mere dil ko apne deen par qayam rakh.', hi: 'Aye dilon ko pherne wale, mera dil apne deen par mazboot rakh.', ar: 'دعاء الثبات.', ur: 'اے دلوں کو پھیرنے والے، میرے دل کو اپنے دین پر ثابت رکھ۔' }, reference: 'Jami‘ at-Tirmidhi 2140' },
];

export const PROPHETS_DUAS: DuaItem[] = [
  { id: 'p-adam', title: { en: 'Adam & Hawwa (AS)', ro: 'Adam o Hawwa (AS)', hi: 'Adam & Hawwa (AS)', ar: 'آدم وحواء عليهما السلام', ur: 'آدم و حوا علیہما السلام' }, arabic: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ', transliteration: 'Rabbana zhalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin', meaning: { en: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.', ro: 'Aye hamare Rab hum ne apni jaanon par zulm kiya, agar Tu na bakhshe to hum nuqsan walon mein honge.', hi: 'Aye Rab humne khud par zulm kiya, humein bakhsh de aur reham farma.', ar: 'الأعراف ٢٣.', ur: 'اے ہمارے رب ہم نے اپنی جانوں پر ظلم کیا۔' }, reference: 'Qur’an 7:23', ayahCode: '007023' },
  { id: 'p-nuh', title: { en: 'Nuh (AS)', ro: 'Nuh (AS)', hi: 'Nuh (AS)', ar: 'نوح عليه السلام', ur: 'نوح علیہ السلام' }, arabic: 'رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا', transliteration: 'Rabbigh-fir li wa li-walidayya wa liman dakhala baytiya mu’mina', meaning: { en: 'My Lord, forgive me and my parents and whoever enters my house as a believer.', ro: 'Aye mere Rab mujhe, mere walidain ko aur mere ghar aane wale mominon ko bakhsh de.', hi: 'Aye Rab mujhe, mere parents aur sabhi mominon ko maaf kar.', ar: 'نوح ٢٨.', ur: 'اے میرے رب مجھے اور میرے والدین کو بخش دے۔' }, reference: 'Qur’an 71:28', ayahCode: '071028' },
  { id: 'p-ibrahim', title: { en: 'Ibrahim (AS)', ro: 'Ibrahim (AS)', hi: 'Ibrahim (AS)', ar: 'إبراهيم عليه السلام', ur: 'ابراہیم علیہ السلام' }, arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ', transliteration: 'Rabbij-‘alni muqimas-salati wa min dhurriyyati Rabbana wa taqabbal du‘a', meaning: { en: 'My Lord, make me an establisher of prayer, and many from my descendants. Our Lord, and accept my supplication.', ro: 'Aye mere Rab mujhe aur meri aulad ko namaz qayam karne wala bana.', hi: 'Aye Rab mujhe aur meri aulad ko namaz ka paband bana.', ar: 'إبراهيم ٤٠.', ur: 'اے میرے رب مجھے اور میری اولاد کو نماز قائم کرنے والا بنا۔' }, reference: 'Qur’an 14:40', ayahCode: '014040' },
  { id: 'p-yusuf', title: { en: 'Yusuf (AS)', ro: 'Yusuf (AS)', hi: 'Yusuf (AS)', ar: 'يوسف عليه السلام', ur: 'یوسف علیہ السلام' }, arabic: 'تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ', transliteration: 'Tawaffani musliman wa alhiqni bis-salihin', meaning: { en: 'Cause me to die as a Muslim and join me with the righteous.', ro: 'Mujhe Islam par maut de aur nekon ke sath mila de.', hi: 'Mujhe Muslim halat mein wafaat de aur nekon se mila.', ar: 'يوسف ١٠١.', ur: 'مجھے مسلمان ہونے کی حالت میں وفات دے اور نیک لوگوں سے ملا۔' }, reference: 'Qur’an 12:101', ayahCode: '012101' },
  { id: 'p-ayyub', title: { en: 'Ayyub (AS)', ro: 'Ayyub (AS)', hi: 'Ayyub (AS)', ar: 'أيوب عليه السلام', ur: 'ایوب علیہ السلام' }, arabic: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ', transliteration: 'Anni massaniyad-durru wa Anta Arhamur-rahimin', meaning: { en: 'Indeed, adversity has touched me, and You are the Most Merciful of the merciful.', ro: 'Mujhe takleef pahunchi hai aur Tu sab se zyada reham karne wala hai.', hi: 'Mujhe takleef lagi hai aur Tu sabse zyada reham wala hai.', ar: 'الأنبياء ٨٣.', ur: 'مجھے تکلیف پہنچی ہے اور تو سب سے بڑھ کر رحم کرنے والا ہے۔' }, reference: 'Qur’an 21:83', ayahCode: '021083' },
  { id: 'p-yunus', title: { en: 'Yunus (AS)', ro: 'Yunus (AS)', hi: 'Yunus (AS)', ar: 'يونس عليه السلام', ur: 'یونس علیہ السلام' }, arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', transliteration: 'La ilaha illa Anta subhanaka inni kuntu minazh-zhalimin', meaning: { en: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.', ro: 'Tere siwa koi ma‘bood nahi, tu pak hai, main hi ghalti par tha.', hi: 'Tere siwa koi ma‘bood nahi, tu paak hai.', ar: 'الأنبياء ٨٧.', ur: 'تیرے سوا کوئی معبود نہیں تو پاک ہے۔' }, reference: 'Qur’an 21:87', ayahCode: '021087' },
  { id: 'p-musa-1', title: { en: 'Musa (AS) — Ease', ro: 'Musa (AS) — Aasani', hi: 'Musa (AS) — Ease', ar: 'موسى عليه السلام', ur: 'موسیٰ علیہ السلام' }, arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', transliteration: 'Rabbish-rah li sadri wa yassir li amri', meaning: { en: 'My Lord, expand for me my chest and ease for me my task.', ro: 'Aye Rab mera seena khol de aur mera kaam aasan kar de.', hi: 'Aye Rab mera seena khol de aur kaam aasaan kar.', ar: 'طه ٢٥-٢٦.', ur: 'اے رب میرا سینہ کھول دے اور میرا کام آسان کر دے۔' }, reference: 'Qur’an 20:25–26', ayahCode: '020025' },
  { id: 'p-musa-2', title: { en: 'Musa (AS) — Need', ro: 'Musa (AS) — Barkat', hi: 'Musa (AS) — Khair', ar: 'موسى عليه السلام', ur: 'موسیٰ علیہ السلام' }, arabic: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', transliteration: 'Rabbi inni lima anzalta ilayya min khayrin faqeer', meaning: { en: 'My Lord, indeed I am in need of whatever good You send down to me.', ro: 'Aye Rab jo bhalai Tu utare main us ka mohtaj hun.', hi: 'Aye Rab jo bhi khair Tu bheje main uska mohtaj hoon.', ar: 'القصص ٢٤.', ur: 'اے رب جو بھلائی تو اتارے میں اس کا محتاج ہوں۔' }, reference: 'Qur’an 28:24', ayahCode: '028024' },
  { id: 'p-zakariya', title: { en: 'Zakariya (AS)', ro: 'Zakariya (AS)', hi: 'Zakariya (AS)', ar: 'زكريا عليه السلام', ur: 'زکریا علیہ السلام' }, arabic: 'رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ', transliteration: 'Rabbi la tadharni fardan wa Anta khayrul-warithin', meaning: { en: 'My Lord, do not leave me alone, while You are the best of inheritors.', ro: 'Aye mere Rab mujhe akela na chhod aur Tu behtareen waris hai.', hi: 'Aye Rab mujhe akela na chhod.', ar: 'الأنبياء ٨٩.', ur: 'اے میرے رب مجھے تنہا نہ چھوڑ۔' }, reference: 'Qur’an 21:89', ayahCode: '021089' },
  { id: 'p-sulayman', title: { en: 'Sulayman (AS)', ro: 'Sulayman (AS)', hi: 'Sulayman (AS)', ar: 'سليمان عليه السلام', ur: 'سلیمان علیہ السلام' }, arabic: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ', transliteration: 'Rabbi awzi‘ni an ashkura ni‘matakallati an‘amta ‘alayya', meaning: { en: 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me.', ro: 'Aye Rab mujhe taufeeq de ke main Teri ne‘mat ka shukar ada karun.', hi: 'Aye Rab mujhe apni ne‘mat ka shukar karne ki taufeeq de.', ar: 'النمل ١٩.', ur: 'اے رب مجھے توفیق دے کہ تیری نعمت کا شکر ادا کروں۔' }, reference: 'Qur’an 27:19', ayahCode: '027019' },
  { id: 'p-muhammad', title: { en: 'Muhammad ﷺ', ro: 'Muhammad ﷺ', hi: 'Muhammad ﷺ', ar: 'محمد ﷺ', ur: 'محمد ﷺ' }, arabic: 'رَّبِّ زِدْنِي عِلْمًا', transliteration: 'Rabbi zidni ‘ilma', meaning: { en: 'My Lord, increase me in knowledge.', ro: 'Aye mere Rab mere ilm mein izafa farma.', hi: 'Aye mere Rab mere ilm mein izafa kar.', ar: 'طه ١١٤.', ur: 'اے میرے رب میرے علم میں اضافہ فرما۔' }, reference: 'Qur’an 20:114', ayahCode: '020114' },
];

export const RABBANA_DUAS: DuaItem[] = [
  ['002127', 'forgiveness', 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ', 'Rabbana taqabbal minna innaka Antas-Sami‘ul-‘Alim', 'Our Lord, accept this from us; You are the Hearing, the Knowing.', '2:127'],
  ['002128', 'guidance', 'رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ', 'Rabbana waj‘alna muslimayni laka', 'Our Lord, make us Muslims in submission to You.', '2:128'],
  ['002201', 'mercy', 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar', 'Our Lord, grant us good in both worlds and shield us from the Fire.', '2:201'],
  ['002250', 'protection', 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا', 'Rabbana afrigh ‘alayna sabran wa thabbit aqdamana', 'Our Lord, pour upon us patience and make our feet firm.', '2:250'],
  ['002286', 'forgiveness', 'رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا', 'Rabbana la tu’akhidhna in nasina aw akhta’na', 'Our Lord, do not impose blame upon us if we forget or err.', '2:286'],
  ['002286', 'mercy', 'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا', 'Rabbana wa la tuhammilna ma la taqata lana bih, wa‘fu ‘anna waghfir lana warhamna', 'Our Lord, do not burden us beyond what we can bear; pardon and forgive us.', '2:286'],
  ['003008', 'guidance', 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً', 'Rabbana la tuzigh qulubana ba‘da idh hadaytana wa hab lana min ladunka rahmah', 'Our Lord, let not our hearts deviate after You have guided us.', '3:8'],
  ['003009', 'guidance', 'رَبَّنَا إِنَّكَ جَامِعُ النَّاسِ لِيَوْمٍ لَّا رَيْبَ فِيهِ', 'Rabbana innaka jami‘un-nasi li-yawmin la rayba fih', 'Our Lord, surely You will gather the people for a Day of no doubt.', '3:9'],
  ['003016', 'forgiveness', 'رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ', 'Rabbana innana amanna faghfir lana dhunubana wa qina ‘adhaban-nar', 'Our Lord, we have believed, so forgive our sins and protect us from the Fire.', '3:16'],
  ['003053', 'guidance', 'رَبَّنَا آمَنَّا بِمَا أَنزَلْتَ وَاتَّبَعْنَا الرَّسُولَ', 'Rabbana amanna bima anzalta wattaba‘nar-rasul', 'Our Lord, we have believed in what You revealed and followed the Messenger.', '3:53'],
  ['003147', 'forgiveness', 'رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا', 'Rabbanagh-fir lana dhunubana wa israfana fi amrina', 'Our Lord, forgive us our sins and the excess in our affairs.', '3:147'],
  ['003191', 'protection', 'رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ', 'Rabbana ma khalaqta hadha batilan subhanaka faqina ‘adhaban-nar', 'Our Lord, You did not create this aimlessly; protect us from the Fire.', '3:191'],
  ['003192', 'protection', 'رَبَّنَا إِنَّكَ مَن تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ', 'Rabbana innaka man tudkhilin-nara faqad akhzaytahu', 'Our Lord, protect us from disgrace on the Last Day.', '3:192'],
  ['003193', 'forgiveness', 'رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا', 'Rabbana faghfir lana dhunubana wa kaffir ‘anna sayyi’atina', 'Our Lord, forgive us our sins and remove from us our misdeeds.', '3:193'],
  ['003194', 'mercy', 'رَبَّنَا وَآتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ', 'Rabbana wa atina ma wa‘adtana ‘ala rusulika', 'Our Lord, grant us what You promised us through Your messengers.', '3:194'],
  ['005083', 'guidance', 'رَبَّنَا آمَنَّا فَاكْتُبْنَا مَعَ الشَّاهِدِينَ', 'Rabbana amanna faktubna ma‘ash-shahidin', 'Our Lord, we have believed, so register us among the witnesses.', '5:83'],
  ['005114', 'mercy', 'رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ', 'Rabbana anzil ‘alayna ma’idatam-minas-sama’', 'Our Lord, send down upon us provision and blessing from You.', '5:114'],
  ['007023', 'forgiveness', 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ', 'Rabbana zhalamna anfusana wa in lam taghfir lana', 'Our Lord, we have wronged ourselves; forgive us and have mercy.', '7:23'],
  ['007047', 'protection', 'رَبَّنَا لَا تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ', 'Rabbana la taj‘alna ma‘al-qawmizh-zhalimin', 'Our Lord, do not place us with the wrongdoing people.', '7:47'],
  ['007089', 'guidance', 'رَبَّنَا افْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِالْحَقِّ', 'Rabbanaf-tah baynana wa bayna qawmina bil-haqq', 'Our Lord, decide between us and our people in truth.', '7:89'],
  ['007126', 'protection', 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ', 'Rabbana afrigh ‘alayna sabran wa tawaffana muslimin', 'Our Lord, pour upon us patience and let us die as Muslims.', '7:126'],
  ['010085', 'protection', 'رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ', 'Rabbana la taj‘alna fitnatal-lil-qawmizh-zhalimin', 'Our Lord, make us not objects of trial for the wrongdoing people.', '10:85'],
  ['014038', 'guidance', 'رَبَّنَا إِنَّكَ تَعْلَمُ مَا نُخْفِي وَمَا نُعْلِنُ', 'Rabbana innaka ta‘lamu ma nukhfi wa ma nu‘lin', 'Our Lord, You know what we conceal and what we declare.', '14:38'],
  ['014040', 'family', 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ', 'Rabbij-‘alni muqimas-salati wa min dhurriyyati', 'My Lord, make me and my offspring steadfast in prayer.', '14:40'],
  ['014041', 'family', 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ', 'Rabbanagh-fir li wa li-walidayya wa lil-mu’minin', 'Our Lord, forgive me, my parents, and the believers on the Day of Account.', '14:41'],
  ['018010', 'mercy', 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا', 'Rabbana atina min ladunka rahmatan wa hayyi’ lana min amrina rashada', 'Our Lord, grant us from Yourself mercy and prepare for us right guidance.', '18:10'],
  ['020045', 'protection', 'رَبَّنَا إِنَّنَا نَخَافُ أَن يَفْرُطَ عَلَيْنَا', 'Rabbana innana nakhafu an yafruta ‘alayna', 'Our Lord, keep us safe from harm and excess.', '20:45'],
  ['023109', 'forgiveness', 'رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ', 'Rabbana amanna faghfir lana warhamna', 'Our Lord, we have believed, so forgive us and have mercy.', '23:109'],
  ['025065', 'protection', 'رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ', 'Rabbanas-rif ‘anna ‘adhaba jahannam', 'Our Lord, avert from us the punishment of Hell.', '25:65'],
  ['025074', 'family', 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ', 'Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yun', 'Our Lord, grant us comfort to our eyes from our spouses and offspring.', '25:74'],
  ['035034', 'mercy', 'الْحَمْدُ لِلَّهِ الَّذِي أَذْهَبَ عَنَّا الْحَزَنَ', 'Alhamdulillahilladhi adhhaba ‘annal-hazan', 'Praise to Allah who has removed from us all sorrow.', '35:34'],
  ['040007', 'mercy', 'رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَّحْمَةً وَعِلْمًا', 'Rabbana wasi‘ta kulla shay’in rahmatan wa ‘ilma', 'Our Lord, You encompass all things in mercy and knowledge.', '40:7'],
  ['040008', 'family', 'رَبَّنَا وَأَدْخِلْهُمْ جَنَّاتِ عَدْنٍ الَّتِي وَعَدتَّهُمْ', 'Rabbana wa adkhilhum jannati ‘adnin', 'Our Lord, admit them and their righteous families to Gardens of Eternity.', '40:8'],
  ['046015', 'family', 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ', 'Rabbi awzi‘ni an ashkura ni‘mataka', 'My Lord, enable me to be grateful and do righteousness pleasing to You.', '46:15'],
  ['059010', 'family', 'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ', 'Rabbanagh-fir lana wa li-ikhwanina', 'Our Lord, forgive us and our brothers and sisters who preceded us in faith.', '59:10'],
  ['059010', 'forgiveness', 'رَبَّنَا وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا', 'Rabbana wa la taj‘al fi qulubina ghillal-lilladhina amanu', 'Our Lord, put not in our hearts any resentment toward believers.', '59:10'],
  ['060004', 'guidance', 'رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ', 'Rabbana ‘alayka tawakkalna wa ilayka anabna', 'Our Lord, upon You we have relied and to You we turn.', '60:4'],
  ['060005', 'protection', 'رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا وَاغْفِرْ لَنَا', 'Rabbana la taj‘alna fitnatal-lilladhina kafaru', 'Our Lord, make us not a trial for disbelievers, and forgive us.', '60:5'],
  ['066008', 'guidance', 'رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا', 'Rabbana atmim lana nurana waghfir lana', 'Our Lord, perfect for us our light and forgive us.', '66:8'],
  ['066011', 'family', 'رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ', 'Rabb-ibni li ‘indaka baytan fil-jannah', 'My Lord, build for me near You a house in Paradise (Dua of Asiyah RA).', '66:11'],
].map(([ayahCode, category, arabic, transliteration, en, ref], i) => ({
  id: `rabbana-${i + 1}`,
  ayahCode,
  category,
  title: {
    en: `Rabbana ${i + 1}`,
    ro: `Rabbana ${i + 1}`,
    hi: `Rabbana ${i + 1}`,
    ar: `ربنا ${i + 1}`,
    ur: `ربنا ${i + 1}`,
  },
  arabic,
  transliteration,
  meaning: { en, ro: en, hi: en, ar: arabic, ur: en },
  reference: `Qur’an ${ref}`,
}));

export const ISAL_DUAS: DuaItem[] = [
  {
    id: 'isal-1',
    title: { en: 'Forgiveness & Mercy for the Deceased', ro: 'Marhoomeen ke liye Maghfirat', hi: 'Marhoomeen ke liye Dua', ar: 'اللهم اغفر لهم وارحمهم', ur: 'مرحومین کے لیے مغفرت کی دعا' },
    arabic: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ وَوَسِّعْ مُدْخَلَهُ',
    transliteration: 'Allahummagh-fir lahu warhamhu, wa ‘afihi wa‘fu ‘anhu, wa akrim nuzulahu wa wassi‘ mudkhalahu',
    meaning: { en: 'O Allah, forgive them, have mercy upon them, grant them peace, pardon them, honor their arrival and widen their resting place.', ro: 'Aye Allah un ki maghfirat farma, un par reham farma aur un ki qabar ko kushada farma.', hi: 'Aye Allah unhe maaf farma, reham kar aur unki qabar roshan kar.', ar: 'دعاء الجنازة والميت.', ur: 'اے اللہ ان کی مغفرت فرما اور ان کی قبر کو کشادہ فرما۔' },
    reference: 'Sahih Muslim 963',
  },
  {
    id: 'isal-2',
    title: { en: 'Dua for All Believers Who Passed', ro: 'Tamam Marhoom Momineen ke liye', hi: 'Sabhi Marhoom Momineen ke liye', ar: 'اللهم اغفر لحينا وميتنا', ur: 'تمام مرحومین کے لیے دعا' },
    arabic: 'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا',
    transliteration: 'Allahummagh-fir li-hayyina wa mayyitina, wa shahidina wa gha’ibina, wa saghirina wa kabirina',
    meaning: { en: 'O Allah, forgive our living and our dead, those present and absent, our young and our old.', ro: 'Aye Allah hamare zinda aur murda, hazir aur ghaib, chhote aur badon ko bakhsh de.', hi: 'Aye Allah humare zinda aur marhoom sabko bakhsh de.', ar: 'دعاء جامع.', ur: 'اے اللہ ہمارے زندوں اور مرحومین کو بخش دے۔' },
    reference: 'Sunan Abi Dawud 3201',
  },
  {
    id: 'isal-3',
    title: { en: 'Peace Upon the Graves', ro: 'Ahle Quboor ke liye Salam', hi: 'Ahle Quboor ke liye Salam', ar: 'السلام عليكم أهل الديار', ur: 'اہل قبور کے لیے سلام' },
    arabic: 'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ',
    transliteration: 'As-salamu ‘alaykum ahlad-diyari minal-mu’minina wal-muslimin, wa inna in sha’Allahu bikum lahiqun',
    meaning: { en: 'Peace be upon you, dwellers of these abodes from among the believers and Muslims; and indeed, Allah willing, we will join you.', ro: 'Salam ho tum par aye momin aur musalman qabar walon.', hi: 'Salam ho tum par aye momin aur musalman.', ar: 'تحية أهل القبور.', ur: 'سلام ہو تم پر اے مومن اور مسلمان قبر والو۔' },
    reference: 'Sahih Muslim 975',
  },
];

export const CREATOR_DUA: DuaItem = {
  id: 'creator-dua',
  title: { en: 'Sadaqah Jariyah Dua for All Contributors', ro: 'Sab contributors ke liye Sadaqah Jariyah Dua', hi: 'Contributors ke liye Sadaqah Jariyah Dua', ar: 'دعاء لكل من ساهم في هذا العمل', ur: 'سب تعاون کرنے والوں کے لیے دعا' },
  arabic: 'اللَّهُمَّ اجْعَلْ هَٰذَا الْعَمَلَ صَدَقَةً جَارِيَةً، وَاغْفِرْ لِكُلِّ مَنْ سَاهَمَ فِيهِ وَلِوَالِدَيْهِمْ، وَاجْمَعْنَا فِي الْفِرْدَوْسِ الْأَعْلَى',
  transliteration: 'Allahummaj-‘al hadhal-‘amala sadaqatan jariyah, waghfir li-kulli man sahama fihi wa li-walidayhim, wajma‘na fil-Firdawsil-A‘la',
  meaning: {
    en: 'O Allah, make this app an ongoing charity (Sadaqah Jariyah), forgive everyone who contributed to it and their parents, and unite us in Jannatul Firdaus.',
    ro: 'Aye Allah is kaam ko sadaqah jariyah bana, is mein hissa lene walon aur un ke walidain ko bakhsh de aur hamein Jannatul Firdaus mein jama farma.',
    hi: 'Aye Allah is app ko sadaqah jariyah bana, sabhi contributors aur unke parents ko bakhsh de aur humein Jannatul Firdaus mein mila.',
    ar: 'اللهم اجعل هذا العمل خالصاً لوجهك الكريم وصدقة جارية لنا ولوالدينا.',
    ur: 'اے اللہ اس کام کو صدقہ جاریہ بنا اور تمام تعاون کرنے والوں اور ان کے والدین کو بخش دے۔',
  },
  reference: 'Sahih Muslim 1631 (Knowledge that benefits)',
};
