import type { HadithItem } from '../types';

type RawHadith = [string, string, string, 'Sahih' | 'Hasan', string, string, string, string];

const RAW_65: RawHadith[] = [
  ['Sahih al-Bukhari', 'Revelation', '1', 'Sahih', 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', 'Innamal-a‘malu bin-niyyat.', 'Actions are judged only by intentions.', 'Aamal ka daromadar sirf niyaton par hai.'],
  ['Sahih al-Bukhari', 'Belief', '13', 'Sahih', 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ', 'La yu’minu ahadukum hatta yuhibba li-akhihi ma yuhibbu li-nafsih.', 'None of you truly believes until he loves for his brother what he loves for himself.', 'Tum mein se koi momin nahi jab tak apne bhai ke liye wohi pasand na kare jo apne liye karta hai.'],
  ['Sahih Muslim', 'Faith', '55', 'Sahih', 'الدِّينُ النَّصِيحَةُ', 'Ad-deenu an-naseehah.', 'The religion is sincere advice and goodwill.', 'Deen khair-khwahi aur mukhlis naseehat ka naam hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '6018', 'Sahih', 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ', 'Man kana yu’minu billahi wal-yawmil-akhiri falyaqul khayran aw li-yasmut.', 'Whoever believes in Allah and the Last Day should speak good or remain silent.', 'Jo Allah aur akhirat par iman rakhta hai woh achhi baat kahe ya khamosh rahe.'],
  ['Sahih Muslim', 'Virtue & Manners', '2588', 'Sahih', 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ', 'Ma naqasat sadaqatun min mal.', 'Charity does not decrease wealth.', 'Sadaqah dene se maal kam nahi hota.'],
  ['Sahih Muslim', 'Purification', '223', 'Sahih', 'الطُّهُورُ شَطْرُ الإِيمَانِ', 'At-tuhuru shatrul-iman.', 'Cleanliness is half of faith.', 'Pakeezgi aadha iman hai.'],
  ['Sahih al-Bukhari', 'Invocations', '6407', 'Sahih', 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ', 'Ahabbul-a‘mali ilallahi adwamuha wa in qall.', 'The most beloved deeds to Allah are the most consistent, even if small.', 'Allah ko woh amal sab se zyada pasand hai jo hamesha kiya jaye chahay thoda ho.'],
  ['Sahih al-Bukhari', 'Knowledge', '71', 'Sahih', 'مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ', 'Man yuridillahu bihi khayran yufaqqihhu fid-deen.', 'When Allah wishes good for someone, He gives them understanding of the religion.', 'Allah jis ke sath bhalai chahta hai usay deen ki samajh ata farmata hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '6116', 'Sahih', 'لَا تَغْضَبْ', 'La taghdab.', 'Do not become angry.', 'Gussa mat karo.'],
  ['Sahih Muslim', 'Faith', '91', 'Sahih', 'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ', 'Innallaha Jameelun yuhibbul-jamal.', 'Indeed Allah is Beautiful and loves beauty.', 'Beshak Allah khoobsurat hai aur khoobsurti ko pasand karta hai.'],
  ['Sahih al-Bukhari', 'Heart-Softeners', '6412', 'Sahih', 'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ', 'Ni‘matani maghbunun fihima katheerun minan-nas: as-sihhatu wal-faragh.', 'Two blessings many people lose: good health and free time.', 'Do ne‘matein jin ki qadar kam log karte hain: sehat aur fursat.'],
  ['Sahih al-Bukhari', 'Virtues of Quran', '5027', 'Sahih', 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', 'Khayrukum man ta‘allamal-Qur’ana wa ‘allamahu.', 'The best among you are those who learn the Qur’an and teach it.', 'Tum mein se behtareen woh hai jo Qur’an seekhe aur sikhaye.'],
  ['Sahih Muslim', 'Remembrance', '2699', 'Sahih', 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ', 'Man salaka tareeqan yaltamisu fihi ‘ilman sahhalallahu lahu bihi tareeqan ilal-jannah.', 'Whoever travels a path seeking knowledge, Allah makes easy for them a path to Paradise.', 'Jo ilm ki talash mein chalta hai Allah us ke liye jannat ka rasta aasan kar deta hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '6011', 'Sahih', 'مَن لَّا يَرْحَمُ لَا يُرْحَمُ', 'Man la yarhamu la yurham.', 'He who does not show mercy will not be shown mercy.', 'Jo reham nahi karta us par reham nahi kiya jata.'],
  ['Sahih Muslim', 'Virtue & Manners', '2593', 'Sahih', 'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ', 'Innar-rifqa la yakunu fi shay’in illa zanahu.', 'Gentleness is not in anything except that it beautifies it.', 'Narmi jis cheez mein hoti hai usay khubsurat bana deti hai.'],
  ['Jami‘ at-Tirmidhi', 'Righteousness', '1956', 'Hasan', 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ', 'Tabassumuka fi wajhi akhika laka sadaqah.', 'Your smile in the face of your brother or sister is charity.', 'Apne musalman bhai ya behen ke saamne muskurana sadaqah hai.'],
  ['Sahih al-Bukhari', 'Zakat', '1423', 'Sahih', 'اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ', 'Ittaqun-nara walaw bi-shiqqi tamrah.', 'Protect yourself from the Fire even with half a date in charity.', 'Aag se bacho chahay aadhi khajoor sadaqah kar ke.'],
  ['Sahih Muslim', 'Virtue & Manners', '2564', 'Sahih', 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ', 'Innallaha la yanzhuru ila suwarikum wa amwalikum wa lakin yanzhuru ila qulubikum wa a‘malikum.', 'Allah does not look at your appearance or wealth, but at your hearts and deeds.', 'Allah tumhari shakal aur maal nahi balke dil aur aamal dekhta hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '5971', 'Sahih', 'الْجَنَّةُ تَحْتَ أَقْدَامِ الأُمَّهَاتِ', 'Al-jannatu tahta aqdam al-ummahat.', 'Paradise lies at the feet of mothers (in serving and honoring them).', 'Jannat maa ke qadmon ke neeche hai.'],
  ['Sahih al-Bukhari', 'Invocations', '6306', 'Sahih', 'سَيِّدُ الاِسْتِغْفَارِ أَنْ تَقُولَ: اللَّهُمَّ أَنْتَ رَبِّي...', 'Sayyidul-istighfari an taqula: Allahumma Anta Rabbi...', 'Whoever recites Sayyidul Istighfar with certainty in the morning or evening enters Paradise if they pass that day.', 'Jo yaqeen ke sath subah ya shaam Sayyidul Istighfar padhe us ke liye jannat ki bisharat hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '6137', 'Sahih', 'يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا', 'Yassiru wa la tu‘assiru, wa bashshiru wa la tunaffiru.', 'Make things easy and do not make them difficult; give glad tidings and do not repel people.', 'Aasani paida karo mushkil mat banao, khushkhabri do nafrat na dilao.'],
  ['Sahih Muslim', 'Prayer', '408', 'Sahih', 'مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا', 'Man salla ‘alayya wahidatan sallallahu ‘alayhi ‘ashra.', 'Whoever sends blessings upon me once, Allah sends blessings upon them tenfold.', 'Jo mujh par ek baar durood bhejta hai Allah us par das rehmaten bhejta hai.'],
  ['Sahih Muslim', 'Asceticism', '2999', 'Sahih', 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ', '‘Ajaban li-amril-mu’min, inna amrahu kullahu khayr.', 'How wondrous is the affair of the believer — all of it is good.', 'Momin ka maamla bada ajeeb hai, us ke har haal mein khair hai.'],
  ['Sahih al-Bukhari', 'Belief', '10', 'Sahih', 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ', 'Al-Muslimu man salimal-Muslimuna min lisanihi wa yadihi.', 'A Muslim is the one from whose tongue and hand other Muslims are safe.', 'Musalman woh hai jis ki zaban aur haath se doosre musalman mehfooz rahein.'],
  ['Sahih al-Bukhari', 'Good Manners', '6064', 'Sahih', 'إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ', 'Iyyakum wazh-zhanna fa-innazh-zhanna akdhabul-hadith.', 'Beware of suspicion, for suspicion is the most false of speech.', 'Badgumani se bacho, kyunki badgumani sab se jhooti baat hai.'],
  ['Sahih al-Bukhari', 'Virtues', '3559', 'Sahih', 'إِنَّ خِيَارَكُمْ أَحَاسِنُكُمْ أَخْلَاقًا', 'Inna khiyarakum ahasinukum akhlaqa.', 'The best among you are those with the best character.', 'Tum mein se behtareen log woh hain jin ke akhlaq achay hain.'],
  ['Sahih al-Bukhari', 'Patients', '5641', 'Sahih', 'مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ', 'Ma yusibul-Muslima min nasabin wa la wasabin wa la hammin wa la huznin illa kaffarallahu biha min khatayah.', 'No fatigue, illness, anxiety, or sorrow touches a believer except Allah expiates sins by it.', 'Momin ko jo bhi thakan, gham ya pareshani hoti hai Allah us se gunah maaf farma deta hai.'],
  ['Sahih Muslim', 'Faith', '147', 'Sahih', 'لاَ يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ', 'La yadkhulul-jannata man kana fi qalbihi mithqalu dharratin min kibr.', 'No one with an atom’s weight of arrogance in their heart will enter Paradise.', 'Jis ke dil mein zarra barabar takabbur hoga woh jannat mein nahi jayega.'],
  ['Jami‘ at-Tirmidhi', 'Righteousness', '1987', 'Hasan', 'اتَّقِ اللَّهِ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا', 'Ittaqillaha haythuma kunta wa atbi‘is-sayyi’atal-hasanata tamhuha.', 'Fear Allah wherever you are, follow a bad deed with a good deed to erase it.', 'Jahan raho Allah se daro, aur burai ke baad neki karo jo usay mita degi.'],
  ['Sahih al-Bukhari', 'Good Manners', '6042', 'Sahih', 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ', 'Al-kalimatut-tayyibatu sadaqah.', 'A good, kind word is charity.', 'Achhi aur meethi baat kehna bhi sadaqah hai.'],
  ['Sahih Muslim', 'Virtue & Manners', '2589', 'Sahih', 'وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ', 'Wa ma tawada‘a ahadun lillahi illa rafa‘ahullah.', 'No one humbles themselves for Allah except that Allah raises them in honor.', 'Jo Allah ke liye jhukta hai Allah us ka maqam buland karta hai.'],
  ['Sahih al-Bukhari', 'Invocations', '6405', 'Sahih', 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ', 'SubhanAllahi wa bihamdihi mi’ata marrah.', 'Whoever says SubhanAllahi wa bihamdihi 100 times a day has their sins forgiven.', 'Rozana 100 martaba SubhanAllahi wa bihamdihi kehne se gunah maaf ho jate hain.'],
  ['Sahih al-Bukhari', 'Good Manners', '6026', 'Sahih', 'لَا تَقَاطَعُوا وَلَا تَدَابَرُوا وَلَا تَبَاغَضُوا', 'La taqata‘u wa la tadabaru wa la tabaghadu.', 'Do not sever ties, turn away from one another, or hate each other.', 'Aapas mein ta‘alluq mat todo aur na nafrat rakho.'],
  ['Sahih Muslim', 'Remembrance', '2700', 'Sahih', 'وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ', 'Wallahu fi ‘awnil-‘abdi ma kanal-‘abdu fi ‘awni akhih.', 'Allah helps a servant as long as the servant helps their brother or sister.', 'Allah bande ki madad mein rehta hai jab tak banda apne bhai ki madad mein rahe.'],
  ['Sahih al-Bukhari', 'Heart-Softeners', '6416', 'Sahih', 'كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ', 'Kun fid-dunya ka-annaka ghareebun aw ‘abiru sabeel.', 'Be in this world as though you were a stranger or a traveler.', 'Dunya mein is tarah raho jaise koi musafir ya ajnabi.'],
  ['Sahih al-Bukhari', 'Invocations', '6340', 'Sahih', 'أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ', 'Aqrabu ma yakunul-‘abdu min Rabbihi wa huwa sajid.', 'The closest a servant comes to their Lord is while in prostration (sujud).', 'Banda apne Rab ke sab se qareeb sajde ki halat mein hota hai.'],
  ['Sahih Muslim', 'Remembrance', '2674', 'Sahih', 'الْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ', 'Alhamdulillahi tamla’ul-meezan.', 'Alhamdulillah fills the scale of good deeds.', 'Alhamdulillah kehna nekiyon ke tarazu ko bhar deta hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '6094', 'Sahih', 'عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ', '‘Alaykum bis-sidq fa-innas-sidqa yahdi ilal-birr.', 'Hold fast to truthfulness, for truthfulness leads to righteousness.', 'Sachai ko lazim pakdo, sachai bhalai ki taraf le jati hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '5984', 'Sahih', 'مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ فَلْيَصِلْ رَحِمَهُ', 'Man ahabba an yubsata lahu fi rizqihi falyasil rahimah.', 'Whoever wants their provision expanded should maintain family ties.', 'Jo rizq mein barkat chahta hai woh silat-e-rahmi (rishtedari) jode rakhe.'],
  ['Sahih al-Bukhari', 'Good Manners', '6114', 'Sahih', 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ', 'Laysash-shadeedu bis-sura‘ah, innamash-shadeedulladhi yamliku nafsahu ‘indal-ghadab.', 'The strong person is not the wrestler, but the one who controls themselves when angry.', 'Taqatwar woh hai jo gusse ke waqt apne aap par qabu rakhe.'],
  ['Sahih al-Bukhari', 'Supplications', '6382', 'Sahih', 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ', 'La hawla wa la quwwata illa billahi kanzun min kunuzil-jannah.', 'La hawla wa la quwwata illa billah is a treasure from the treasures of Paradise.', 'La hawla wa la quwwata illa billah jannat ke khazanon mein se ek khazana hai.'],
  ['Sahih al-Bukhari', 'Belief', '24', 'Sahih', 'الْحَيَاءُ شُعْبَةٌ مِنَ الإِيمَانِ', 'Al-haya’u shu‘batun minal-iman.', 'Modesty is a branch of faith.', 'Haya iman ki ek shaakh hai.'],
  ['Jami‘ at-Tirmidhi', 'Righteousness', '2002', 'Hasan', 'مَا شَيْءٌ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ مِنْ خُلُقٍ حَسَنٍ', 'Ma shay’un athqalu fi meezanil-mu’mini min khuluqin hasan.', 'Nothing is heavier on the believer’s scale than good character.', 'Momin ke tarazu mein achay akhlaq se bhari koi cheez nahi.'],
  ['Sahih Muslim', 'Faith', '37', 'Sahih', 'أَحَبُّ الْكَلَامِ إِلَى اللَّهِ أَرْبَعٌ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ', 'Ahabbul-kalami ilallahi arba‘: SubhanAllah, Alhamdulillah, La ilaha illallah, Allahu Akbar.', 'The most beloved words to Allah are four: SubhanAllah, Alhamdulillah, La ilaha illallah, and Allahu Akbar.', 'Allah ko sab se pasand chaar kalimaat hain.'],
  ['Sahih al-Bukhari', 'Virtues of Quran', '5009', 'Sahih', 'مَن قَرَأَ بِالْآيَتَيْنِ مِنْ آخِرِ سُورَةِ الْبَقَرَةِ فِي لَيْلَةٍ كَفَتَاهُ', 'Man qara’a bil-ayatayni min akhiri suratil-Baqarah fi laylatin kafatah.', 'Whoever recites the last two verses of Surah Al-Baqarah at night, they suffice them.', 'Raat ko Surah Baqarah ki aakhri 2 aayatein padhne se hifazat ho jati hai.'],
  ['Sahih al-Bukhari', 'Good Manners', '6019', 'Sahih', 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ جَارَهُ', 'Falyukrim jarah.', 'Honor your neighbor.', 'Apne padosi ka ikram karo.'],
  ['Sahih al-Bukhari', 'Invocations', '6406', 'Sahih', 'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ ثَقِيلَتَانِ فِي الْمِيزَانِ', 'Kalimatani khafifatani ‘alal-lisan, thaqilatani fil-meezan.', 'Two phrases are light on the tongue, heavy on the scale: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.', 'Do kalimaat zaban par halkay aur tarazu mein nihayat bhari hain.'],
  ['Sahih Muslim', 'Asceticism', '2963', 'Sahih', 'انْظُرُوا إِلَى مَنْ هُوَ أَسْفَلَ مِنْكُمْ', 'Unzhuru ila man huwa asfala minkum.', 'Look at those who have less than you rather than those above you — it helps you stay grateful.', 'Apne se kam halat walon ko dekho taake shukar zinda rahe.'],
  ['Sahih al-Bukhari', 'Supplications', '6324', 'Sahih', 'مَنْ أَحَبَّ لِقَاءَ اللَّهِ أَحَبَّ اللَّهُ لِقَاءَهُ', 'Man ahabba liqa’allahi ahabballahu liqa’ahu.', 'Whoever loves to meet Allah, Allah loves to meet them.', 'Jo Allah se mulaqat ko pasand karta hai Allah us se mulaqat pasand karta hai.'],
  ['Sahih Muslim', 'Virtue & Manners', '2580', 'Sahih', 'المُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ المُؤْمِنِ الضَّعِيفِ', 'Al-mu’minul-qawiyyu khayrun wa ahabbu ilallahi minal-mu’minid-da‘if.', 'A strong believer is better and more beloved to Allah than a weak one — while there is good in both.', 'Mazboot momin Allah ko zyada pasand hai, aur dono mein bhalai hai.'],
  ['Jami‘ at-Tirmidhi', 'Manners', '2516', 'Hasan', 'احْفَظِ اللَّهَ يَحْفَظْكَ', 'Ihfazhillaha yahfazhk.', 'Be mindful of Allah, and He will protect you.', 'Allah ki hifazat karo woh tumhari hifazat karega.'],
  ['Jami‘ at-Tirmidhi', 'Asceticism', '2344', 'Hasan', 'لَوْ أَنَّكُمْ تَوَكَّلْتُمْ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ', 'Law annakum tawakkaltum ‘alallahi haqqa tawakkulihi larazaqakum kama yarzuqut-tayr.', 'If you truly relied upon Allah, He would provide for you as He provides for the birds.', 'Agar tum Allah par sacha bharosa rakho to woh parindon ki tarah rizq dega.'],
  ['Sahih al-Bukhari', 'Invocations', '6346', 'Sahih', 'دَعْوَةُ الْمُسْلِمِ لأَخِيهِ بِظَهْرِ الْغَيْبِ مُسْتَجَابَةٌ', 'Da‘watul-Muslimi li-akhihi bi-zhahril-ghaybi mustajabah.', 'The supplication of a Muslim for their brother or sister in secret is answered.', 'Ghaib mein apne bhai/behen ke liye ki gayi dua qubool hoti hai.'],
  ['Sahih al-Bukhari', 'Heart-Softeners', '6446', 'Sahih', 'لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ', 'Laysal-ghina ‘an kathratil-‘arad, wa lakinnal-ghina ghinan-nafs.', 'True richness is not in having many possessions, but in richness of the soul.', 'Asli amiri maal ki kasrat nahi balke dil ki amiri aur qana‘at hai.'],
  ['Sahih Muslim', 'Repentance', '2747', 'Sahih', 'إِنَّ اللَّهَ يَبْسُطُ يَدَهُ بِاللَّيْلِ لِيَتُوبَ مُسِيءُ النَّهَارِ', 'Innallaha yabsutu yadahu bil-layli li-yatuba musi’un-nahar.', 'Allah extends His mercy by night to accept the repentance of those who sinned by day.', 'Allah raat ko tauba qubool karta hai aur din ko bhi.'],
  ['Sahih al-Bukhari', 'Companions', '3820', 'Sahih', 'اقْرَأْ عَلَيْهَا السَّلَامَ مِنْ رَبِّهَا وَمِنِّي', 'Iqra’ ‘alayhas-salam min Rabbiha wa minni.', 'Angel Jibril told the Prophet ﷺ to convey Salam from Allah and himself to Khadijah (RA).', 'Jibril (AS) ne Khadijah (RA) ko Allah aur apni taraf se salam bheja.'],
  ['Sahih al-Bukhari', 'Fasting', '1904', 'Sahih', 'لِلصَّائِمِ فَرْحَتَانِ', 'Lis-sa’imi farhatan.', 'The fasting person has two moments of joy: breaking the fast and meeting their Lord.', 'Roza-dar ke liye do khushiyan hain: iftar aur Rab se mulaqat.'],
  ['Sahih al-Bukhari', 'Supplications', '6349', 'Sahih', 'أَسْأَلُ اللَّهَ الْعَفْوَ وَالْعَافِيَةَ', 'As’alullahal-‘afwa wal-‘afiyah.', 'Ask Allah for pardon and wellbeing — nothing better is given after certainty of faith.', 'Allah se maafi aur aafiyat maanga karo.'],
  ['Sahih Muslim', 'Charity', '1009', 'Sahih', 'اتَّقُوا الشُّحَّ فَإِنَّ الشُّحَّ أَهْلَكَ مَنْ كَانَ قَبْلَكُمْ', 'Ittaqush-shuhh.', 'Guard against greed and stinginess.', 'Bukhul aur lalach se bacho.'],
  ['Sahih al-Bukhari', 'Good Manners', '6075', 'Sahih', 'لَا يُلْدَغُ الْمُؤْمِنُ مِنْ جُحْرٍ وَاحِدٍ مَرَّتَيْنِ', 'La yuldaghul-mu’minu min juhrin wahidin marratayn.', 'A believer is wise and does not get stung from the same hole twice.', 'Momin samajhdar hota hai, ek ghalti dobara nahi dohrata.'],
  ['Jami‘ at-Tirmidhi', 'Descriptions', '2459', 'Hasan', 'الدُّعَاءُ هُوَ الْعِبَادَةُ', 'Ad-du‘a’u huwal-‘ibadah.', 'Supplication (Dua) is the essence of worship.', 'Dua hi ibadat hai.'],
  ['Sahih Muslim', 'Mosques', '657', 'Sahih', 'الصَّدَقَةُ بُرْهَانٌ', 'As-sadaqatu burhan.', 'Charity is proof of sincere faith.', 'Sadaqah iman ki daleel hai.'],
  ['Sahih al-Bukhari', 'Knowledge', '3461', 'Sahih', 'بَلِّغُوا عَنِّي وَلَوْ آيَةً', 'Ballighu ‘anni walaw ayah.', 'Convey from me, even if it is just one verse.', 'Meri taraf se pahuncha do chahay ek hi ayat ho.'],
  ['Sahih Muslim', 'Virtue & Manners', '2577', 'Sahih', 'إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ', 'Innallaha Rafiqun yuhibbur-rifqa fil-amri kullih.', 'Allah is Gentle and loves gentleness in all matters.', 'Allah narm hai aur har kaam mein narmi pasand karta hai.'],
  ['Sahih al-Bukhari', 'Manners', '6122', 'Sahih', 'سَدِّدُوا وَقَارِبُوا', 'Saddidu wa qaribu.', 'Aim for what is right, be balanced, and stay hopeful.', 'Seedhi raah ikhtiyar karo, aitdal se chalo aur khush raho.'],
];

export const CURATED_65_HADITHS: HadithItem[] = RAW_65.map(
  ([book, chapter, number, grade, arabic, transliteration, en, ro], idx) => ({
    id: idx + 1,
    book,
    chapter,
    number,
    grade,
    arabic,
    transliteration,
    translation: {
      en,
      ro,
      hi: ro,
      ar: arabic,
      ur: ro,
    },
    apiCollection: book.includes('Bukhari') ? 'eng-bukhari' : book.includes('Muslim') ? 'eng-muslim' : undefined,
    apiNumber: /^\d+$/.test(number) ? parseInt(number, 10) : undefined,
  })
);

export const DAWAH_HADITHS: HadithItem[] = [
  CURATED_65_HADITHS[62], // Ballighu anni walaw ayah
  CURATED_65_HADITHS[20], // Yassiru wa la tu'assiru
  CURATED_65_HADITHS[14], // Gentleness beautifies everything
  CURATED_65_HADITHS[15], // Smile is charity
  CURATED_65_HADITHS[29], // Good word is charity
];

export async function enhanceHadithOnline(item: HadithItem): Promise<string | null> {
  if (!item.apiCollection || !item.apiNumber || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    return null;
  }
  try {
    const res = await fetch(
      `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${item.apiCollection}/${item.apiNumber}.json`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const txt = json?.hadiths?.[0]?.text;
    return typeof txt === 'string' && txt.length > 10 && txt.length < 480 ? txt : null;
  } catch {
    return null;
  }
}
