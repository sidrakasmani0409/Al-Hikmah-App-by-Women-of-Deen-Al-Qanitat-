import type { AyahItem } from '../types';

export const DAWAH_AYAH: AyahItem = {
  id: 1001,
  surahNum: 16,
  ayahNum: 125,
  ayahCode: '016125',
  surahName: 'Surah An-Nahl (16:125)',
  edition: 'Sahih International / King Fahd Uthmani',
  arabic: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ',
  transliteration: 'Ud‘u ila sabeeli Rabbika bil-hikmati wal-maw‘izhatil-hasanati wa jadilhum billatee hiya ahsan.',
  translation: {
    en: 'Invite to the way of your Lord with wisdom and good instruction, and argue with them in a way that is best.',
    ro: 'Apne Rab ke raste ki taraf hikmat aur umda naseehat ke sath bulao, aur un se behtareen tareeqe se guftagu karo.',
    hi: 'Apne Rab ke raaste ki taraf hikmat aur acchi naseehat ke saath bulao, aur unse sabse behtar tareeqe se baat karo.',
    ar: 'ادعُ إلى طريق ربك بالحكمة والموعظة الحسنة، وجادلهم بالتي هي أحسن.',
    ur: 'اپنے رب کے راستے کی طرف حکمت اور اچھی نصیحت کے ساتھ بلاؤ، اور ان سے بہترین طریقے سے گفتگو کرو۔',
  },
  tafsir: 'Ibn Kathir notes that Allah commands His Messenger and believers to call people with wisdom, gentle counsel, and dignified speech so hearts soften rather than harden.',
};

export const AL_HIKMAH_AYAH: AyahItem = {
  id: 1002,
  surahNum: 2,
  ayahNum: 269,
  ayahCode: '002269',
  surahName: 'Surah Al-Baqarah (2:269)',
  edition: 'Sahih International / King Fahd Uthmani',
  arabic: 'يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ ۚ وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا',
  transliteration: 'Yu’til-hikmata man yasha’, wa man yu’tal-hikmata faqad ootiya khayran katheera.',
  translation: {
    en: 'He gives wisdom to whom He wills, and whoever has been given wisdom has certainly been given much good.',
    ro: 'Woh jise chahta hai hikmat ata farmata hai, aur jise hikmat di gayi usay badi bhalai ata ki gayi.',
    hi: 'Woh jise chahta hai hikmat deta hai, aur jise hikmat mil gayi use bahut badi bhalai mil gayi.',
    ar: 'يمنح الله الحكمة لمن يشاء، ومن أوتي الحكمة فقد أوتي خيراً كثيراً.',
    ur: 'وہ جسے چاہتا ہے حکمت عطا فرماتا ہے، اور جسے حکمت دی گئی اسے بہت بڑی بھلائی عطا کی گئی۔',
  },
  tafsir: 'Ibn Kathir explains that Hikmah is sound understanding of the Qur’an and Sunnah combined with placing every word and action in its rightful place.',
};

type RawAyah = [number, number, string, string, string, string, string, string];

