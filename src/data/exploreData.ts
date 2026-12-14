import type { WallpaperItem } from '../types';

export const WALLPAPERS: WallpaperItem[] = [
  {
    id: 'wp-kaaba-dawn',
    title: 'Makkah Sanctuary at Dawn',
    category: 'sanctuaries',
    src: '/src/assets/images/wallpaper_kaaba_dawn_1797193356932.jpg',
    accent: '#F8DCE4',
    note: 'Empty dawn marble courtyard under soft pastel skies.',
  },
  {
    id: 'wp-madinah-arch',
    title: 'Madinah Archway Sunrise',
    category: 'sanctuaries',
    src: '/src/assets/images/wallpaper_madinah_arch_1797193356684.jpg',
    accent: '#DCEBE2',
    note: 'Sage-emerald dome and tranquil morning colonnades.',
  },
  {
    id: 'wp-dome-sunset',
    title: 'Golden Dome at Dusk',
    category: 'sanctuaries',
    src: '/src/assets/images/wallpaper_dome_sunset_1797193359233.jpg',
    accent: '#E8E2F4',
    note: 'Quiet sandstone dome framed by dusty rose clouds.',
  },
  {
    id: 'wp-blush-flowers',
    title: 'Roses & Olive Branches',
    category: 'flowers',
    src: '/src/assets/images/wallpaper_blush_flowers_1797193358855.jpg',
    accent: '#F8DCE4',
    note: 'Blush garden roses, olive stems, and pale lavender.',
  },
  {
    id: 'wp-lavender-lantern',
    title: 'Twilight Lantern & Lavender',
    category: 'quotes',
    src: '/src/assets/images/wallpaper_lavender_lantern_1797193359625.jpg',
    accent: '#E8E2F4',
    note: 'Soft glowing brass lantern by an open dusk window.',
  },
  {
    id: 'wp-olive-arch',
    title: 'Olive Shadow Courtyard',
    category: 'flowers',
    src: '/src/assets/images/wallpaper_olive_arch_1797193358734.jpg',
    accent: '#EBF1ED',
    note: 'Warm limestone archway kissed by olive tree shadows.',
  },
];

