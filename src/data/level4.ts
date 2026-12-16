import { IqraPage } from '../types/curriculum';

function buildPage(
  pageNumber: number,
  tierCode: string,
  tierTitle: string,
  title: string,
  instruction: string,
  makhrajFocus: string,
  rows: { arabic: string; latin: string; note?: string }[][],
  isEvaluation = false,
  isExamPage = false,
  examPart?: 1 | 2
): IqraPage {
  const recitationSample = rows
    .slice(0, 2)
    .map((r) => r.map((t) => t.arabic).join(' '))
    .join(' ، ')
    .slice(0, 480);
  return {
    level: 4,
    pageNumber,
    tierCode,
    tierTitle,
    title,
    instruction,
    makhrajFocus,
    rows,
    recitationSample,
    isEvaluation,
    ...(isExamPage ? { isExamPage: true, examPart } : {}),
  };
}

export const LEVEL_4_PAGES: IqraPage[] = [
  buildPage(
    1,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Mad Wajib Muttashil (4–5 Harakat)',
    'Mad Thabi’i bertemu Hamzah (ء) dalam SATU kata. Dibaca panjang 4 hingga 5 harakat secara konsisten.',
    'Jaga kestabilan suara tanpa bergetar selama menahan panjang.',
    [
      [
        { arabic: 'جَاءَ', latin: 'Jaaaa-a (4-5 ketukan)' },
        { arabic: 'سَاءَ', latin: 'Saaaa-a' },
        { arabic: 'شَاءَ', latin: 'Syaaaa-a' },
      ],
      [
        { arabic: 'السَّمَاءِ', latin: 'As-sa-maaaa-i' },
        { arabic: 'الْمَلٰئِكَةُ', latin: 'Al-ma-laaaa-i-ka-tu' },
        { arabic: 'سُوءَ', latin: 'Suuuu-a' },
      ],
      [
        { arabic: 'اِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ', latin: 'I-dzaa jaaaa-a nash-rul-laa-hi wal-fath' },
      ],
      [
        { arabic: 'الْمَاءِ', latin: 'Al-maaaa-i' },
        { arabic: 'جِيءَ', latin: 'Jiiii-a' },
        { arabic: 'هَنِيئًا', latin: 'Ha-niiii-an' },
      ],
      [
        { arabic: 'أُولٰئِكَ', latin: 'U-laaaa-i-ka' },
        { arabic: 'بُرَءَاءُ', latin: 'Bu-ra-aaaa-u' },
        { arabic: 'حُنَفَاءَ', latin: 'Hu-na-faaaa-a' },
      ],
      [
        { arabic: 'وَالسَّمَاءِ وَالطَّارِقِ ۝ وَمَا أَدْرٰىكَ مَا الطَّارِقُ ۝', latin: 'Was-sa-maaaa-i wath-thaa-riq. Wa maaaa ad-raa-ka math-thaa-riq.' },
      ],
    ]
  ),
  buildPage(
    2,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Mad Jaiz Munfashil (4–5 Harakat)',
    'Mad Thabi’i di akhir kata bertemu Hamzah di awal kata berikutnya. Panjangnya 4–5 harakat.',
    'Samakan panjangnya dengan Mad Wajib Muttashil agar bacaan rapi.',
    [
      [
        { arabic: 'يَا اَيُّهَا', latin: 'Yaaaa ay-yu-haa' },
        { arabic: 'اِنَّا اَعْطَيْنَاكَ', latin: 'In-naaaa a‘-thai-naa-ka' },
        { arabic: 'فِى اَنْفُسِكُمْ', latin: 'Fiiii an-fu-si-kum' },
      ],
      [
        { arabic: 'قُوْا اَنْفُسَكُمْ', latin: 'Quuuu an-fu-sa-kum' },
        { arabic: 'بِمَا اُنْزِلَ', latin: 'Bi-maaaa un-zi-la' },
      ],
      [
        { arabic: 'لَا اَعْبُدُ مَا تَعْبُدُونَ', latin: 'Laaaa a‘-bu-du maa ta‘-bu-duun' },
      ],
      [
        { arabic: 'تُوبُوا اِلَى اللّٰهِ', latin: 'Tuu-buuuu i-lal-laah' },
        { arabic: 'اِنِّى اَخَافُ', latin: 'In-niiii a-khaa-fu' },
        { arabic: 'قَالُوا اٰمَنَّا', latin: 'Qaa-luuuu aa-man-naa' },
      ],
      [
        { arabic: 'وَمَا اُنزِلَ مِن قَبْلِكَ', latin: 'Wa maaaa un-zi-la ming-qab-lik' },
        { arabic: 'فِى اَحْسَنِ تَقْوِيمٍ', latin: 'Fiiii ah-sa-ni taq-wiim' },
      ],
      [
        { arabic: 'يَا اَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ', latin: 'Yaaaa ay-yu-han-naa-su‘-bu-duu rab-ba-kum' },
      ],
    ]
  ),
  buildPage(
    3,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Mad Aridh Lissukun & Mad Lin Saat Waqaf',
    'Mad Thabi’i atau huruf Lin sebelum huruf terakhir yang dimatikan karena berhenti (waqaf): boleh 2, 4, atau 6 harakat.',
    'Pilih panjang yang seragam di setiap akhir ayat (umumnya 4 harakat).',
    [
      [
        { arabic: 'الْعَالَمِينَ ۝', latin: 'Al-‘aa-la-miiiin' },
        { arabic: 'نَسْتَعِينُ ۝', latin: 'Nas-ta-‘iiiin' },
        { arabic: 'يُؤْمِنُونَ ۝', latin: 'Yu’-mi-nuuuun' },
      ],
      [
        { arabic: 'الْبَيْتِ ۝', latin: 'Al-baiiit (Mad Lin)' },
        { arabic: 'خَوْفٍ ۝', latin: 'Khauuuf (Mad Lin)' },
        { arabic: 'قُرَيْشٍ ۝', latin: 'Qu-raiisy' },
      ],
      [
        { arabic: 'اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِينُ', latin: 'Iy-yaa-ka na‘-bu-du wa iy-yaa-ka nas-ta-‘iiiin' },
      ],
      [
        { arabic: 'الْمُسْتَقِيمَ ۝', latin: 'Al-mus-ta-qiiiim' },
        { arabic: 'الْمُفْلِحُونَ ۝', latin: 'Al-muf-li-huuuun' },
        { arabic: 'الرَّحِيمِ ۝', latin: 'Ar-ra-hiiiim' },
      ],
      [
        { arabic: 'وَالصَّيْفِ ۝', latin: 'Wash-shaiiiif (Mad Lin)' },
        { arabic: 'لَيَالٍ عَشْرٍ — وَالْيَوْمِ ۝', latin: 'Wal-yauuuum (Mad Lin)' },
      ],
      [
        { arabic: 'فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِى اَطْعَمَهُمْ مِنْ جُوعٍ وَاٰمَنَهُمْ مِنْ خَوْفٍ ۝', latin: 'Fal-ya‘-bu-duu rab-ba haa-dzal-baiiit. Al-la-dzii ath-‘a-ma-hum-ming-juu-‘iw-wa aa-ma-na-hum-min khauuuf.' },
      ],
    ]
  ),
  buildPage(
    4,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Mad Iwadh (Berhenti pada Fathatain)',
    'Berhenti (waqaf) pada huruf berharakat Fathatain (kecuali Ta Marbuthah ةً): tanwin hilang dan dibaca panjang 2 harakat.',
    'Contoh: عَلِيمًا dibaca "‘Aliimaa" saat berhenti.',
    [
      [
        { arabic: 'عَلِيمًا حَكِيمًا ۝', latin: '‘A-lii-man ha-kii-maa' },
        { arabic: 'غَفُورًا رَحِيمًا ۝', latin: 'Gha-fuu-rar-ra-hii-maa' },
      ],
      [
        { arabic: 'اَفْوَاجًا ۝', latin: 'Af-waa-jaa' },
        { arabic: 'تَوَّابًا ۝', latin: 'Taw-waa-baa' },
        { arabic: 'سُبَاتًا ۝', latin: 'Su-baa-taa' },
      ],
      [
        { arabic: 'رَحْمَةً ۝', latin: 'Rah-mah (Ta Marbuthah jadi Ha mati)' },
        { arabic: 'نِعْمَةً ۝', latin: 'Ni‘-mah' },
      ],
      [
        { arabic: 'ضَبْحًا ۝', latin: 'Dhab-haa' },
        { arabic: 'قَدْحًا ۝', latin: 'Qad-haa' },
        { arabic: 'صُبْحًا ۝', latin: 'Shub-haa' },
      ],
      [
        { arabic: 'نَقْعًا ۝', latin: 'Naq-‘aa' },
        { arabic: 'جَمْعًا ۝', latin: 'Jam-‘aa' },
        { arabic: 'جَنَّةً ۝', latin: 'Jan-nah (Ha mati)' },
      ],
      [
        { arabic: 'وَاَرْسَلْنَا عَلَيْهِمْ سَحَابًا مِدْرَارًا ۝', latin: 'Wa ar-sal-naa ‘a-lai-him sa-haa-bam mid-raa-raa' },
      ],
    ]
  ),
  buildPage(
    5,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Mad Shilah Qashirah (2 Harakat) & Thawilah (4–5 Harakat)',
    'Kata ganti Ha Dhamir (ـهٗ / ـهٖ) di antara dua huruf hidup: dibaca 2 harakat (Qashirah), atau 4–5 harakat jika bertemu Hamzah (Thawilah).',
    'Perhatikan tanda waw kecil atau ya kecil setelah huruf Ha.',
    [
      [
        { arabic: 'لَهٗ مَا فِى السَّمٰوٰتِ', latin: 'La-huu maa fis-sa-maa-waat' },
        { arabic: 'بِهٖ عَلِيمٌ', latin: 'Bi-hii ‘a-lii-mun' },
      ],
      [
        { arabic: 'مَالُهٗ اَخْلَدَهُ', latin: 'Maa-lu-huuuu akh-la-dah (Thawilah)' },
        { arabic: 'عِنْدَهٗ اِلَّا', latin: '‘In-da-huuuu il-laa (Thawilah)' },
      ],
      [
        { arabic: 'فِيْهِ هُدًى', latin: 'Fii-hi hu-dan (tidak panjang karena didahului sukun)' },
      ],
      [
        { arabic: 'اِنَّهٗ كَانَ تَوَّابًا', latin: 'In-na-huu kaa-na taw-waa-baa' },
        { arabic: 'فَاُمُّهٗ هَاوِيَةٌ', latin: 'Fa um-mu-huu haa-wi-yah' },
      ],
      [
        { arabic: 'يَحْسَبُ اَنَّ مَالَهٗ اَخْلَدَهُ', latin: 'Yah-sa-bu an-na maa-la-huuuu akh-la-dah' },
        { arabic: 'اَوْثَاقَهٗ اَحَدٌ', latin: 'Au-tsaa-qa-huuuu a-had' },
      ],
      [
        { arabic: 'فَعَلَيْهِ كِفْلٌ — مِنْهُ اٰيَاتٌ', latin: 'Fa ‘a-lai-hi kif-lun — min-hu aa-yaa-tun', note: 'Ha setelah sukun dibaca 1 harakat' },
      ],
    ]
  ),
  buildPage(
    6,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Mad Badal & Mad Tamkin',
    'Mad Badal: Hamzah bertemu Alif/Waw/Ya mati (اٰمَنُوا) dibaca 2 harakat. Mad Tamkin: dua Ya bertemu, yang pertama bertasydid kasrah (حُيِّيْتُمْ).',
    'Pastikan tasydid pada Mad Tamkin tetap ditekan sebelum memanjangkan 2 harakat.',
    [
      [
        { arabic: 'اٰمَنُوا', latin: 'Aa-ma-nuu' },
        { arabic: 'اُوتُوا', latin: 'Uu-tuu' },
        { arabic: 'اِيمَانًا', latin: 'Ii-maa-nan' },
      ],
      [
        { arabic: 'حُيِّيتُمْ', latin: 'Huy-yii-tum' },
        { arabic: 'فِى اُمِّيِّينَ', latin: 'Fil um-miy-yii-na' },
        { arabic: 'النَّبِيِّينَ', latin: 'An-na-biy-yii-na' },
      ],
      [
        { arabic: 'وَالَّذِينَ اٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ', latin: 'Wal-la-dzii-na aa-ma-nuu wa ‘a-mi-lush-shaa-li-haat' },
      ],
      [
        { arabic: 'اٰدَمَ', latin: 'Aa-da-ma' },
        { arabic: 'اُوْذُوا', latin: 'Uu-dzuu' },
        { arabic: 'اِيلَافِهِمْ', latin: 'Ii-laa-fi-him' },
      ],
      [
        { arabic: 'رَبَّانِيِّينَ', latin: 'Rab-baa-niy-yii-na' },
        { arabic: 'حَوَارِيِّينَ', latin: 'Ha-waa-riy-yii-na' },
        { arabic: 'وَلِيِّىَ اللّٰهُ', latin: 'Wa-liy-yi-yal-laah' },
      ],
      [
        { arabic: 'وَاِذَا حُيِّيتُمْ بِتَحِيَّةٍ فَحَيُّوا بِاَحْسَنَ مِنْهَا', latin: 'Wa i-dzaa huy-yii-tum bi-ta-hiy-ya-tin fa hay-yuu bi-ah-sa-na min-haa' },
      ],
    ]
  ),
  buildPage(
    7,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Latihan Keseimbangan Panjang Mad (2 vs 4–5 Harakat)',
    'Bedakan secara teliti huruf panjang 2 harakat dan 4–5 harakat dalam satu ayat.',
    'Gunakan ketukan jari batin agar durasi mad presisi.',
    [
      [
        { arabic: 'اُوْلٰئِكَ هُمُ الْمُفْلِحُونَ', latin: 'U-laaaa-i-ka hu-mul-muf-li-huun' },
        { arabic: 'سَوَاءٌ عَلَيْهِمْ', latin: 'Sa-waaaa-un ‘a-lai-him' },
      ],
      [
        { arabic: 'بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ', latin: 'Bi-maaaa un-zi-la i-lai-ka wa maaaa un-zi-la ming-qab-lik' },
      ],
      [
        { arabic: 'اِنَّا اَنْزَلْنَاهُ فِى لَيْلَةِ الْقَدْرِ', latin: 'In-naaaa an-zal-naa-hu fii lai-la-til-qadr' },
        { arabic: 'وَمَا اَدْرٰىكَ مَا لَيْلَةُ الْقَدْرِ', latin: 'Wa maaaa ad-raa-ka maa lai-la-tul-qadr' },
      ],
      [
        { arabic: 'قَالُوا يَا مُوسٰى اِنَّا لَنْ نَدْخُلَهَا اَبَدًا', latin: 'Qaa-luu yaa Muu-saaaa in-naa lan-nad-khu-la-haaaa a-ba-daa' },
      ],
      [
        { arabic: 'فِيهَا عَيْنٌ جَارِيَةٌ ۝ فِيهَا سُرُرٌ مَرْفُوعَةٌ ۝', latin: 'Fii-haa ‘ai-nun jaa-ri-yah. Fii-haa su-ru-rum-mar-fuu-‘ah.' },
      ],
      [
        { arabic: 'جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِى مِنْ تَحْتِهَا الْاَنْهَارُ', latin: 'Ja-zaaaa-u-hum ‘in-da rab-bi-him jan-naa-tu ‘ad-nin taj-rii min tah-ti-hal-an-haar' },
      ],
    ]
  ),
  buildPage(
    8,
    '4A',
    'Tingkat 4A: Mad Far’i (Bacaan Panjang Lanjutan)',
    'Evaluasi Tingkat 4A (Mad Far’i)',
    'Uji keakuratan panjang Mad Wajib, Mad Jaiz, Mad Aridh, Mad Iwadh, dan Mad Shilah.',
    'Pastikan huruf pendek tetap dibaca 1 harakat.',
    [
      [
        { arabic: 'قُلْ يَا اَيُّهَا الْكَافِرُونَ ۝', latin: 'Qul yaaaa ay-yu-hal-kaa-fi-ruuun' },
        { arabic: 'وَلَا اَنْتُمْ عَابِدُونَ مَا اَعْبُدُ ۝', latin: 'Wa laaaa an-tum ‘aa-bi-duu-na maaaa a‘-bud' },
      ],
      [
        { arabic: 'اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ ۝', latin: 'In-na syaa-ni-a-ka hu-wal-ab-tar' },
      ],
      [
        { arabic: 'اِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝', latin: 'I-dzaa jaaaa-a nash-rul-laa-hi wal-fath' },
        { arabic: 'اِنَّهٗ كَانَ تَوَّابًا ۝', latin: 'In-na-huu kaa-na taw-waa-baa' },
      ],
      [
        { arabic: 'وَاٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ ۝', latin: 'Wa aa-ma-nuu wa ‘a-mi-lush-shaa-li-haaat' },
      ],
      [
        { arabic: 'كَلَّا اِنَّ الْاِنْسَانَ لَيَطْغٰى ۝ اَنْ رَّاٰهُ اسْتَغْنٰى ۝', latin: 'Kal-laaaa in-nal-in-saa-na la-yath-ghaa. Ar-ra-aa-hus-tagh-naa.' },
      ],
      [
        { arabic: 'اِنَّ اِلٰى رَبِّكَ الرُّجْعٰى ۝', latin: 'In-na i-laa rab-bi-kar-ruj-‘aa' },
      ],
    ],
    true
  ),
  buildPage(
    9,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Mad Lazim Mutsaqqal Kilmi (6 Harakat + Tasydid)',
    'Mad bertemu huruf bertasydid dalam satu kata. Dibaca panjang penuh 6 harakat lalu ditekan masuk ke tasydid.',
    'Contoh paling terkenal ada di akhir Surat Al-Fatihah.',
    [
      [
        { arabic: 'وَلَا الضَّالِّينَ', latin: 'Wa ladh-dhaaaaaal-liiiin (6 ketukan)' },
        { arabic: 'الْحَاقَّةُ', latin: 'Al-haaaaaaq-qah' },
      ],
      [
        { arabic: 'الطَّامَّةُ', latin: 'Ath-thaaaaaam-mah' },
        { arabic: 'الصَّاخَّةُ', latin: 'Ash-shaaaaaakh-khah' },
      ],
      [
        { arabic: 'أَتُحَاجُّونِّى فِى اللّٰهِ', latin: 'A-tu-haaaaaj-juuun-nii fil-laah' },
      ],
      [
        { arabic: 'دَابَّةٍ', latin: 'Daaaaaab-ba-tin' },
        { arabic: 'كَافَّةً', latin: 'Kaaaaaaf-fa-tan' },
        { arabic: 'ضَالًّا', latin: 'Dhaaaaaal-lan' },
      ],
      [
        { arabic: 'حَاجُّوكُمْ', latin: 'Haaaaaj-juu-kum' },
        { arabic: 'يَحَاضُّونَ', latin: 'Ya-haaaaadh-dhuun' },
        { arabic: 'تَأْمُرُونِّى', latin: 'Ta’-mu-ruuuuun-nii' },
      ],
      [
        { arabic: 'الْحَاقَّةُ ۝ مَا الْحَاقَّةُ ۝ وَمَا اَدْرٰىكَ مَا الْحَاقَّةُ ۝', latin: 'Al-haaaaaaq-qah. Mal-haaaaaaq-qah. Wa maaaa ad-raa-ka mal-haaaaaaq-qah.' },
      ],
    ]
  ),
  buildPage(
    10,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Mad Lazim Mukhaffaf Kilmi & Mad Farq',
    'Mad bertemu huruf sukun asli atau Hamzah istifham pada kata اٰلْاٰنَ dan اٰللّٰهُ. Dibaca 6 harakat.',
    'Hanya muncul di beberapa tempat khusus dalam Al-Qur’an.',
    [
      [
        { arabic: 'اٰلْاٰنَ وَقَدْ عَصَيْتَ', latin: 'Aaaaaal-aa-na wa qad ‘a-shai-ta' },
        { arabic: 'قُلْ اٰللّٰهُ اَذِنَ لَكُمْ', latin: 'Qul aaaaaal-laa-hu a-dzi-na la-kum' },
      ],
      [
        { arabic: 'قُلْ اٰلذَّكَرَيْنِ', latin: 'Qul aaaaaadz-dza-ka-rain' },
      ],
      [
        { arabic: 'اٰلْاٰنَ وَقَدْ كُنْتُمْ بِهٖ تَسْتَعْجِلُونَ', latin: 'Aaaaaal-aa-na wa qad kung-tum bi-hii tas-ta‘-ji-luun' },
      ],
      [
        { arabic: 'اٰللّٰهُ خَيْرٌ اَمَّا يُشْرِكُونَ', latin: 'Aaaaaal-laa-hu khai-run am-maa yusy-ri-kuun' },
      ],
      [
        { arabic: 'قُلْ اٰلذَّكَرَيْنِ حَرَّمَ اَمِ الْاُنْثَيَيْنِ', latin: 'Qul aaaaaadz-dza-ka-rai-ni har-ra-ma a-mil-un-tsa-yain' },
      ],
      [
        { arabic: 'فَطُولُ الْمَدِّ سِتُّ حَرَكَاتٍ بِاتِّفَاقٍ', latin: 'Panjang Mad Lazim & Farq tetap tepat 6 harakat', note: 'Kaidah konsisten 6 harakat' },
      ],
    ]
  ),
  buildPage(
    11,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Fawatihus Suwar: Huruf Pembuka Surat (2 Harakat)',
    'Huruf pembuka surat kelompok حَىٌّ طَهُرَ (ح ي ط هـ ر) dibaca sesuai nama hurufnya sepanjang 2 harakat saja.',
    'Contoh: طٰهٰ dibaca "Thaa Haa", يٰسٓ dibaca "Yaa Siiiiiin".',
    [
      [
        { arabic: 'طٰهٰ', latin: 'Thaa Haa (2-2)' },
        { arabic: 'حٰمٓ', latin: 'Haa Miiiiiim (2-6)' },
        { arabic: 'يٰسٓ', latin: 'Yaa Siiiiiin (2-6)' },
      ],
      [
        { arabic: 'طٰسٓ', latin: 'Thaa Siiiiiin (2-6)' },
        { arabic: 'اَلٰرٰ', latin: 'A-lif Laaaaaam Raa (0-6-2)' },
      ],
      [
        { arabic: 'طٰهٰ ۝ مَا اَنْزَلْنَا عَلَيْكَ الْقُرْاٰنَ لِتَشْقٰى ۝', latin: 'Thaa Haa. Maaaa an-zal-naa ‘a-lai-kal-qur-aa-na li-tasy-qaa.' },
      ],
      [
        { arabic: 'يٰسٓ ۝ وَالْقُرْاٰنِ الْحَكِيمِ ۝', latin: 'Yaa Siiiiiin. Wal-qur-aa-nil-ha-kiim.' },
      ],
      [
        { arabic: 'حٰمٓ ۝ تَنْزِيلُ الْكِتٰبِ مِنَ اللّٰهِ الْعَزِيزِ الْعَلِيمِ ۝', latin: 'Haa Miiiiiim. Tan-zii-lul-ki-taa-bi mi-nal-laa-hil-‘a-zii-zil-‘a-liim.' },
      ],
      [
        { arabic: 'الٰرٰ ۚ تِلْكَ اٰيَاتُ الْكِتٰبِ الْحَكِيمِ ۝', latin: 'Alif Laaaaaam Raa. Til-ka aa-yaa-tul-ki-taa-bil-ha-kiim.' },
      ],
    ]
  ),
  buildPage(
    12,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Fawatihus Suwar: Mad Lazim Harfi (6 Harakat)',
    'Huruf kelompok نَقَصَ عَسَلُكُمْ (ن ق ص ع س ل ك م) dibaca panjang 6 harakat. Yang bertanda Mutsaqqal didengungkan.',
    'Perhatikan pada الٓمٓ: antara Lam dan Mim ada idgham berdengung.',
    [
      [
        { arabic: 'الٓمٓ', latin: 'Alif Laaaaaam-Miiiiiim' },
        { arabic: 'الٓمٓصٓ', latin: 'Alif Laaaaaam-Miiiiiim Shaaaaaad' },
      ],
      [
        { arabic: 'كٓهٰيٰعٓصٓ', latin: 'Kaaaaaaf Haa Yaa ‘Aiiiiiiin Shaaaaaad' },
        { arabic: 'قٓ', latin: 'Qaaaaaaf' },
        { arabic: 'نٓ', latin: 'Nuuuuuun' },
      ],
      [
        { arabic: 'قٓ ۚ وَالْقُرْاٰنِ الْمَجِيدِ ۝', latin: 'Qaaaaaaf. Wal-qur-aa-nil-ma-jiid.' },
      ],
      [
        { arabic: 'نٓ ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ ۝', latin: 'Nuuuuuun. Wal-qa-la-mi wa maa yas-thu-ruun.' },
      ],
      [
        { arabic: 'صٓ ۚ وَالْقُرْاٰنِ ذِى الذِّكْرِ ۝', latin: 'Shaaaaaad. Wal-qur-aa-ni dzidz-dzikr.' },
      ],
      [
        { arabic: 'كٓهٰيٰعٓصٓ ۝ ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهٗ زَكَرِيَّا ۝', latin: 'Kaaaaaaf Haa Yaa ‘Aiiiiiiin Shaaaaaad. Dzik-ru rah-ma-ti rab-bi-ka ‘ab-da-huu Za-ka-riy-yaa.' },
      ],
    ]
  ),
  buildPage(
    13,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Latihan Membaca Fawatihus Suwar Lengkap',
    'Bacalah huruf pembuka surat dengan tenang, ukur panjang 6 harakat, 2 harakat, dan dengungnya.',
    'Alif selalu dibaca "Alif" tanpa mad.',
    [
      [
        { arabic: 'طٰسٓمٓ', latin: 'Thaa Siiiiiim-Miiiiiim' },
        { arabic: 'الٓمٓرٰ', latin: 'Alif Laaaaaam-Miiiiiim Raa' },
      ],
      [
        { arabic: 'عٓسٓقٓ', latin: '‘Aiiiiiiin Siiiiiing-Qaaaaaaf' },
        { arabic: 'صٓ', latin: 'Shaaaaaad' },
      ],
      [
        { arabic: 'حٰمٓ ۝ عٓسٓقٓ ۝', latin: 'Haa Miiiiiim. ‘Aiiiiiiin-Siiiiiing-Qaaaaaaf.' },
      ],
      [
        { arabic: 'طٰسٓمٓ ۝ تِلْكَ اٰيَاتُ الْكِتٰبِ الْمُبِينِ ۝', latin: 'Thaa Siiiiiim-Miiiiiim. Til-ka aa-yaa-tul-ki-taa-bil-mu-biin.' },
      ],
      [
        { arabic: 'طٰسٓ ۚ تِلْكَ اٰيَاتُ الْقُرْاٰنِ وَكِتٰبٍ مُبِينٍ ۝', latin: 'Thaa Siiiiiin. Til-ka aa-yaa-tul-qur-aa-ni wa ki-taa-bim mu-biin.' },
      ],
      [
        { arabic: 'الٓمٓ ۝ اَحَسِبَ النَّاسُ اَنْ يُتْرَكُوا اَنْ يَقُولُوا اٰمَنَّا', latin: 'Alif Laaaaaam-Miiiiiim. A-ha-si-ban-naa-su ay-yut-ra-kuuuu ay-ya-quu-luuuu aa-man-naa' },
      ],
    ]
  ),
  buildPage(
    14,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Alif yang Dianggap Tidak Ada (Shifr Mustadir & Mustathil)',
    'Tanda bulatan kecil di atas Alif/Waw/Ya berarti huruf tersebut tidak dibaca panjang (dianggap tidak ada).',
    'Contoh: اَنَا۠ dibaca pendek "Ana" saat disambung.',
    [
      [
        { arabic: 'اَنَا۠ خَيْرٌ مِنْهُ', latin: 'A-na khai-rum-min-hu (pendek)' },
        { arabic: 'وَلَا اَنَا۠ عَابِدٌ', latin: 'Wa laaaa a-na ‘aa-bi-dun' },
      ],
      [
        { arabic: 'اُوْلٰئِكَ', latin: 'U-laaaa-i-ka (Waw tidak dibaca panjang)' },
        { arabic: 'ثَمُوْدَا۠', latin: 'Tsa-muu-da' },
      ],
      [
        { arabic: 'لٰكِنَّا۠ هُوَ اللّٰهُ رَبِّى', latin: 'Laa-kin-na hu-wal-laa-hu rab-bii (Mustathil: pendek saat washal)' },
      ],
      [
        { arabic: 'سَلَاسِلَا۠ وَاَغْلَالًا', latin: 'Sa-laa-si-la wa agh-laa-laa (pendek saat washal)' },
        { arabic: 'قَوَارِيرَا۠', latin: 'Qa-waa-rii-ra' },
      ],
      [
        { arabic: 'وَاُلُو الْاَمْرِ', latin: 'Wa u-lul-am-ri (Waw tidak dipanjangkan)' },
        { arabic: 'لِتَتْلُوَا۠ عَلَيْهِمْ', latin: 'Li-tat-lu-wa ‘a-lai-him' },
      ],
      [
        { arabic: 'اِنِّى اَنَا۠ رَبُّكَ فَاخْلَعْ نَعْلَيْكَ', latin: 'In-niiii a-na rab-bu-ka fakh-la‘ na‘-laik' },
      ],
    ]
  ),
  buildPage(
    15,
    '4B',
    'Tingkat 4B: Mad Lazim & Fawatihus Suwar',
    'Evaluasi Tingkat 4B (Mad Lazim & Pembuka Surat)',
    'Uji kemampuan membaca bacaan panjang 6 harakat dan seluruh variasi Fawatihus Suwar.',
    'Jaga panjang yang konsisten dan dengung antar huruf.',
    [
      [
        { arabic: 'الٓمٓ ۝ ذٰلِكَ الْكِتٰبُ لَا رَيْبَ فِيهِ هُدًى لِلْمُتَّقِينَ', latin: 'Alif Laam-Miim. Dzaa-li-kal-ki-taa-bu laa rai-ba fii-hi hu-dal-lil-mut-ta-qiin' },
      ],
      [
        { arabic: 'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', latin: 'Ghai-ril-magh-dhuu-bi ‘a-lai-him wa ladh-dhaaall-liiiin' },
      ],
      [
        { arabic: 'الٓمٓصٓ ۝ كِتٰبٌ اُنْزِلَ اِلَيْكَ فَلَا يَكُنْ فِى صَدْرِكَ حَرَجٌ مِنْهُ', latin: 'Alif Laaaaaam-Miiiiiim-Shaaaaaad. Ki-taa-bun un-zi-la i-lai-ka fa laa ya-kun fii shad-ri-ka ha-ra-jum-minh.' },
      ],
      [
        { arabic: 'اٰلْاٰنَ وَقَدْ عَصَيْتَ قَبْلُ وَكُنْتَ مِنَ الْمُفْسِدِينَ', latin: 'Aaaaaal-aa-na wa qad ‘a-shai-ta qab-lu wa kung-ta mi-nal-muf-si-diin' },
      ],
      [
        { arabic: 'فَاِذَا جَاءَتِ الطَّامَّةُ الْكُبْرٰى ۝', latin: 'Fa i-dzaa jaaaa-a-tith-thaaaaaam-ma-tul-kub-raa.' },
      ],
      [
        { arabic: 'عٓسٓقٓ ۝ كَذٰلِكَ يُوحِى اِلَيْكَ وَالَى الَّذِينَ مِنْ قَبْلِكَ اللّٰهُ الْعَزِيزُ الْحَكِيمُ', latin: '‘Aiiiiiiin-Siiiiiing-Qaaaaaaf. Ka-dzaa-li-ka yuu-hiiii i-lai-ka wa i-lal-la-dzii-na ming-qab-li-kal-laa-hul-‘a-zii-zul-ha-kiim.' },
      ],
    ],
    true
  ),
  buildPage(
    16,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Mengenal Tanda-Tanda Waqaf dalam Mushaf',
    'Pahami arti tanda berhenti agar tidak merusak makna ayat saat mengambil napas.',
    'م (Waqaf Lazim: harus berhenti), لا (Jangan berhenti), ج (Boleh berhenti/lanjut), قلى (Lebih utama berhenti), صلى (Lebih utama lanjut).',
    [
      [
        { arabic: 'مـ (وقف لازم)', latin: 'Wajib Berhenti', note: 'Berhenti agar makna tidak rusak' },
        { arabic: 'لا (عدم الوقف)', latin: 'Dilarang Berhenti', note: 'Teruskan bacaan' },
        { arabic: 'ج (وقف جائز)', latin: 'Boleh Berhenti / Lanjut', note: 'Seimbang' },
      ],
      [
        { arabic: 'قلى (الوقف أولى)', latin: 'Utama Berhenti', note: 'Lebih baik waqaf' },
        { arabic: 'صلى (الوصل أولى)', latin: 'Utama Lanjut', note: 'Lebih baik washal' },
        { arabic: '؞ ؞ (تعانق)', latin: 'Mu’anaqah', note: 'Berhenti di salah satu titik tiga' },
      ],
      [
        { arabic: 'اِنَّمَا يَسْتَجِيبُ الَّذِينَ يَسْمَعُونَ ۘ وَالْمَوْتٰى يَبْعَثُهُمُ اللّٰهُ', latin: 'In-na-maa yas-ta-jii-bul-la-dzii-na yas-ma-‘uun [Waqaf Lazim], wal-mau-taa yab-‘a-tsu-hu-mul-laah' },
      ],
      [
        { arabic: 'لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ', latin: 'Laa rai-ba fiih [atau laa raib], hu-dal-lil-mut-ta-qiin', note: 'Contoh Mu’anaqah' },
      ],
      [
        { arabic: 'قُلْ رَّبِّى أَعْلَمُ بِعِدَّتِهِمْ ۖ مَّا يَعْلَمُهُمْ إِلَّا قَلِيلٌ', latin: 'Qur-rab-biiii a‘-la-mu bi-‘id-da-ti-him, maa ya‘-la-mu-hum il-laa qa-liil' },
      ],
      [
        { arabic: 'وَاعْبُدُوا اللّٰهَ وَلَا تُشْرِكُوا بِهٖ شَيْئًا ۖ وَبِالْوَالِدَيْنِ اِحْسَانًا', latin: 'Wa‘-bu-dul-laa-ha wa laa tusy-ri-kuu bi-hii syai-aa, wa bil-waa-li-dai-ni ih-saa-naa' },
      ],
    ]
  ),
  buildPage(
    17,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Cara Berhenti (Waqaf) yang Benar di Akhir Kata',
    'Huruf terakhir disukun saat waqaf; Ta Marbuthah (ة) berubah jadi Ha sukun (هْ); Mad tetap panjang 2 harakat.',
    'Jika berhenti di tengah ayat karena habis napas, ulangilah dari kata sebelumnya yang tepat (Ibtida’).',
    [
      [
        { arabic: 'الْقَارِعَةُ ۝', latin: 'Al-qaa-ri-‘ah' },
        { arabic: 'حَامِيَةٌ ۝', latin: 'Haa-mi-yah' },
        { arabic: 'مَرْضِيَّةً ۝', latin: 'Mar-dhiy-yah' },
      ],
      [
        { arabic: 'ضُحٰهَا ۝', latin: 'Dhu-haa-haa' },
        { arabic: 'تَلٰهَا ۝', latin: 'Ta-laa-haa' },
        { arabic: 'صِرَاطًا مُسْتَقِيمًا ۝', latin: 'Shi-raa-tham-mus-ta-qii-maa' },
      ],
      [
        { arabic: 'وَالْعَصْرِ ۝', latin: 'Wal-‘ashr (dua huruf mati, Ra tetap terdengar tipis/tebal sesuai sifat)' },
        { arabic: 'بِالصَّبْرِ ۝', latin: 'Bish-shabr (pantulan Ba ringan lalu Ra)' },
      ],
      [
        { arabic: 'عَمُّوا وَصَمُّوا — اَلْحَقُّ ۝', latin: 'Al-haqq (tasydid di akhir ditekan sejenak)' },
        { arabic: 'مُسْتَقَرٌّ ۝', latin: 'Mus-ta-qarr' },
      ],
      [
        { arabic: 'تُجْزٰى ۝ — يُلْقٰى ۝', latin: 'Tuj-zaa — Yul-qaa (Alif Maqshurah tetap 2 harakat)' },
      ],
      [
        { arabic: 'بَرَاءَةٌ مِنَ اللّٰهِ وَرَسُولِهٖ ۝', latin: 'Ba-raaaa-a-tum-mi-nal-laa-hi wa ra-suu-lih' },
      ],
    ]
  ),
  buildPage(
    18,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Nun Wiqayah (Nun Kecil Saat Washal)',
    'Apabila Tanwin disambung dengan Hamzah Washal (ٱ), muncul bunyi "ni" kecil sebagai penyambung.',
    'Contoh: خَيْرًا ٱلْوَصِيَّةُ atau اَحَدٌ اللّٰهُ dibaca "A-ha-du-nil-laa-hu".',
    [
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ اَحَدٌ ۝ اللّٰهُ الصَّمَدُ', latin: 'A-ha-du-nil-laa-hush-sha-mad (jika disambung)' },
      ],
      [
        { arabic: 'شَيْئًا انْظُرُوا', latin: 'Syai-a-nin-zhu-ruu' },
        { arabic: 'عَادًا الْاُولٰى', latin: '‘Aa-da-nil-uu-laa' },
      ],
      [
        { arabic: 'مَثَلًا الْقَوْمُ', latin: 'Ma-tsa-la-nil-qau-mu' },
        { arabic: 'رَحْمَةً ادْخُلُوا', latin: 'Rah-ma-ta-nid-khu-luu' },
      ],
      [
        { arabic: 'مُبِينٍ اقْرَأْ', latin: 'Mu-bii-ni-niq-ra’' },
        { arabic: 'خَبِيثَةٍ اجْتُثَّتْ', latin: 'Kha-bii-tsa-ti-nij-tuts-tsat' },
      ],
      [
        { arabic: 'اِنْ تَرَكَ خَيْرًا الْوَصِيَّةُ', latin: 'In ta-ra-ka khai-ra-nil-wa-shiy-yah' },
      ],
      [
        { arabic: 'بِسُوءٍ اِلَّا — قَوْمٌ اللّٰهُ مُهْلِكُهُمْ', latin: 'Qau-mu-nil-laa-hu muh-li-ku-hum' },
      ],
    ]
  ),
  buildPage(
    19,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Bacaan Gharib: Saktah & Imalah',
    'Saktah (سكتة): berhenti sejenak (± 2 ketukan) TANPA mengambil napas. Imalah: memiringkan bunyi "a" ke "e" pada مَجْرٖىهَا.',
    'Ikuti kaidah riwayat Hafsh ‘an ‘Ashim.',
    [
      [
        { arabic: 'عِوَجًا ۜ قَيِّمًا', latin: '‘I-wa-jaa [jeda tanpa napas] qay-yi-maa (Saktah QS Al-Kahfi)' },
      ],
      [
        { arabic: 'مِنْ مَرْقَدِنَا ۜ هٰذَا', latin: 'Mim-mar-qa-di-naa [jeda] haa-dzaa (Saktah QS Yasin)' },
        { arabic: 'بِسْمِ اللّٰهِ مَجْرٖىهَا', latin: 'Bis-mil-laa-hi maj-ree-haa (Imalah QS Hud)' },
      ],
      [
        { arabic: 'وَقِيلَ مَنْ ۜ رَاقٍ', latin: 'Wa qii-la man [jeda tanpa napas] raaq (Saktah QS Al-Qiyamah)' },
      ],
      [
        { arabic: 'كَلَّا بَلْ ۜ رَانَ عَلٰى قُلُوبِهِمْ', latin: 'Kal-laa bal [jeda tanpa napas] raa-na ‘a-laa qu-luu-bi-him (Saktah QS Al-Muthaffifin)' },
      ],
      [
        { arabic: 'بِسْمِ اللّٰهِ مَجْرٖىهَا وَمُرْسٰىهَا', latin: 'Bis-mil-laa-hi maj-ree-haa wa mur-saa-haa' },
      ],
      [
        { arabic: 'مَا لَمْ يَعْلَمْ — سَكْتَةٌ بِدُونِ تَنَفُّسٍ', latin: 'Ingat: pada Saktah, napas ditahan lalu bacaan dilanjutkan dengan jernih' },
      ],
    ]
  ),
  buildPage(
    20,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Bacaan Gharib: Isymam, Tashil & Naql',
    'Isymam: memonyongkan bibir saat dengung pada لَا تَأْمَنَّا. Tashil: meringankan Hamzah kedua pada ءَاَعْجَمِىٌّ. Naql: memindah harakat Hamzah ke Lam pada بِئْسَ الِاسْمُ.',
    'Pelajari contoh ayat khusus ini dengan cermat.',
    [
      [
        { arabic: 'لَا تَأْمَنَّا', latin: 'Laa ta’-man-naa (bibir memonyong isyarat)' },
        { arabic: 'ءَاَعْجَمِىٌّ', latin: 'A-a‘-ja-miy-yun (Tashil)' },
      ],
      [
        { arabic: 'بِئْسَ الِاسْمُ', latin: 'Bi’-sal-is-mu (Naql: bi’-sa-lis-mu)' },
      ],
      [
        { arabic: 'مَالَكُمْ لَا تَأْمَنَّا عَلٰى يُوسُفَ', latin: 'Maa la-kum laa ta’-man-naa ‘a-laa Yuu-suf' },
      ],
      [
        { arabic: 'ءَاَعْجَمِىٌّ وَعَرَبِىٌّ', latin: 'A-a‘-ja-miy-yuw-wa ‘a-ra-biyy' },
      ],
      [
        { arabic: 'بِئْسَ الِاسْمُ الْفُسُوقُ بَعْدَ الْاِيمَانِ', latin: 'Bi’-sa-lis-mul-fu-suu-qu ba‘-dal-ii-maan' },
      ],
      [
        { arabic: 'يَبْصُطُ — وَبَصْطَةً — بِمُصَيْطِرٍ', latin: 'Yab-su-thu — Wa bas-tha-tan — Bi-mu-shai-thir', note: 'Shad dibaca Sin/Shad sesuai riwayat' },
      ],
    ]
  ),
  buildPage(
    21,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Latihan Membaca Ayat dengan Tanda Waqaf',
    'Terapkan berhenti pada tanda waqaf dan sambungan yang halus pada kata berikutnya.',
    'Perhatikan napas agar tidak berhenti mendadak di tempat yang salah.',
    [
      [
        { arabic: 'ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ', latin: 'Dzaa-li-kal-ki-taa-bu laa rai-ba fiih, hu-dal-lil-mut-ta-qiin' },
      ],
      [
        { arabic: 'وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ', latin: 'Wa mim-maa ra-zaq-naa-hum yung-fi-quun' },
      ],
      [
        { arabic: 'رَبَّنَا آتِنَا فِى الدُّنْيَا حَسَنَةً ۖ وَفِى الْاٰخِرَةِ حَسَنَةً ۖ وَقِنَا عَذَابَ النَّارِ', latin: 'Rab-ba-naa aa-ti-naa fid-dun-yaa ha-sa-nah, wa fil-aa-khi-ra-ti ha-sa-nah, wa qi-naa ‘a-dzaa-ban-naar' },
      ],
      [
        { arabic: 'وَتَوَكَّلْ عَلَى اللّٰهِ ۚ وَكَفٰى بِاللّٰهِ وَكِيلًا', latin: 'Wa ta-wak-kal ‘a-lal-laah, wa ka-faa bil-laa-hi wa-kii-laa' },
      ],
      [
        { arabic: 'يَا أَيُّهَا الَّذِينَ اٰمَنُوا اتَّقُوا اللّٰهَ حَقَّ تُقَاتِهٖ ۖ وَلَا تَمُوتُنَّ اِلَّا وَاَنْتُمْ مُسْلِمُونَ', latin: 'Yaaaa ay-yu-hal-la-dzii-na aa-ma-nut-ta-qul-laa-ha haq-qa tu-qaa-tih, wa laa ta-muu-tun-na il-laa wa an-tum mus-li-muun' },
      ],
      [
        { arabic: 'فَسَتَذْكُرُونَ مَا اَقُولُ لَكُمْ ۚ وَاُفَوِّضُ اَمْرِى اِلَى اللّٰهِ', latin: 'Fa sa-tadz-ku-ruu-na maaaa a-quu-lu la-kum, wa u-faw-wi-dhu am-riiii i-lal-laah' },
      ],
    ]
  ),
  buildPage(
    22,
    '4C',
    'Tingkat 4C: Waqaf, Ibtida’ & Bacaan Gharib',
    'Evaluasi Tingkat 4C (Waqaf & Gharib)',
    'Uji pemahaman tentang tanda waqaf, cara berhenti pada huruf hidup/tanwin/ta marbuthah, dan bacaan gharib.',
    'Siap masuk ke tahap akhir: Tadarus Lancar Surat-Surat Al-Qur’an.',
    [
      [
        { arabic: 'مَنْ بَعَثَنَا مِنْ مَرْقَدِنَا ۜ هٰذَا مَا وَعَدَ الرَّحْمٰنُ', latin: 'Mam-ba-‘a-tsa-naa mim-mar-qa-di-naa [saktah] haa-dzaa maa wa-‘a-dar-rah-maan' },
      ],
      [
        { arabic: 'وَالصَّافَّاتِ صَفًّا ۝ فَالزَّاجِرَاتِ زَجْرًا ۝', latin: 'Wash-shaaaf-faa-ti shaf-faa. Faz-zaa-ji-raa-ti zaj-raa' },
      ],
      [
        { arabic: 'وَقَالَ ارْكَبُوا فِيهَا بِسْمِ اللّٰهِ مَجْرٖىهَا وَمُرْسٰىهَا ۚ', latin: 'Wa qaa-lar-ka-buu fii-haa bis-mil-laa-hi maj-ree-haa wa mur-saa-haa.' },
      ],
      [
        { arabic: 'بِئْسَ الِاسْمُ الْفُسُوقُ بَعْدَ الْاِيمَانِ ۚ وَمَنْ لَمْ يَتُبْ فَاُوْلٰئِكَ هُمُ الظَّالِمُونَ', latin: 'Bi’-sa-lis-mul-fu-suu-qu ba‘-dal-ii-maan, wa mal-lam ya-tub fa u-laaaa-i-ka hu-muzh-zhaa-li-muun' },
      ],
      [
        { arabic: 'كَلَّا بَلْ ۜ رَانَ عَلٰى قُلُوبِهِمْ مَا كَانُوا يَكْسِبُونَ ۝', latin: 'Kal-laa bal [saktah] raa-na ‘a-laa qu-luu-bi-him maa kaa-nuu yak-si-buun' },
      ],
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ اَحَدٌ اللّٰهُ الصَّمَدُ (Waqaf vs Washal Nun Wiqayah)', latin: 'A-ha-du-nil-laa-hush-sha-mad saat disambung' },
      ],
    ],
    true
  ),
  buildPage(
    23,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat Al-Fatihah (Ayat 1–7 Lengkap)',
    'Bacalah Surat Al-Fatihah dengan sempurna: perhatikan Tasydid, Ghunnah, Mad Aridh, dan Mad Lazim Mutsaqqal Kilmi.',
    'Hati-hati pada "Iyyaka" (tekan tasydidnya) dan "Waladh-dhaalliiin" (6 harakat).',
    [
      [
        { arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ ۝', latin: 'Bis-mil-laa-hir-rah-maa-nir-ra-hiim.' },
      ],
      [
        { arabic: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ ۝', latin: 'Al-ham-du lil-laa-hi rab-bil-‘aa-la-miin.' },
      ],
      [
        { arabic: 'الرَّحْمٰنِ الرَّحِيمِ ۝ مٰلِكِ يَوْمِ الدِّينِ ۝', latin: 'Ar-rah-maa-nir-ra-hiim. Maa-li-ki yau-mid-diin.' },
      ],
      [
        { arabic: 'اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِينُ ۝', latin: 'Iy-yaa-ka na‘-bu-du wa iy-yaa-ka nas-ta-‘iin.' },
      ],
      [
        { arabic: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝', latin: 'Ih-di-nash-shi-raa-thal-mus-ta-qiim.' },
      ],
      [
        { arabic: 'صِرَاطَ الَّذِينَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ۝', latin: 'Shi-raa-thal-la-dzii-na an-‘am-ta ‘a-lai-him ghai-ril-magh-dhuu-bi ‘a-lai-him wa ladh-dhaaall-liiiin.' },
      ],
    ]
  ),
  buildPage(
    24,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat An-Nas & Al-Falaq Lengkap',
    'Terapkan hukum Qalqalah Kubra di akhir ayat Al-Falaq dan Ghunnah Musyaddadah di Surat An-Nas.',
    'Pastikan suara "q" dan "d" di akhir ayat memantul jelas.',
    [
      [
        { arabic: 'قُلْ اَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ اِلٰهِ النَّاسِ ۝', latin: 'Qul a-‘uu-dzu bi-rab-bin-naas. Ma-li-kin-naas. I-laa-hin-naas.' },
      ],
      [
        { arabic: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِى يُوَسْوِسُ فِى صُدُورِ النَّاسِ ۝', latin: 'Min syar-ril-was-waa-sil-khan-naas. Al-la-dzii yu-was-wi-su fii shu-duu-rin-naas.' },
      ],
      [
        { arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ ۝', latin: 'Mi-nal-jin-na-ti wan-naas.' },
      ],
      [
        { arabic: 'قُلْ اَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝', latin: 'Qul a-‘uu-dzu bi-rab-bil-fa-laq. Min syar-ri maa kha-laq.' },
      ],
      [
        { arabic: 'وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِى الْعُقَدِ ۝', latin: 'Wa min syar-ri ghaa-si-qin i-dzaa wa-qab. Wa min syar-rin-naf-faa-tsaa-ti fil-‘u-qad.' },
      ],
      [
        { arabic: 'وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ۝', latin: 'Wa min syar-ri haa-si-din i-dzaa ha-sad.' },
      ],
    ]
  ),
  buildPage(
    25,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat Al-Ikhlas, Al-Lahab & Al-Kautsar',
    'Jaga panjang Mad Jaiz Munfashil pada Al-Kautsar dan Qalqalah Kubra pada Al-Ikhlas serta Al-Lahab.',
    'Perhatikan Nun Wiqayah jika menyambung ayat 1 dan 2 Al-Ikhlas.',
    [
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ اَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝', latin: 'Qul hu-wal-laa-hu a-had. Al-laa-hush-sha-mad.' },
      ],
      [
        { arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا اَحَدٌ ۝', latin: 'Lam ya-lid wa lam yuu-lad. Wa lam ya-kul-la-huu ku-fu-wan a-had.' },
      ],
      [
        { arabic: 'تَبَّتْ يَدَا اَبِى لَهَبٍ وَتَبَّ ۝ مَا اَغْنٰى عَنْهُ مَالُهٗ وَمَا كَسَبَ ۝', latin: 'Tab-bat ya-daaaa a-bii la-ha-biw wa tabb. Maaaa agh-naa ‘an-hu maa-lu-huu wa maa ka-sab.' },
      ],
      [
        { arabic: 'سَيَصْلٰى نَارًا ذَاتَ لَهَبٍ ۝ وَامْرَاَتُهُ حَمَّالَةَ الْحَطَبِ ۝ فِى جِيدِهَا حَبْلٌ مِنْ مَسَدٍ ۝', latin: 'Sa-yash-laa naa-ran dzaa-ta la-hab. Wam-ra-a-tu-huu ham-maa-la-tal-ha-thab. Fii jii-di-haa hab-lum-mim-ma-sad.' },
      ],
      [
        { arabic: 'اِنَّا اَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝', latin: 'In-naaaa a‘-thai-naa-kal-kau-tsar. Fa-shal-li li-rab-bi-ka wan-har.' },
      ],
      [
        { arabic: 'اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ ۝', latin: 'In-na syaa-ni-a-ka hu-wal-ab-tar.' },
      ],
    ]
  ),
  buildPage(
    26,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat Al-Ma’un & Quraisy Lengkap',
    'Latih perpindahan hukum Mim Sukun, Idgham Bighunnah, Mad Lin, dan Tasydid secara mengalir.',
    'Perhatikan "Fawaylul-lil-mushalliin" (Idgham Bilaghunnah).',
    [
      [
        { arabic: 'اَرَاَيْتَ الَّذِى يُكَذِّبُ بِالدِّينِ ۝ فَذٰلِكَ الَّذِى يَدُعُّ الْيَتِيمَ ۝', latin: 'A-ra-ai-tal-la-dzii yu-kadz-dzi-bu bid-diin. Fa dzaa-li-kal-la-dzii ya-du‘-‘ul-ya-tiim.' },
      ],
      [
        { arabic: 'وَلَا يَحُضُّ عَلٰى طَعَامِ الْمِسْكِينِ ۝ فَوَيْلٌ لِلْمُصَلِّينَ ۝', latin: 'Wa laa ya-hudh-dhu ‘a-laa tha-‘aa-mil-mis-kiin. Fa wai-lul-lil-mu-shal-liin.' },
      ],
      [
        { arabic: 'الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ ۝ الَّذِينَ هُمْ يُرَاءُونَ ۝ وَيَمْنَعُونَ الْمَاعُونَ ۝', latin: 'Al-la-dzii-na hum ‘an sha-laa-ti-him saa-huun. Al-la-dzii-na hum yu-raaaa-uun. Wa yam-na-‘uu-nal-maa-‘uun.' },
      ],
      [
        { arabic: 'لِاِيلَافِ قُرَيْشٍ ۝ اِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝', latin: 'Li-ii-laa-fi Qu-raisy. Ii-laa-fi-him rih-la-tasy-syi-taaaa-i wash-shaif.' },
      ],
      [
        { arabic: 'فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ ۝', latin: 'Fal-ya‘-bu-duu rab-ba haa-dzal-bait.' },
      ],
      [
        { arabic: 'الَّذِى اَطْعَمَهُمْ مِنْ جُوعٍ وَاٰمَنَهُمْ مِنْ خَوْفٍ ۝', latin: 'Al-la-dziiii ath-‘a-ma-hum-ming-juu-‘iw wa aa-ma-na-hum-min khauf.' },
      ],
    ]
  ),
  buildPage(
    27,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat Al-Fil & Al-Humazah Lengkap',
    'Perhatikan Ikhfa Syafawi (تَرْمِيهِمْ بِحِجَارَةٍ) dan Mad Shilah Thawilah (مَالُهٗ اَخْلَدَهُ).',
    'Baca dengan tartil tanpa terburu-buru.',
    [
      [
        { arabic: 'اَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِاَصْحَابِ الْفِيلِ ۝ اَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍ ۝', latin: 'A-lam ta-ra kai-fa fa-‘a-la rab-bu-ka bi-ash-haa-bil-fiil. A-lam yaj-‘al kai-da-hum fii tadh-liil.' },
      ],
      [
        { arabic: 'وَاَرْسَلَ عَلَيْهِمْ طَيْرًا اَبَابِيلَ ۝ تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ ۝', latin: 'Wa ar-sa-la ‘a-lai-him thai-ran a-baa-biil. Tar-mii-him-bi-hi-jaa-ra-tim-min sij-jiil. Fa ja-‘a-la-hum ka-‘ash-fim-ma’-kuul.' },
      ],
      [
        { arabic: 'وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ ۝ الَّذِى جَمَعَ مَالًا وَعَدَّدَهُ ۝', latin: 'Wai-lul-li-kul-li hu-ma-za-til-lu-ma-zah. Al-la-dzii ja-ma-‘a maa-law-wa ‘ad-da-dah.' },
      ],
      [
        { arabic: 'يَحْسَبُ اَنَّ مَالَهٗ اَخْلَدَهُ ۝ كَلَّا لَيُنْبَذَنَّ فِى الْحُطَمَةِ ۝', latin: 'Yah-sa-bu an-na maa-la-huuuu akh-la-dah. Kal-laa la-yum-ba-dzan-na fil-hu-tha-mah.' },
      ],
      [
        { arabic: 'وَمَا اَدْرٰىكَ مَا الْحُطَمَةُ ۝ نَارُ اللّٰهِ الْمُوقَدَةُ ۝ الَّتِى تَطَّلِعُ عَلَى الْاَفْئِدَةِ ۝', latin: 'Wa maaaa ad-raa-ka mal-hu-tha-mah. Naa-rul-laa-hil-muu-qa-dah. Al-la-tii tat-tha-li-‘u ‘a-lal-af-i-dah.' },
      ],
      [
        { arabic: 'اِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ ۝ فِى عَمَدٍ مُمَدَّدَةٍ ۝', latin: 'In-na-haa ‘a-lai-him-mu’-sha-dah. Fii ‘a-ma-dim-mu-mad-da-dah.' },
      ],
    ]
  ),
  buildPage(
    28,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat Al-Qari’ah & Al-Zalzalah Lengkap',
    'Latih ayat-ayat dengan variasi hukum Ikhfa, Idgham, Qalqalah, dan Waqaf Ta Marbuthah.',
    'Jaga keseragaman panjang mad di setiap akhir ayat.',
    [
      [
        { arabic: 'اَلْقَارِعَةُ ۝ مَا الْقَارِعَةُ ۝ وَمَا اَدْرٰىكَ مَا الْقَارِعَةُ ۝', latin: 'Al-qaa-ri-‘ah. Mal-qaa-ri-‘ah. Wa maaaa ad-raa-ka mal-qaa-ri-‘ah.' },
      ],
      [
        { arabic: 'يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ ۝ وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ ۝', latin: 'Yau-ma ya-kuu-nun-naa-su kal-fa-raa-syil-mab-tsuuts. Wa ta-kuu-nul-ji-baa-lu kal-‘ih-nil-mang-fuusy.' },
      ],
      [
        { arabic: 'فَاَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ ۝ فَهُوَ فِى عِيشَةٍ رَاضِيَةٍ ۝ وَاَمَّا مَنْ خَفَّتْ مَوَازِينُهُ ۝ فَاُمُّهٗ هَاوِيَةٌ ۝', latin: 'Fa am-maa man tsa-qu-lat ma-waa-zii-nu-huu fa hu-wa fii ‘ii-sya-tir-raa-dhi-yah. Wa am-maa man khaf-fat ma-waa-zii-nu-huu fa um-mu-huu haa-wi-yah.' },
      ],
      [
        { arabic: 'اِذَا زُلْزِلَتِ الْاَرْضُ زِلْزَالَهَا ۝ وَاَخْرَجَتِ الْاَرْضُ اَثْقَالَهَا ۝', latin: 'I-dzaa zul-zi-la-til-ar-dhu zil-zaa-la-haa. Wa akh-ra-ja-til-ar-dhu ats-qaa-la-haa.' },
      ],
      [
        { arabic: 'وَقَالَ الْاِنْسَانُ مَا لَهَا ۝ يَوْمَئِذٍ تُحَدِّثُ اَخْبَارَهَا ۝ بِاَنَّ رَبَّكَ اَوْحٰى لَهَا ۝', latin: 'Wa qaa-lal-in-saa-nu maa la-haa. Yau-ma-i-dzin tu-had-di-tsu akh-baa-ra-haa. Bi-an-na rab-ba-ka au-haa la-haa.' },
      ],
      [
        { arabic: 'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ ۝', latin: 'Fa may-ya‘-mal mits-qaa-la dzar-ra-tin khai-ray-ya-rah. Wa may-ya‘-mal mits-qaa-la dzar-ra-tin syar-ray-ya-rah.' },
      ],
    ]
  ),
  buildPage(
    29,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Awal Surat Al-Baqarah (Ayat 1–7)',
    'Membaca ayat Al-Qur’an yang lebih panjang dengan menerapkan Fawatihus Suwar, tanda Mu’anaqah, dan Mad Far’i.',
    'Ambil napas di tanda waqaf yang tepat.',
    [
      [
        { arabic: 'الٓمٓ ۝ ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ ۝', latin: 'Alif Laam-Miim. Dzaa-li-kal-ki-taa-bu laa rai-ba fiih, hu-dal-lil-mut-ta-qiin.' },
      ],
      [
        { arabic: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُونَ ۝', latin: 'Al-la-dzii-na yu’-mi-nuu-na bil-ghai-bi wa yu-qii-muu-nash-sha-laa-ta wa mim-maa ra-zaq-naa-hum yung-fi-quun.' },
      ],
      [
        { arabic: 'وَالَّذِينَ يُؤْمِنُونَ بِمَا اُنْزِلَ اِلَيْكَ وَمَا اُنْزِلَ مِنْ قَبْلِكَ وَبِالْاٰخِرَةِ هُمْ يُوقِنُونَ ۝', latin: 'Wal-la-dzii-na yu’-mi-nuu-na bi-maaaa un-zi-la i-lai-ka wa maaaa un-zi-la ming-qab-li-ka wa bil-aa-khi-ra-ti hum yuu-qi-nuun.' },
      ],
      [
        { arabic: 'اُوْلٰئِكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْ ۖ وَاُوْلٰئِكَ هُمُ الْمُفْلِحُونَ ۝', latin: 'U-laaaa-i-ka ‘a-laa hu-dam-mir-rab-bi-him wa u-laaaa-i-ka hu-mul-muf-li-huun.' },
      ],
      [
        { arabic: 'اِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ ءَاَنْذَرْتَهُمْ اَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ ۝', latin: 'In-nal-la-dzii-na ka-fa-ruu sa-waaaa-un ‘a-lai-him a-an-dzar-ta-hum am lam tun-dzir-hum laa yu’-mi-nuun.' },
      ],
      [
        { arabic: 'خَتَمَ اللّٰهُ عَلٰى قُلُوبِهِمْ وَعَلٰى سَمْعِهِمْ ۖ وَعَلٰى اَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ ۝', latin: 'Kha-ta-mal-laa-hu ‘a-laa qu-luu-bi-him wa ‘a-laa sam-‘i-him, wa ‘a-laaaa ab-shaa-ri-him ghi-syaa-wah, wa la-hum ‘a-dzaa-bun ‘a-zhiim.' },
      ],
    ]
  ),
  buildPage(
    30,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Ayat Kursi Lengkap (Al-Baqarah: 255)',
    'Bacalah Ayat Kursi dengan makhraj, panjang mad, ghunnah, dan waqaf yang fasih sebagai bekal membaca Mushaf Al-Qur’an.',
    'Lanjutkan ke halaman 31–38 untuk memperkaya latihan tadarus surat-surat pilihan sebelum Ujian Akhir.',
    [
      [
        { arabic: 'اَللّٰهُ لَا اِلٰهَ اِلَّا هُوَ الْحَىُّ الْقَيُّومُ ۚ لَا تَأْخُذُهٗ سِنَةٌ وَلَا نَوْمٌ ۚ', latin: 'Al-laa-hu laaaa i-laa-ha il-laa hu-wal-hay-yul-qay-yuum. Laa ta’-khu-dzu-huu si-na-tuw-wa laa naum.' },
      ],
      [
        { arabic: 'لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ', latin: 'La-huu maa fis-sa-maa-waa-ti wa maa fil-ardh.' },
      ],
      [
        { arabic: 'مَنْ ذَا الَّذِى يَشْفَعُ عِنْدَهٗ اِلَّا بِاِذْنِهٖ ۗ', latin: 'Man dzal-la-dzii yasy-fa-‘u ‘in-da-huuuu il-laa bi-idz-nih.' },
      ],
      [
        { arabic: 'يَعْلَمُ مَا بَيْنَ اَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهٖ اِلَّا بِمَا شَاءَ ۚ', latin: 'Ya‘-la-mu maa bai-na ai-dii-him wa maa khal-fa-hum, wa laa yu-hii-thuu-na bi-syai-im-min ‘il-mi-hiiii il-laa bi-maa syaaaa’.' },
      ],
      [
        { arabic: 'وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَ ۖ وَلَا يَـُٔودُهٗ حِفْظُهُمَا ۚ', latin: 'Wa si-‘a kur-siy-yu-hus-sa-maa-waa-ti wal-ardh, wa laa ya-uu-du-huu hif-zhu-hu-maa.' },
      ],
      [
        { arabic: 'وَهُوَ الْعَلِىُّ الْعَظِيمُ ۝', latin: 'Wa hu-wal-‘a-liy-yul-‘a-zhiim.' },
      ],
    ],
    true
  ),
  buildPage(
    31,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat Adh-Dhuha & Al-Insyirah Lengkap',
    'Latih kelancaran membaca ayat dengan banyak tanda panjang Alif Maqshurah dan Mad Iwadh.',
    'Jaga panjang 2 harakat di akhir ayat Adh-Dhuha secara seragam.',
    [
      [
        { arabic: 'وَالضُّحٰى ۝ وَاللَّيْلِ اِذَا سَجٰى ۝ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلٰى ۝', latin: 'Wadh-dhu-haa. Wal-lai-li i-dzaa sa-jaa. Maa wad-da-‘a-ka rab-bu-ka wa maa qa-laa.' },
      ],
      [
        { arabic: 'وَلَلْاٰخِرَةُ خَيْرٌ لَكَ مِنَ الْاُولٰى ۝ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضٰى ۝', latin: 'Wa lal-aa-khi-ra-tu khai-rul-la-ka mi-nal-uu-laa. Wa la-sau-fa yu‘-thii-ka rab-bu-ka fa tar-dhaa.' },
      ],
      [
        { arabic: 'اَلَمْ يَجِدْكَ يَتِيمًا فَاٰوٰى ۝ وَوَجَدَكَ ضَالًّا فَهَدٰى ۝ وَوَجَدَكَ عَائِلًا فَاَغْنٰى ۝', latin: 'A-lam ya-jid-ka ya-tii-man fa aa-waa. Wa wa-ja-da-ka dhaaaaaal-lan fa ha-daa. Wa wa-ja-da-ka ‘aaaa-i-lan fa agh-naa.' },
      ],
      [
        { arabic: 'فَاَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ۝ وَاَمَّا السَّائِلَ فَلَا تَنْهَرْ ۝ وَاَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ ۝', latin: 'Fa am-mal-ya-tii-ma fa laa taq-har. Wa am-mas-saaaa-i-la fa laa tan-har. Wa am-maa bi-ni‘-ma-ti rab-bi-ka fa had-dits.' },
      ],
      [
        { arabic: 'اَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۝ وَوَضَعْنَا عَنْكَ وِزْرَكَ ۝ الَّذِى اَنْقَضَ ظَهْرَكَ ۝ وَرَفَعْنَا لَكَ ذِكْرَكَ ۝', latin: 'A-lam nasy-rah la-ka shad-rak. Wa wa-dha‘-naa ‘ang-ka wiz-rak. Al-la-dziiii ang-qa-dha zhah-rak. Wa ra-fa‘-naa la-ka dzik-rak.' },
      ],
      [
        { arabic: 'فَاِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ اِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ فَاِذَا فَرَغْتَ فَانْصَبْ ۝ وَاِلٰى رَبِّكَ فَارْغَبْ ۝', latin: 'Fa in-na ma-‘al-‘us-ri yus-raa. In-na ma-‘al-‘us-ri yus-raa. Fa i-dzaa fa-ragh-ta fang-shab. Wa i-laa rab-bi-ka far-ghab.' },
      ],
    ]
  ),
  buildPage(
    32,
    '4D',
    'Tingkat 4D: Praktik Tadarus Al-Qur’an Lancar',
    'Tadarus Surat At-Tin & Al-‘Alaq (Ayat 1–8)',
    'Padukan Qalqalah, Ikhfa, Mad Wajib, dan Waqaf pada bacaan Surat At-Tin dan awal Al-‘Alaq.',
    'Perhatikan kata "اَحْكَمِ الْحَاكِمِينَ" dan "لَيَطْغٰى" (Qalqalah + Maqshurah).',
    [
      [
        { arabic: 'وَالتِّينِ وَالزَّيْتُونِ ۝ وَطُورِ سِينِينَ ۝ وَهٰذَا الْبَلَدِ الْاَمِينِ ۝', latin: 'Wat-tii-ni waz-zai-tuun. Wa thuu-ri sii-niin. Wa haa-dzal-ba-la-dil-a-miin.' },
      ],
      [
        { arabic: 'لَقَدْ خَلَقْنَا الْاِنْسَانَ فِى اَحْسَنِ تَقْوِيمٍ ۝ ثُمَّ رَدَدْنَاهُ اَسْفَلَ سَافِلِينَ ۝', latin: 'La-qad kha-laq-nal-in-saa-na fiiii ah-sa-ni taq-wiim. Tsum-ma ra-dad-naa-hu as-fa-la saa-fi-liin.' },
      ],
      [
        { arabic: 'اِلَّا الَّذِينَ اٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ اَجْرٌ غَيْرُ مَمْنُونٍ ۝', latin: 'Il-lal-la-dzii-na aa-ma-nuu wa ‘a-mi-lush-shaa-li-haa-ti fa la-hum aj-run ghai-ru mam-nuun.' },
      ],
      [
        { arabic: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ ۝ اَلَيْسَ اللّٰهُ بِاَحْكَمِ الْحَاكِمِينَ ۝', latin: 'Fa maa yu-kadz-dzi-bu-ka ba‘-du bid-diin. A-lai-sal-laa-hu bi-ah-ka-mil-haa-ki-miin.' },
      ],
      [
        { arabic: 'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِى خَلَقَ ۝ خَلَقَ الْاِنْسَانَ مِنْ عَلَقٍ ۝ اِقْرَأْ وَرَبُّكَ الْاَكْرَمُ ۝', latin: 'Iq-ra’ bis-mi rab-bi-kal-la-dzii kha-laq. Kha-la-qal-in-saa-na min ‘a-laq. Iq-ra’ wa rab-bu-kal-ak-ram.' },
      ],
      [
        { arabic: 'الَّذِى عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْاِنْسَانَ مَا لَمْ يَعْلَمْ ۝ كَلَّا اِنَّ الْاِنْسَانَ لَيَطْغٰى ۝', latin: 'Al-la-dzii ‘al-la-ma bil-qa-lam. ‘Al-la-mal-in-saa-na maa lam ya‘-lam. Kal-laaaa in-nal-in-saa-na la-yath-ghaa.' },
      ],
    ]
  ),
  buildPage(
    33,
    '4E',
    'Tingkat 4E: Pemantapan Tadarus Ayat Panjang & Pra-Khatam',
    'Tadarus Surat Asy-Syams & Al-Lail Pilihan',
    'Latih membaca ayat-ayat pendek berirama dengan konsistensi Ghunnah, Mad Jaiz, dan Idgham.',
    'Perhatikan bacaan waqaf yang berakhir dengan ـهَا pada seluruh ayat Surat Asy-Syams.',
    [
      [
        { arabic: 'وَالشَّمْسِ وَضُحٰهَا ۝ وَالْقَمَرِ اِذَا تَلٰهَا ۝ وَالنَّهَارِ اِذَا جَلّٰهَا ۝', latin: 'Wasy-syam-si wa dhu-haa-haa. Wal-qa-ma-ri i-dzaa ta-laa-haa. Wan-na-haa-ri i-dzaa jal-laa-haa.' },
      ],
      [
        { arabic: 'وَاللَّيْلِ اِذَا يَغْشٰهَا ۝ وَالسَّمَاءِ وَمَا بَنٰهَا ۝ وَالْاَرْضِ وَمَا طَحٰهَا ۝', latin: 'Wal-lai-li i-dzaa yagh-syaa-haa. Was-sa-maaaa-i wa maa ba-naa-haa. Wal-ar-dhi wa maa tha-haa-haa.' },
      ],
      [
        { arabic: 'وَنَفْسٍ وَمَا سَوّٰهَا ۝ فَاَلْهَمَهَا فُجُورَهَا وَتَقْوٰهَا ۝', latin: 'Wa naf-siw wa maa saw-waa-haa. Fa al-ha-ma-haa fu-juu-ra-haa wa taq-waa-haa.' },
      ],
      [
        { arabic: 'قَدْ اَفْلَحَ مَنْ زَكّٰهَا ۝ وَقَدْ خَابَ مَنْ دَسّٰهَا ۝', latin: 'Qad af-la-ha man zak-kaa-haa. Wa qad khaa-ba man das-saa-haa.' },
      ],
      [
        { arabic: 'وَاللَّيْلِ اِذَا يَغْشٰى ۝ وَالنَّهَارِ اِذَا تَجَلّٰى ۝ وَمَا خَلَقَ الذَّكَرَ وَالْاُنْثٰى ۝', latin: 'Wal-lai-li i-dzaa yagh-syaa. Wan-na-haa-ri i-dzaa ta-jal-laa. Wa maa kha-la-qadz-dza-ka-ra wal-un-tsaa.' },
      ],
      [
        { arabic: 'اِنَّ سَعْيَكُمْ لَشَتّٰى ۝ فَاَمَّا مَنْ اَعْطٰى وَاتَّقٰى ۝ وَصَدَّقَ بِالْحُسْنٰى ۝', latin: 'In-na sa‘-ya-kum la-syat-taa. Fa am-maa man a‘-thaa wat-ta-qaa. Wa shad-da-qa bil-hus-naa.' },
      ],
    ]
  ),
  buildPage(
    34,
    '4E',
    'Tingkat 4E: Pemantapan Tadarus Ayat Panjang & Pra-Khatam',
    'Tadarus Surat Al-Mulk (Ayat 1–5)',
    'Membiasakan membaca surat Juz 29 dengan alur ayat panjang dan tanda waqaf yang rapi.',
    'Perhatikan panjang Mad Shilah dan Mad Jaiz pada ayat ke-3 hingga ke-5.',
    [
      [
        { arabic: 'تَبٰرَكَ الَّذِى بِيَدِهِ الْمُلْكُ ۖ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ ۝', latin: 'Ta-baa-ra-kal-la-dzii bi-ya-di-hil-mul-ku wa hu-wa ‘a-laa kul-li syai-ing qa-diir.' },
      ],
      [
        { arabic: 'الَّذِى خَلَقَ الْمَوْتَ وَالْحَيٰوةَ لِيَبْلُوَكُمْ اَيُّكُمْ اَحْسَنُ عَمَلًا ۚ', latin: 'Al-la-dzii kha-la-qal-mau-ta wal-ha-yaa-ta li-yab-lu-wa-kum ay-yu-kum ah-sa-nu ‘a-ma-laa.' },
      ],
      [
        { arabic: 'وَهُوَ الْعَزِيزُ الْغَفُورُ ۝ الَّذِى خَلَقَ سَبْعَ سَمٰوٰتٍ طِبَاقًا ۖ', latin: 'Wa hu-wal-‘a-zii-zul-gha-fuur. Al-la-dzii kha-la-qa sab-‘a sa-maa-waa-tin thi-baa-qaa.' },
      ],
      [
        { arabic: 'مَا تَرٰى فِى خَلْقِ الرَّحْمٰنِ مِنْ تَفٰوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرٰى مِنْ فُطُورٍ ۝', latin: 'Maa ta-raa fii khal-qir-rah-maa-ni min ta-faa-wut, far-ji-‘il-ba-sha-ra hal ta-raa ming fu-thuur.' },
      ],
      [
        { arabic: 'ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنْقَلِبْ اِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ ۝', latin: 'Tsum-mar-ji-‘il-ba-sha-ra kar-ra-tai-ni yang-qa-lib i-lai-kal-ba-sha-ru khaa-si-aw wa hu-wa ha-siir.' },
      ],
      [
        { arabic: 'وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِّلشَّيَاطِينِ ۖ', latin: 'Wa la-qad zay-yan-nas-sa-maaaa-ad-dun-yaa bi-ma-shaa-bii-ha wa ja-‘al-naa-haa ru-juu-mal-lisy-sya-yaa-thiin.' },
      ],
    ]
  ),
  buildPage(
    35,
    '4E',
    'Tingkat 4E: Pemantapan Tadarus Ayat Panjang & Pra-Khatam',
    'Tadarus Dua Ayat Terakhir Surat Al-Baqarah (Ayat 285–286)',
    'Latih pembacaan ayat doa yang panjang dengan pengaturan napas pada tanda waqaf.',
    'Jika berhenti karena kehabisan napas, ulangi dari kata sambung sebelumnya (Ibtida’ hasan).',
    [
      [
        { arabic: 'اٰمَنَ الرَّسُولُ بِمَا اُنْزِلَ اِلَيْهِ مِنْ رَّبِّهٖ وَالْمُؤْمِنُونَ ۚ كُلٌّ اٰمَنَ بِاللّٰهِ وَمَلٰئِكَتِهٖ وَكُتُبِهٖ وَرُسُلِهٖ ۚ', latin: 'Aa-ma-nar-ra-suu-lu bi-maaaa un-zi-la i-lai-hi mir-rab-bi-hii wal-mu’-mi-nuun. Kul-lun aa-ma-na bil-laa-hi wa ma-laaaa-i-ka-ti-hii wa ku-tu-bi-hii wa ru-su-lih.' },
      ],
      [
        { arabic: 'لَا نُفَرِّقُ بَيْنَ اَحَدٍ مِّنْ رُّسُلِهٖ ۚ وَقَالُوا سَمِعْنَا وَاَطَعْنَا غُفْرَانَكَ رَبَّنَا وَاِلَيْكَ الْمَصِيرُ ۝', latin: 'Laa nu-far-ri-qu bai-na a-ha-dim-mir-ru-su-lih, wa qaa-luu sa-mi‘-naa wa a-tha‘-naa ghuf-raa-na-ka rab-ba-naa wa i-lai-kal-ma-shiir.' },
      ],
      [
        { arabic: 'لَا يُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ', latin: 'Laa yu-kal-li-ful-laa-hu naf-san il-laa wus-‘a-haa. La-haa maa ka-sa-bat wa ‘a-lai-haa mak-ta-sa-bat.' },
      ],
      [
        { arabic: 'رَبَّنَا لَا تُؤَاخِذْنَا اِنْ نَّسِينَا اَوْ اَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا اِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ', latin: 'Rab-ba-naa laa tu-aa-khidz-naaaa in-na-sii-naaaa au akh-tha’-naa. Rab-ba-naa wa laa tah-mil ‘a-lai-naaaa ish-rang ka-maa ha-mal-ta-huu ‘a-lal-la-dzii-na ming-qab-li-naa.' },
      ],
      [
        { arabic: 'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهٖ ۚ وَاعْفُ عَنَّا ۖ وَاغْفِرْ لَنَا ۖ وَارْحَمْنَا ۚ', latin: 'Rab-ba-naa wa laa tu-ham-mil-naa maa laa thaa-qa-ta la-naa bih, wa‘-fu ‘an-naa, wagh-fir la-naa, war-ham-naa.' },
      ],
      [
        { arabic: 'اَنْتَ مَوْلٰىنَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ ۝', latin: 'An-ta mau-laa-naa fang-shur-naa ‘a-lal-qau-mil-kaa-fi-riin.' },
      ],
    ]
  ),
  buildPage(
    36,
    '4E',
    'Tingkat 4E: Pemantapan Tadarus Ayat Panjang & Pra-Khatam',
    'Tadarus Surat Al-Hasyr (Ayat 22–24)',
    'Membaca rangkaian Asmaul Husna dalam Al-Qur’an dengan kejelasan makhraj dan ketepatan mad.',
    'Perhatikan Alif Lam Qamariyah & Syamsiyah yang silih berganti.',
    [
      [
        { arabic: 'هُوَ اللّٰهُ الَّذِى لَا اِلٰهَ اِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمٰنُ الرَّحِيمُ ۝', latin: 'Hu-wal-laa-hul-la-dzii laaaa i-laa-ha il-laa huu, ‘aa-li-mul-ghai-bi wasy-sya-haa-dah, hu-war-rah-maa-nur-ra-hiim.' },
      ],
      [
        { arabic: 'هُوَ اللّٰهُ الَّذِى لَا اِلٰهَ اِلَّا هُوَ ۚ اَلْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ', latin: 'Hu-wal-laa-hul-la-dzii laaaa i-laa-ha il-laa huu, al-ma-li-kul-qud-duu-sus-sa-laa-mul-mu’-mi-nul-mu-hai-min' },
      ],
      [
        { arabic: 'الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللّٰهِ عَمَّا يُشْرِكُونَ ۝', latin: 'Al-‘a-zii-zul-jab-baa-rul-mu-ta-kab-bir, sub-haa-nal-laa-hi ‘am-maa yusy-ri-kuun.' },
      ],
      [
        { arabic: 'هُوَ اللّٰهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْاَسْمَاءُ الْحُسْنٰى ۚ', latin: 'Hu-wal-laa-hul-khaa-li-qul-baa-ri-ul-mu-shaw-wi-ru la-hul-as-maaaa-ul-hus-naa.' },
      ],
      [
        { arabic: 'يُسَبِّحُ لَهٗ مَا فِى السَّمٰوٰتِ وَالْاَرْضِ ۖ', latin: 'Yu-sab-bi-hu la-huu maa fis-sa-maa-waa-ti wal-ardh.' },
      ],
      [
        { arabic: 'وَهُوَ الْعَزِيزُ الْحَكِيمُ ۝', latin: 'Wa hu-wal-‘a-zii-zul-ha-kiim.' },
      ],
    ]
  ),
  buildPage(
    37,
    '4E',
    'Tingkat 4E: Pemantapan Tadarus Ayat Panjang & Pra-Khatam',
    'Tadarus Surat Al-Muzzammil (Ayat 1–8) & Al-Jumu’ah Pilihan',
    'Menghayati adab membaca Al-Qur’an secara tartil melalui ayat-ayat tentang perintah tartil.',
    'Terapkan tempo tartil yang tenang, jelas setiap hurufnya, dan tidak tergesa.',
    [
      [
        { arabic: 'يَا اَيُّهَا الْمُزَّمِّلُ ۝ قُمِ الَّيْلَ اِلَّا قَلِيلًا ۝ نِّصْفَهٗ اَوِ انْقُصْ مِنْهُ قَلِيلًا ۝', latin: 'Yaaaa ay-yu-hal-muz-zam-mil. Qu-mil-lai-la il-laa qa-lii-laa. Nish-fa-huuuu a-wing-qush min-hu qa-lii-laa.' },
      ],
      [
        { arabic: 'اَوْ زِدْ عَلَيْهِ وَرَتِّلِ الْقُرْاٰنَ تَرْتِيلًا ۝', latin: 'Au zid ‘a-lai-hi wa rat-ti-lil-qur-aa-na tar-tii-laa.' },
      ],
      [
        { arabic: 'اِنَّا سَنُلْقِى عَلَيْكَ قَوْلًا ثَقِيلًا ۝ اِنَّ نَاشِئَةَ الَّيْلِ هِىَ اَشَدُّ وَطْـًٔا وَاَقْوَمُ قِيلًا ۝', latin: 'In-naa sa-nul-qii ‘a-lai-ka qau-lan tsa-qii-laa. In-na naa-syi-a-tal-lai-li hi-ya a-syad-du wath-aw wa aq-wa-mu qii-laa.' },
      ],
      [
        { arabic: 'وَاذْكُرِ اسْمَ رَبِّكَ وَتَبَتَّلْ اِلَيْهِ تَبْتِيلًا ۝', latin: 'Wadz-ku-ris-ma rab-bi-ka wa ta-bat-tal i-lai-hi tab-tii-laa.' },
      ],
      [
        { arabic: 'يٰسٓ ۝ وَالْقُرْاٰنِ الْحَكِيمِ ۝ اِنَّكَ لَمِنَ الْمُرْسَلِينَ ۝ عَلٰى صِرَاطٍ مُّسْتَقِيمٍ ۝', latin: 'Yaa Siiiiiin. Wal-qur-aa-nil-ha-kiim. In-na-ka la-mi-nal-mur-sa-liin. ‘A-laa shi-raa-thim-mus-ta-qiim.' },
      ],
      [
        { arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْاٰنَ لِلذِّكْرِ فَهَلْ مِنْ مُدَّكِرٍ ۝', latin: 'Wa la-qad yas-sar-nal-qur-aa-na lidz-dzik-ri fa hal mim-mud-da-kir.' },
      ],
    ]
  ),
  buildPage(
    38,
    '4E',
    'Tingkat 4E: Pemantapan Tadarus Ayat Panjang & Pra-Khatam',
    'Simulasi Pra-Ujian Akhir Khatam Jilid 4',
    'Evaluasi menyeluruh seluruh materi Jilid 1–4 sebelum memasuki 2 halaman Ujian Akhir Khatam (Hal 39–40).',
    'Pastikan panjang Mad (2, 4–5, 6), Ghunnah, Qalqalah, Waqaf, dan Gharib terbaca presisi.',
    [
      [
        { arabic: 'الٓمٓ ۝ اللّٰهُ لَا اِلٰهَ اِلَّا هُوَ الْحَىُّ الْقَيُّومُ ۝', latin: 'Alif Laaaaaam-Miiiiiim. Al-laa-hu laaaa i-laa-ha il-laa hu-wal-hay-yul-qay-yuum.' },
      ],
      [
        { arabic: 'نَزَّلَ عَلَيْكَ الْكِتٰبَ بِالْحَقِّ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ ۖ', latin: 'Naz-za-la ‘a-lai-kal-ki-taa-ba bil-haq-qi mu-shad-di-qal-li-maa bai-na ya-daih.' },
      ],
      [
        { arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ اِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَّدُنْكَ رَحْمَةً ۚ', latin: 'Rab-ba-naa laa tu-zigh qu-luu-ba-naa ba‘-da idz ha-dai-ta-naa wa hab la-naa mil-la-dung-ka rah-mah.' },
      ],
      [
        { arabic: 'اِنَّكَ اَنْتَ الْوَهَّابُ ۝', latin: 'In-na-ka an-tal-wah-haab.' },
      ],
      [
        { arabic: 'فَاسْتَجَابَ لَهُمْ رَبُّهُمْ اَنِّى لَا اُضِيعُ عَمَلَ عَامِلٍ مِّنْكُمْ مِنْ ذَكَرٍ اَوْ اُنْثٰى ۖ', latin: 'Fas-ta-jaa-ba la-hum rab-bu-hum an-niii laaaa u-dhii-‘u ‘a-ma-la ‘aa-mi-lim-ming-kum-min dza-ka-rin au un-tsaa.' },
      ],
      [
        { arabic: 'رَبَّنَا وَاٰتِنَا مَا وَعَدْتَّنَا عَلٰى رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيٰمَةِ ۗ اِنَّكَ لَا تُخْلِفُ الْمِيعَادَ ۝', latin: 'Rab-ba-naa wa aa-ti-naa maa wa-‘at-ta-naa ‘a-laa ru-su-li-ka wa laa tukh-zi-naa yau-mal-qi-yaa-mah, in-na-ka laa tukh-li-ful-mii-‘aad.' },
      ],
    ],
    true
  ),
  buildPage(
    39,
    '4U',
    'Ujian Akhir Khatam: Jilid 4 → Mahir Al-Qur’an',
    'Ujian Naik Level Bagian 1: Mad Far’i, Fawatihus Suwar & Gharib',
    'Ujian kelulusan tajwid lanjutan: ukur panjang Mad Wajib/Jaiz (4–5 harakat), Mad Lazim (6 harakat), serta ketepatan bacaan Fawatihus Suwar dan Gharib.',
    'Bagian 1 dari 2 halaman Ujian Khatam Jilid 4. Jaga konsistensi ukuran panjang mad pada setiap ayat.',
    [
      [
        { arabic: 'الٓمٓصٓ ۝ كٓهٰيٰعٓصٓ ۝ حٰمٓ ۝ عٓسٓقٓ ۝', latin: 'Alif Laam-Miim-Shaad · Kaaf-Haa-Yaa-‘Aiin-Shaad · Haa-Miim · ‘Aiin-Siiin-Qaaaf', note: 'Fawatihus Suwar 2 & 6 harakat' },
      ],
      [
        { arabic: 'وَلَا الضَّالِّينَ — أَتُحَاجُّونِّي', latin: 'Wa ladh-dhaaaal-liin — A-tu-haaaaj-juuun-nii', note: 'Mad Lazim Mutsaqqal 6 harakat' },
        { arabic: 'مَجْرٰىهَا — لَا تَأْمَنَّا — عِوَجًا ۜ قَيِّمًا', latin: 'Maj-ree-haa · Laa ta’-man-na (Isymam) · ‘I-wa-jaa (Saktah) qay-yi-maa', note: 'Imalah, Isymam, Saktah' },
      ],
      [
        { arabic: 'إِنَّا أَنْزَلْنَاهُ — وَالسَّمَاءِ وَالطَّارِقِ', latin: 'In-naaaa an-zal-naa-hu · Was-sa-maaaa-i wath-thaa-riq', note: 'Jaiz vs Wajib Muttashil' },
      ],
      [
        { arabic: 'اٰلْاٰنَ وَقَدْ عَصَيْتَ — اٰللّٰهُ خَيْرٌ', latin: 'Aaaaaal-aa-na wa qad ‘a-shai-ta — Aaaaaal-laa-hu khair', note: 'Mad Lazim Mukhaffaf & Farq (6 harakat)' },
      ],
      [
        { arabic: 'ءَاَعْجَمِىٌّ — بِئْسَ الِاسْمُ — مَالُهٗ اَخْلَدَهُ', latin: 'A-a‘-ja-miyy (Tashil) · Bi’-sa-lis-mu (Naql) · Maa-lu-huuuu akh-la-dah (Shilah Thawilah)' },
      ],
      [
        { arabic: 'اَحَدٌ اللّٰهُ الصَّمَدُ — كَلَّا بَلْ ۜ رَانَ عَلٰى قُلُوبِهِمْ', latin: 'A-ha-du-nil-laa-hush-sha-mad (Nun Wiqayah) · Kal-laa bal [saktah] raa-na ‘a-laa qu-luu-bi-him' },
      ],
    ],
    true,
    true,
    1
  ),
  buildPage(
    40,
    '4U',
    'Ujian Akhir Khatam: Jilid 4 → Mahir Al-Qur’an',
    'Ujian Naik Level Bagian 2: Ujian Kelulusan Akhir Tadarus Al-Qur’an',
    'Ujian final menuju jenjang Mahir Mushaf Al-Qur’an 30 Juz: baca rangkaian ayat pilihan dengan Waqaf-Ibtida’, tajwid, dan kelancaran penuh.',
    'Rekam dan serahkan bacaan Ujian Akhir ini ke Guru/Pengampu untuk mendapatkan pengesahan Lulus Khatam Jilid 4.',
    [
      [
        { arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مَالِكِ يَوْمِ الدِّيْنِ ۝', latin: 'Bis-mil-laa-hir-rah-maa-nir-ra-hiim. Al-ham-du lil-laa-hi rab-bil-‘aa-la-miin. Ar-rah-maa-nir-ra-hiim. Maa-li-ki yau-mid-diin.' },
      ],
      [
        { arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ ۝', latin: 'Iy-yaa-ka na‘-bu-du wa iy-yaa-ka nas-ta-‘iin. Ih-di-nash-shi-raa-thal-mus-ta-qiim. Shi-raa-thal-la-dzii-na an-‘am-ta ‘a-lai-him ghai-ril-magh-dhuu-bi ‘a-lai-him wa ladh-dhaaaal-liin.' },
      ],
      [
        { arabic: 'هُوَ اللّٰهُ الَّذِي لَا اِلٰهَ اِلَّا هُوَ ۚ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۚ هُوَ الرَّحْمٰنُ الرَّحِيمُ ۝', latin: 'Hu-wal-laa-hul-la-dzii laaaa i-laa-ha il-laa huu, ‘aa-li-mul-ghai-bi wasy-sya-haa-dah, hu-war-rah-maa-nur-ra-hiim.' },
      ],
      [
        { arabic: 'اَللّٰهُ لَا اِلٰهَ اِلَّا هُوَ الْحَىُّ الْقَيُّومُ ۚ لَا تَأْخُذُهٗ سِنَةٌ وَلَا نَوْمٌ ۚ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ', latin: 'Al-laa-hu laaaa i-laa-ha il-laa hu-wal-hay-yul-qay-yuum. Laa ta’-khu-dzu-huu si-na-tuw-wa laa naum. La-huu maa fis-sa-maa-waa-ti wa maa fil-ardh.' },
      ],
      [
        { arabic: 'الٓمٓ ۝ ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ ۝ الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ ۝', latin: 'Alif Laaaaaam-Miiiiiim. Dzaa-li-kal-ki-taa-bu laa rai-ba fiih, hu-dal-lil-mut-ta-qiin. Al-la-dzii-na yu’-mi-nuu-na bil-ghai-bi wa yu-qii-muu-nash-sha-laa-ta wa mim-maa ra-zaq-naa-hum yung-fi-quun.' },
      ],
      [
        { arabic: 'اٰمَنَ الرَّسُولُ بِمَا اُنْزِلَ اِلَيْهِ مِنْ رَّبِّهٖ وَالْمُؤْمِنُونَ ۚ رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ اِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَّدُنْكَ رَحْمَةً ۚ اِنَّكَ اَنْتَ الْوَهَّابُ ۝', latin: 'Aa-ma-nar-ra-suu-lu bi-maaaa un-zi-la i-lai-hi mir-rab-bi-hii wal-mu’-mi-nuun. Rab-ba-naa laa tu-zigh qu-luu-ba-naa ba‘-da idz ha-dai-ta-naa wa hab la-naa mil-la-dung-ka rah-mah, in-na-ka an-tal-wah-haab.' },
      ],
    ],
    true,
    true,
    2
  ),
];