const RAW_35: RawAyah[] = [
  [1, 1, 'Al-Fatihah', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'Bismillahir-Rahmanir-Rahim', 'In the name of Allah, the Entirely Merciful, the Especially Merciful.', 'Shuru Allah ke naam se jo bada Meharban, nihayat Reham wala hai.', 'Begin every moment seeking Allah’s mercy and grace.'],
  [2, 152, 'Al-Baqarah', 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', 'Fadhkuruni adhkurkum washkuru li wa la takfurun', 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.', 'Pas mujhe yaad karo main tumhein yaad karunga, aur mera shukar ada karo.', 'Ibn Kathir cites a Hadith Qudsi: when you remember Allah in yourself, He remembers you in Himself.'],
  [2, 153, 'Al-Baqarah', 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', 'Ya ayyuhalladhina amanu ista‘inu bis-sabri was-salah, innallaha ma‘as-sabirin', 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.', 'Aye iman walo, sabr aur namaz se madad lo, beshak Allah sabr karne walon ke sath hai.', 'Patience and Salah are the two anchors when life feels heavy.'],
  [2, 186, 'Al-Baqarah', 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ', 'Wa idha sa’alaka ‘ibadi ‘anni fa-inni qareeb, ujeebu da‘watad-da‘i idha da‘an', 'When My servants ask you concerning Me — indeed I am near. I respond to the invocation of the supplicant.', 'Aur jab mere bande mujh se mutalliq poochein to beshak main qareeb hun, dua qubool karta hun.', 'Notice Allah did not say "Tell them I am near" — He spoke directly: "Indeed I am near."'],
  [2, 286, 'Al-Baqarah', 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا', 'La yukallifullahu nafsan illa wus‘aha', 'Allah does not charge a soul except with that within its capacity.', 'Allah kisi jaan par us ki taqat se zyada bojh nahi daalta.', 'Your current test is within the strength Allah has placed inside your heart.'],
  [3, 139, 'Ali ‘Imran', 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ', 'Wa la tahinu wa la tahzanu wa antumul-a‘lawna in kuntum mu’minin', 'So do not weaken and do not grieve, and you will be superior if you are true believers.', 'Kamzor na pado aur gham na karo, agar tum momin ho to tum hi buland rahoge.', 'Faith lifts the heart above temporary heartbreak and fatigue.'],
  [3, 159, 'Ali ‘Imran', 'فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ', 'Fa-idha ‘azamta fatawakkal ‘alallah, innallaha yuhibbul-mutawakkilin', 'And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely upon Him.', 'Phir jab pukhta irada kar lo to Allah par bharosa karo, woh tawakkal karne walon se muhabbat karta hai.', 'Tawakkul is tying your camel and trusting the outcome to Allah alone.'],
  [3, 173, 'Ali ‘Imran', 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', 'Hasbunallahu wa ni‘mal-Wakeel', 'Sufficient for us is Allah, and He is the best Disposer of affairs.', 'Allah hamare liye kafi hai aur woh behtareen kaarsaz hai.', 'Ibn Abbas said Prophet Ibrahim (AS) uttered these words in the fire and remained safe.'],
  [6, 59, 'Al-An‘am', 'وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا', 'Wa ma tasqutu min waraqatin illa ya‘lamuha', 'Not a leaf falls but that He knows it.', 'Koi patta bhi nahi girta magar woh usay janta hai.', 'If Allah knows the fall of a single leaf, He surely knows the silent tears in your heart.'],
  [7, 156, 'Al-A‘raf', 'وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ', 'Wa rahmati wasi‘at kulla shay’', 'My mercy encompasses all things.', 'Aur meri rehmat har cheez ko ghere hue hai.', 'Never despair of forgiveness; Allah’s mercy is wider than every mistake.'],
  [9, 40, 'At-Tawbah', 'لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا', 'La tahzan innallaha ma‘ana', 'Do not grieve; indeed Allah is with us.', 'Gham na karo, beshak Allah hamare sath hai.', 'Words of serenity spoken in the cave of Thawr during the hardest journey of the Hijrah.'],
  [9, 51, 'At-Tawbah', 'قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا', 'Qul lan yuseebana illa ma kataballahu lana huwa mawlana', 'Say: Never will we be struck except by what Allah has decreed for us; He is our protector.', 'Keh do hamein wahi pahunchega jo Allah ne hamare liye likha hai, woh hamara maula hai.', 'Everything written by Al-Hakeem carries unseen mercy and protection.'],
  [12, 86, 'Yusuf', 'قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ', 'Qala innama ashku baththi wa huzni ilallah', 'He said: I only complain of my suffering and my grief to Allah.', 'Us ne kaha main apni pareshani aur gham ki faryad sirf Allah se karta hun.', 'Prophet Yaqub (AS) teaches us that expressing grief to Allah is pure faith.'],
  [12, 87, 'Yusuf', 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ', 'Wa la tay’asu min rawhillah', 'And despair not of relief from Allah.', 'Aur Allah ki rehmat se mayus na ho.', 'Hope in Allah’s relief is a hallmark of the believer’s heart.'],
  [13, 28, 'Ar-Ra‘d', 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', 'Ala bidhikrillahi tatma’innul-qulub', 'Unquestionably, by the remembrance of Allah hearts are assured.', 'Yaad rakho, Allah ke zikr hi se dilon ko itminan milta hai.', 'True tranquility is not the absence of storms, but resting the heart in dhikr.'],
  [14, 7, 'Ibrahim', 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', 'La’in shakartum la-azeedannakum', 'If you are grateful, I will surely increase you in favor.', 'Agar tum shukar karoge to main tumhein zaroor zyada dunga.', 'Gratitude turns what we have into abundance and invites barakah.'],
  [15, 97, 'Al-Hijr', 'وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ بِمَا يَقُولُونَ', 'Wa laqad na‘lamu annaka yadeequ sadruka bima yaqulun', 'And We already know that your breast is constrained by what they say.', 'Aur hamein maloom hai ke un ki baaton se aap ka seena tang hota hai.', 'Allah follows this immediately by prescribing tasbih, praise, and sujud as the cure.'],
  [16, 97, 'An-Nahl', 'مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً', 'Man ‘amila salihan min dhakarin aw untha wa huwa mu’minun falanuhyiyannahu hayatan tayyibah', 'Whoever does righteousness, male or female, while being a believer — We will surely cause them to live a good life.', 'Jo mard ya aurat iman ke sath nek amal karega hum usay pakeeza zindagi denge.', 'Hayatan Tayyibah means a serene, contented, dignified heart in this world.'],
  [20, 46, 'Ta-Ha', 'قَالَ لَا تَخَافَا ۖ إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ', 'Qala la takhafa innani ma‘akuma asma‘u wa ara', 'He said: Fear not. Indeed, I am with you both; I hear and I see.', 'Allah ne farmaya daro nahi, beshak main tumhare sath hun, sunta aur dekhta hun.', 'You are never walking alone through intimidating moments.'],
  [21, 87, 'Al-Anbiya', 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', 'La ilaha illa anta subhanaka inni kuntu minazh-zhalimin', 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.', 'Tere siwa koi ma‘bood nahi, tu pak hai, beshak main hi zyadti karne walon mein se tha.', 'The Prophet ﷺ said no Muslim calls upon Allah with this dua except that Allah answers him.'],
  [24, 35, 'An-Nur', 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ', 'Allahu nurus-samawati wal-ard', 'Allah is the Light of the heavens and the earth.', 'Allah aasmanon aur zameen ka noor hai.', 'His guidance illuminates even the darkest nights of confusion.'],
  [28, 24, 'Al-Qasas', 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', 'Rabbi inni lima anzalta ilayya min khayrin faqeer', 'My Lord, indeed I am, for whatever good You would send down to me, in need.', 'Aye mere Rab, jo bhalai tu mujh par utare main us ka mohtaj hun.', 'Humility before Allah opened the doors of home, family, and provision for Musa (AS).'],
  [29, 69, 'Al-‘Ankabut', 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا', 'Walladhina jahadu fina lanahdiyannahum subulana', 'And those who strive for Us — We will surely guide them to Our ways.', 'Aur jo hamari raah mein koshish karte hain hum unhein apne raste dikha dete hain.', 'Small sincere efforts invite Allah’s direct guidance.'],
  [33, 41, 'Al-Ahzab', 'يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا', 'Ya ayyuhalladhina amanudhkuru-llaha dhikran katheera', 'O you who have believed, remember Allah with much remembrance.', 'Aye iman walo, Allah ko kasrat se yaad karo.', 'A tongue moist with dhikr becomes a sanctuary of calm throughout the day.'],
  [39, 53, 'Az-Zumar', 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ', 'Qul ya ‘ibadiyalladhina asrafu ‘ala anfusihim la taqnatu min rahmatillah', 'Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah.', 'Keh do aye mere bando, Allah ki rehmat se mayus na ho.', 'Called the most hopeful verse in the entire Qur’an by many scholars.'],
  [40, 60, 'Ghafir', 'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ', 'Wa qala Rabbukumud‘uni astajib lakum', 'And your Lord says: Call upon Me; I will respond to you.', 'Aur tumhare Rab ne farmaya mujh se dua karo main qubool karunga.', 'Dua is worship itself; no sincere prayer ever goes unheard.'],
  [41, 30, 'Fussilat', 'أَلَا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ', 'Ala takhafu wa la tahzanu wa abshiru bil-jannah', 'Fear not and do not grieve, but receive good tidings of Paradise.', 'Daro mat aur gham na karo, aur jannat ki khushkhabri lo.', 'Words spoken by angels to steadfast believers at moments of transition.'],
  [42, 19, 'Ash-Shura', 'اللَّهُ لَطِيفٌ بِعِبَادِهِ', 'Allahu Lateefun bi-‘ibadihi', 'Allah is Subtle and Gentle with His servants.', 'Allah apne bandon par nihayat meharban aur bareek-been hai.', 'His kindness often arrives gently, through subtle doors you never expected.'],
  [50, 16, 'Qaf', 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ', 'Wa nahnu aqrabu ilayhi min hablil-wareed', 'And We are closer to him than his jugular vein.', 'Aur hum us ki shah-rag se bhi zyada qareeb hain.', 'Allah knows even the unspoken whispers inside your chest.'],
  [57, 4, 'Al-Hadid', 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ', 'Wa huwa ma‘akum ayna ma kuntum', 'And He is with you wherever you are.', 'Aur woh tumhare sath hai tum jahan kahin bhi ho.', 'With His knowledge, care, and watchfulness, you are never forgotten.'],
  [65, 3, 'At-Talaq', 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', 'Wa man yatawakkal ‘alallahi fahuwa hasbuh', 'And whoever relies upon Allah — then He is sufficient for him.', 'Aur jo Allah par bharosa rakhe to woh us ke liye kafi hai.', 'Reliance upon Allah brings relief beyond human calculation.'],
  [93, 3, 'Ad-Duha', 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ', 'Ma wadda‘aka Rabbuka wa ma qala', 'Your Lord has not taken leave of you, nor has He detested you.', 'Aap ke Rab ne na aap ko chhoda hai aur na naraz hua hai.', 'Revealed during a pause in revelation to reassure the Prophet’s ﷺ tender heart.'],
  [93, 5, 'Ad-Duha', 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ', 'Wa lasawfa yu‘teeka Rabbuka fatarda', 'And your Lord is going to give you, and you will be satisfied.', 'Aur anqareeb aap ka Rab aap ko itna dega ke aap razi ho jayenge.', 'A timeless promise of comfort, honor, and contentment for faithful hearts.'],
  [94, 5, 'Ash-Sharh', 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', 'Fa-inna ma‘al-‘usri yusra', 'For indeed, with hardship will be ease.', 'Beshak mushkil ke sath aasani hai.', 'Not merely after hardship, but accompanied right alongside it.'],
  [94, 6, 'Ash-Sharh', 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', 'Inna ma‘al-‘usri yusra', 'Indeed, with hardship will be ease.', 'Yaqeenan mushkil ke sath aasani hai.', 'Scholars note one hardship never overcomes two eases promised in these paired verses.'],
];

export const CURATED_35_AYAHS: AyahItem[] = RAW_35.map(
  ([surahNum, ayahNum, surahName, arabic, transliteration, en, ro, tafsir], idx) => ({
    id: idx + 1,
    surahNum,
    ayahNum,
    ayahCode: `${String(surahNum).padStart(3, '0')}${String(ayahNum).padStart(3, '0')}`,
    surahName: `Surah ${surahName} (${surahNum}:${ayahNum})`,
    edition: 'King Fahd Uthmani · Curated Offline Edition',
    arabic,
    transliteration,
    translation: {
      en,
      ro,
      hi: ro,
      ar: arabic,
      ur: ro,
    },
    tafsir,
  })
);

export async function enhanceAyahOnline(ayah: AyahItem): Promise<Partial<AyahItem> | null> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return null;
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/ayah/${ayah.surahNum}:${ayah.ayahNum}/editions/quran-uthmani,en.sahih,ur.jalandhry`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const arr = json?.data;
    if (!Array.isArray(arr) || arr.length < 2) return null;
    return {
      arabic: arr[0]?.text || ayah.arabic,
      edition: 'Al-Quran Cloud · Uthmani / Sahih International / Jalandhry',
      translation: {
        ...ayah.translation,
        en: arr[1]?.text || ayah.translation.en,
        ur: arr[2]?.text || ayah.translation.ur,
      },
    };
  } catch {
    return null;
  }
}