export const WALLPAPER_QUOTES = [
  { id: 'none', label: 'Clean Photo Only', arabic: '', en: '', ref: '' },
  { id: 'sabr', label: 'Sabr (2:153)', arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', en: 'Indeed, Allah is with the patient.', ref: 'Qur’an 2:153' },
  { id: 'shukr', label: 'Shukr (14:7)', arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', en: 'If you are grateful, I will surely increase you.', ref: 'Qur’an 14:7' },
  { id: 'tawakkul', label: 'Tawakkul (65:3)', arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', en: 'Whoever relies upon Allah — He is sufficient for them.', ref: 'Qur’an 65:3' },
  { id: 'hasbuna', label: 'Hasbuna (3:173)', arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', en: 'Sufficient for us is Allah.', ref: 'Qur’an 3:173' },
  { id: 'yusra', label: 'Yusra (94:6)', arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', en: 'Indeed, with hardship will be ease.', ref: 'Qur’an 94:6' },
  { id: 'rest', label: 'Hearts Find Rest (13:28)', arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', en: 'By the remembrance of Allah hearts find rest.', ref: 'Qur’an 13:28' },
];

export const WUDU_STEPS = [
  { step: 1, title: 'Niyyah & Bismillah', detail: 'Make intention in your heart for purification and say Bismillah.' },
  { step: 2, title: 'Wash Hands (3×)', detail: 'Wash both hands up to the wrists, cleaning between the fingers.' },
  { step: 3, title: 'Rinse Mouth (3×)', detail: 'Swirl clean water gently in the mouth and release.' },
  { step: 4, title: 'Rinse Nose (3×)', detail: 'Inhale water gently into the nostrils and blow it out with the left hand.' },
  { step: 5, title: 'Wash Face (3×)', detail: 'Wash from hairline to chin, and from ear to ear.' },
  { step: 6, title: 'Wash Arms to Elbows (3×)', detail: 'Wash the right arm including the elbow, then the left.' },
  { step: 7, title: 'Masah & Feet (3×)', detail: 'Wipe head once (and ears), then wash right foot then left foot up to the ankles.' },
];

export const SALAH_STEPS = [
  { step: 1, title: 'Qiyam (Standing & Takbir)', arabic: 'اللَّهُ أَكْبَرُ', translit: 'Allahu Akbar', meaning: 'Allah is the Greatest. Recite Sana, Al-Fatihah, and a short Surah.' },
  { step: 2, title: 'Ruku (Bowing)', arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', translit: 'Subhana Rabbiyal-Azim (3×)', meaning: 'Glory be to my Lord, the Most Great.' },
  { step: 3, title: 'Qawmah (Rising from Ruku)', arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ • رَبَّنَا وَلَكَ الْحَمْدُ', translit: 'Sami‘Allahu liman hamidah · Rabbana wa lakal-hamd', meaning: 'Allah hears those who praise Him. Our Lord, to You belongs all praise.' },
  { step: 4, title: 'Sujud (Prostration)', arabic: 'سُبْحَانَ رَبِّيَ الأَعْلَىٰ', translit: 'Subhana Rabbiyal-A‘la (3×)', meaning: 'Glory be to my Lord, the Most High.' },
  { step: 5, title: 'Jalsah (Sitting Between Sujud)', arabic: 'رَبِّ اغْفِرْ لِي', translit: 'Rabbigh-fir li', meaning: 'My Lord, forgive me.' },
  { step: 6, title: 'Tashahhud', arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ...', translit: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat...', meaning: 'All compliments, prayers, and pure things are for Allah.' },
  { step: 7, title: 'Durood-e-Ibrahimi', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ...', translit: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad...', meaning: 'Send blessings upon Muhammad ﷺ and his family as upon Ibrahim.' },
  { step: 8, title: 'Salam (Ending)', arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', translit: 'As-salamu ‘alaykum wa rahmatullah', meaning: 'Peace and mercy of Allah be upon you (turn right, then left).' },
];

export const RAKAAT_CHART = [
  { prayer: 'Fajr', sunnahBefore: '2', fard: '2', sunnahAfter: '—', witr: '—' },
  { prayer: 'Dhuhr', sunnahBefore: '4', fard: '4', sunnahAfter: '2', witr: '—' },
  { prayer: 'Asr', sunnahBefore: '4 (ghair mu’akkadah)', fard: '4', sunnahAfter: '—', witr: '—' },
  { prayer: 'Maghrib', sunnahBefore: '—', fard: '3', sunnahAfter: '2', witr: '—' },
  { prayer: 'Isha', sunnahBefore: '4 (ghair mu’akkadah)', fard: '4', sunnahAfter: '2', witr: '3' },
];

export const SHORT_SURAHS = [
  { num: 1, name: 'Al-Fatihah', ayahs: 7, arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ • الرَّحْمَٰنِ الرَّحِيمِ • مَالِكِ يَوْمِ الدِّينِ • إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ • اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ • صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', translit: 'Bismillahir-Rahmanir-Rahim · Alhamdulillahi Rabbil-‘Alamin · Ar-Rahmanir-Rahim · Maliki Yawmid-Din · Iyyaka na‘budu wa iyyaka nasta‘in · Ihdinas-siratal-mustaqim · Siratalladhina an‘amta ‘alayhim ghayril-maghdubi ‘alayhim wa lad-dallin.', tafsir: 'The Opening — called Umm al-Kitab (Mother of the Book), recited in every unit of Salah as a direct conversation between the servant and Allah.' },
  { num: 103, name: 'Al-Asr', ayahs: 3, arabic: 'وَالْعَصْرِ • إِنَّ الإِنسَانَ لَفِي خُسْرٍ • إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', translit: 'Wal-‘asr · Innal-insana lafi khusr · Illalladhina amanu wa ‘amilus-salihati wa tawasaw bil-haqqi wa tawasaw bis-sabr.', tafsir: 'Imam Shafi‘i remarked that if people pondered this single Surah alone, it would suffice as guidance: faith, good deeds, truth, and patience.' },
  { num: 108, name: 'Al-Kawthar', ayahs: 3, arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ • فَصَلِّ لِرَبِّكَ وَانْحَرْ • إِنَّ شَانِئَكَ هُوَ الأَبْتَرُ', translit: 'Inna a‘taynaka al-kawthar · Fasalli li-rabbika wanhar · Inna shani’aka huwal-abtar.', tafsir: 'Revealed to console the Prophet ﷺ with the promise of Al-Kawthar — abundant goodness and a blessed river in Paradise.' },
  { num: 109, name: 'Al-Kafirun', ayahs: 6, arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ • لَا أَعْبُدُ مَا تَعْبُدُونَ • لَكُمْ دِينُكُمْ وَلِيَ دِينِ', translit: 'Qul ya ayyuhal-kafirun · La a‘budu ma ta‘budun · Lakum deenukum wa liya deen.', tafsir: 'A clear declaration of pure monotheism (Tawhid) and dignified peaceful boundaries.' },
  { num: 111, name: 'Al-Masad', ayahs: 5, arabic: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ • مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ', translit: 'Tabbat yada Abi Lahabin wa tabb · Ma aghna ‘anhu maluhu wa ma kasab.', tafsir: 'Reminds believers that wealth and pride never shield anyone who opposes truth and mercy.' },
  { num: 112, name: 'Al-Ikhlas', ayahs: 4, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', translit: 'Qul huwallahu ahad · Allahus-Samad · Lam yalid wa lam yulad · Wa lam yakun lahu kufuwan ahad.', tafsir: 'Equals one-third of the Qur’an in meaning because it encapsulates Allah’s absolute Oneness and perfection.' },
  { num: 113, name: 'Al-Falaq', ayahs: 5, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • مِن شَرِّ مَا خَلَقَ • وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', translit: 'Qul a‘udhu bi-Rabbil-falaq · Min sharri ma khalaq · Wa min sharri hasidin idha hasad.', tafsir: 'Seeks Allah’s protective light against external harm, darkness, and envy.' },
  { num: 114, name: 'An-Nas', ayahs: 6, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ • مَلِكِ النَّاسِ • إِلَٰهِ النَّاسِ • مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', translit: 'Qul a‘udhu bi-Rabbin-nas · Malikin-nas · Ilahin-nas · Min sharril-waswasil-khannas.', tafsir: 'Seeks refuge in the Lord, King, and God of humanity from hidden whispers within the chest.' },
];

export const WOMEN_OF_JANNAH = [
  { name: 'Khadijah bint Khuwaylid (RA)', title: 'First Believer & Mother of the Believers', note: 'The first to embrace Islam, she comforted the Prophet ﷺ during the earliest revelation and spent her wealth for Allah. Angel Jibril brought Salam to her directly from Allah and promised her a serene house of pearls in Jannah (Sahih al-Bukhari 3820).' },
  { name: 'Fatimah bint Muhammad (RA)', title: 'Leader of the Women of Paradise', note: 'Beloved daughter of the Prophet ﷺ, known as Az-Zahra. She embodied modesty, devotion in night prayer, and tender compassion for the poor.' },
  { name: 'Maryam bint Imran (AS)', title: 'Chosen Above the Women of the Worlds', note: 'Honored with an entire Surah in the Qur’an, she stood steadfast in worship, purity, and trust in Allah through intense trials.' },
  { name: 'Asiyah bint Muzahim (RA)', title: 'Queen of Steadfast Faith', note: 'Raised in the palace of Pharaoh yet chose truth over tyranny. Her timeless prayer is immortalized in Qur’an 66:11: "My Lord, build for me near You a house in Paradise."' },
];

export const EVERYDAY_SUNNAHS = [
  { title: 'Begin with Bismillah', ref: 'Sahih al-Bukhari 5376' },
  { title: 'Smile gently at family & sisters', ref: 'Jami‘ at-Tirmidhi 1956' },
  { title: 'Use the right hand for eating & giving', ref: 'Sahih Muslim 2020' },
  { title: 'Say Salam upon entering the home', ref: 'Qur’an 24:61' },
  { title: 'Recite Ayat al-Kursi after obligatory Salah', ref: 'Sunan an-Nasa’i 9928' },
  { title: 'Drink water seated in three calm breaths', ref: 'Sahih Muslim 2028' },
  { title: 'Keep a tidy, fragrant living space', ref: 'Sahih Muslim 223' },
  { title: 'Dust the bed and recite 3 Quls before sleep', ref: 'Sahih al-Bukhari 5017' },
  { title: 'Visit or check in on someone who is unwell', ref: 'Sahih Muslim 2568' },
  { title: 'Forgive quickly before resting at night', ref: 'Qur’an 24:22' },
  { title: 'Use Miswak / maintain oral cleanliness', ref: 'Sahih al-Bukhari 887' },
  { title: 'Increase Durood on Fridays', ref: 'Sunan Abi Dawud 1047' },
];

export const SEERAH_MILESTONES = [
  { year: '570 CE', title: 'Year of the Elephant & Blessed Birth', detail: 'Prophet Muhammad ﷺ was born in Makkah and entrusted to Halimah as-Sa‘diyyah.' },
  { year: '595 CE', title: 'Marriage to Khadijah (RA)', detail: 'Known across Makkah as As-Sadiq al-Amin, he married Lady Khadijah (RA), beginning a home of mercy.' },
  { year: '610 CE', title: 'First Revelation in Cave Hira', detail: 'Angel Jibril brought the opening verses of Surah Al-‘Alaq: "Read in the name of your Lord."' },
  { year: '613 CE', title: 'Public Call to Tawhid', detail: 'With patience and dignity, the message of pure monotheism was shared openly.' },
  { year: '615 CE', title: 'Migration to Abyssinia', detail: 'Believers sought safety under the just Christian king An-Najashi.' },
  { year: '619 CE', title: 'Year of Sorrow (Am al-Huzn)', detail: 'Loss of both Khadijah (RA) and Abu Talib, followed by the tender comfort of Surah Ad-Duha.' },
  { year: '620 CE', title: 'Al-Isra wal-Mi‘raj', detail: 'The miraculous night journey to Al-Aqsa and ascension where the five daily prayers were gifted.' },
  { year: '622 CE', title: 'The Hijrah to Madinah', detail: 'A new era began as the Ansar welcomed the Muhajirun with brotherhood and love.' },
  { year: '624 CE', title: 'Battle of Badr', detail: 'A decisive moment of reliance upon Allah and steadfast prayer.' },
  { year: '628 CE', title: 'Treaty of Hudaybiyyah', detail: 'A peaceful truce hailed in the Qur’an as a "manifest victory" that opened hearts across Arabia.' },
  { year: '630 CE', title: 'Peaceful Conquest of Makkah', detail: 'Entering with humility, the Prophet ﷺ forgave his former enemies saying: "Go, you are free."' },
  { year: '632 CE', title: 'Farewell Sermon (Hajjatul Wada)', detail: 'A universal charter honoring dignity, equality, and the rights of women and families.' },
];

export const MOTHERS_OF_BELIEVERS = [
  { name: 'Khadijah bint Khuwaylid (RA)', note: 'First wife, first Muslim, pillar of comfort for 25 years.' },
  { name: 'Sawdah bint Zam‘ah (RA)', note: 'Renowned for generous charity and joyful humor.' },
  { name: 'Aishah bint Abi Bakr (RA)', note: 'Brilliant scholar who transmitted over 2,200 Hadiths.' },
  { name: 'Hafsah bint Umar (RA)', note: 'Devoted worshipper entrusted with preserving the compiled Mushaf.' },
  { name: 'Zaynab bint Khuzaymah (RA)', note: 'Known as Umm al-Masakin (Mother of the Poor).' },
  { name: 'Umm Salamah (Hind bint Abi Umayyah) (RA)', note: 'Celebrated for wisdom, patience, and counsel at Hudaybiyyah.' },
  { name: 'Zaynab bint Jahsh (RA)', note: 'Known for constant charity made with her own hands.' },
  { name: 'Juwayriyah bint al-Harith (RA)', note: 'Her marriage brought freedom to a hundred families.' },
  { name: 'Umm Habibah (Ramlah) (RA)', note: 'Steadfast believer who emigrated for faith to Abyssinia.' },
  { name: 'Safiyyah bint Huyayy (RA)', note: 'Remembered for gentle dignity, forgiveness, and devotion.' },
  { name: 'Maymunah bint al-Harith (RA)', note: 'Praised by Aishah (RA) as deeply God-conscious and loyal to kin.' },
];

export const FOUR_CALIPHS = [
  { name: 'Abu Bakr as-Siddiq (RA)', title: 'As-Siddiq — The Truthful', tenure: '632–634 CE', note: 'Closest companion of the Prophet ﷺ, steadfast during Hijrah, who united the Ummah and initiated compilation of the Qur’an.' },
  { name: 'Umar ibn al-Khattab (RA)', title: 'Al-Faruq — Distinguisher of Truth', tenure: '634–644 CE', note: 'Celebrated for justice, humble night patrols caring for widows and children, and establishing the Hijri calendar.' },
  { name: 'Uthman ibn Affan (RA)', title: 'Dhun-Nurayn — Possessor of Two Lights', tenure: '644–656 CE', note: 'Married two daughters of the Prophet ﷺ, famed for modesty and generosity, and standardized the Uthmani Mushaf copies.' },
  { name: 'Ali ibn Abi Talib (RA)', title: 'Abu Turab & Asadullah', tenure: '656–661 CE', note: 'Cousin and son-in-law of the Prophet ﷺ, revered for profound knowledge, bravery, eloquence, and humility.' },
];

export const SOURCES_LIST = [
  { name: 'Al-Quran Cloud API', url: 'https://alquran.cloud', role: 'Public read-only Qur’anic Uthmani text and translations (online enhancement).' },
  { name: 'Fawaz Ahmed Hadith API', url: 'https://github.com/fawazahmed0/hadith-api', role: 'Open educational Hadith collections (Bukhari, Muslim, Tirmidhi, Abu Dawud).' },
  { name: 'EveryAyah & Islamic Network', url: 'https://everyayah.com', role: 'Studio Arabic recitation MP3s (Shaykh Mishary Rashid Alafasy).' },
  { name: 'Quran.com & Sunnah.com', url: 'https://quran.com', role: 'Cross-reference verification for Ayahs, Tafsir summaries, and Hadith numbering.' },
  { name: 'King Fahd Complex', url: 'https://qurancomplex.gov.sa', role: 'Standard Uthmani script typography and authoritative translations.' },
  { name: 'Classical Tafsirs', url: 'https://quran.com', role: 'Tafsir Ibn Kathir, Tafsir As-Sa‘di, Ma‘ariful Qur’an, and Tafsir Al-Jalalayn.' },
  { name: 'Kutub al-Sittah & Hisn al-Muslim', url: 'https://sunnah.com', role: 'Six canonical Hadith books and Fortress of the Muslim (Sa‘id ibn Wahf al-Qahtani).' },
  { name: 'Ar-Raheeq Al-Makhtum', url: 'https://sunnah.com', role: 'The Sealed Nectar by Safiur-Rahman al-Mubarakpuri for Seerah milestones.' },
];
