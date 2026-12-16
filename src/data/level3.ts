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
    level: 3,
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

export const LEVEL_3_PAGES: IqraPage[] = [
  buildPage(
    1,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Pengenalan Tanda Sukun (ـْ) Dasar',
    'Sukun menandakan huruf mati. Tekan makhraj huruf sukun secara mantap tanpa memantul (kecuali huruf Qalqalah).',
    'Jangan menambahkan vokal "e" setelah huruf sukun.',
    [
      [
        { arabic: 'اَبْ اِتْ اُثْ', latin: 'Ab It Uts' },
        { arabic: 'اَسْ اَشْ اَصْ', latin: 'As Asy Ash' },
        { arabic: 'اَلْ اَمْ اَنْ', latin: 'Al Am An' },
      ],
      [
        { arabic: 'هَلْ', latin: 'Hal' },
        { arabic: 'بَلْ', latin: 'Bal' },
        { arabic: 'قُمْ', latin: 'Qum' },
        { arabic: 'مِنْ', latin: 'Min' },
      ],
      [
        { arabic: 'يَعْلَمُ', latin: 'Ya‘-la-mu' },
        { arabic: 'يَسْمَعُ', latin: 'Yas-ma-‘u' },
        { arabic: 'نَعْبُدُ', latin: 'Na‘-bu-du' },
      ],
      [
        { arabic: 'اَزْ اَرْ اَذْ', latin: 'Az Ar Adz' },
        { arabic: 'اَفْ اَكْ اَوْ', latin: 'Af Ak Au' },
        { arabic: 'اَيْ اَعْ اَغْ', latin: 'Ai A‘ Agh' },
      ],
      [
        { arabic: 'لَمْ', latin: 'Lam' },
        { arabic: 'عَنْ', latin: '‘An' },
        { arabic: 'كُمْ', latin: 'Kum' },
        { arabic: 'هُمْ', latin: 'Hum' },
      ],
      [
        { arabic: 'يَرْزُقُ', latin: 'Yar-zu-qu' },
        { arabic: 'يَشْكُرُ', latin: 'Yasy-ku-ru' },
        { arabic: 'نَسْجُدُ', latin: 'Nas-ju-du' },
      ],
    ]
  ),
  buildPage(
    2,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Sukun pada Huruf Tenggorokan (ح خ ع غ هـ ء)',
    'Alirkan suara dengan benar pada huruf tenggorokan sukun; Hamzah sukun diputus tegas (tidak memantul).',
    'Perhatikan Ain sukun (اَعْ) agar tidak terdengar seperti Hamzah putus.',
    [
      [
        { arabic: 'يَأْكُلُ', latin: 'Ya’-ku-lu' },
        { arabic: 'مُؤْمِنٌ', latin: 'Mu’-mi-nun' },
        { arabic: 'اَحْمَدُ', latin: 'Ah-ma-du' },
      ],
      [
        { arabic: 'يَخْرُجُ', latin: 'Yakh-ru-ju' },
        { arabic: 'يَعْبُدُ', latin: 'Ya‘-bu-du' },
        { arabic: 'مَغْفِرَةٌ', latin: 'Magh-fi-ra-tun' },
      ],
      [
        { arabic: 'يَهْدِى', latin: 'Yah-dii' },
        { arabic: 'رَحْمَةٌ', latin: 'Rah-ma-tun' },
        { arabic: 'نِعْمَةٌ', latin: 'Ni‘-ma-tun' },
      ],
      [
        { arabic: 'يَأْمُرُ', latin: 'Ya’-mu-ru' },
        { arabic: 'بِئْسَ', latin: 'Bi’-sa' },
        { arabic: 'يُؤْمِنُونَ', latin: 'Yu’-mi-nuu-na' },
      ],
      [
        { arabic: 'يَحْسَبُ', latin: 'Yah-sa-bu' },
        { arabic: 'يَغْفِرُ', latin: 'Yagh-fi-ru' },
        { arabic: 'يَعْمَلُ', latin: 'Ya‘-ma-lu' },
      ],
      [
        { arabic: 'مُهْتَدُونَ', latin: 'Muh-ta-duu-na' },
        { arabic: 'يَخْشَوْنَ', latin: 'Yakh-syau-na' },
        { arabic: 'اَغْنٰى', latin: 'Agh-naa' },
      ],
    ]
  ),
  buildPage(
    3,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Sukun Qalqalah Sughra (ق ط ب ج د)',
    'Lima huruf Qalqalah (Ba, Jim, Dal, Tha, Qaf) memantul ringan saat disukun di tengah kata.',
    'Pantulan tetap mengarah ke bunyi asli huruf, bukan berbunyi "e" atau "o".',
    [
      [
        { arabic: 'يَقْطَعُ', latin: 'Yaq-tha-‘u' },
        { arabic: 'يَطْمَعُ', latin: 'Yath-ma-‘u' },
        { arabic: 'اَبْوَابًا', latin: 'Ab-waa-ban' },
      ],
      [
        { arabic: 'يَجْعَلُ', latin: 'Yaj-‘a-lu' },
        { arabic: 'يَدْخُلُ', latin: 'Yad-khu-lu' },
        { arabic: 'سُبْحَانَ', latin: 'Sub-haa-na' },
      ],
      [
        { arabic: 'خَلَقْنَا', latin: 'Kha-laq-naa' },
        { arabic: 'قَدْ اَفْلَحَ', latin: 'Qad af-la-ha' },
        { arabic: 'اِجْتَنِبُوا', latin: 'Ij-ta-ni-buu' },
      ],
      [
        { arabic: 'يَقْرَأُ', latin: 'Yaq-ra-u' },
        { arabic: 'تَطْمَئِنُّ', latin: 'Tath-ma-in-nu' },
        { arabic: 'مُبْتَلِيكُمْ', latin: 'Mub-ta-lii-kum' },
      ],
      [
        { arabic: 'نَجْعَلُ', latin: 'Naj-‘a-lu' },
        { arabic: 'يَدْعُو', latin: 'Yad-‘uu' },
        { arabic: 'اَدْرٰىكَ', latin: 'Ad-raa-ka' },
      ],
      [
        { arabic: 'رَزَقْنَاهُمْ', latin: 'Ra-zaq-naa-hum' },
        { arabic: 'تَبْصِرَةً', latin: 'Tab-shi-ra-tan' },
        { arabic: 'يَجْرِى', latin: 'Yaj-rii' },
      ],
    ]
  ),
  buildPage(
    4,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Qalqalah Kubra (Pantulan Kuat di Akhir Bacaan)',
    'Apabila huruf Qalqalah berada di akhir kalimat/waqaf, pantulannya lebih mantap dan jelas.',
    'Contoh nyata pada Surat Al-Ikhlas dan Al-Falaq.',
    [
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ اَحَدْ', latin: 'Qul hu-wal-laa-hu a-had' },
        { arabic: 'اَللّٰهُ الصَّمَدْ', latin: 'Al-laa-hush-sha-mad' },
      ],
      [
        { arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', latin: 'Lam ya-lid wa lam yuu-lad' },
        { arabic: 'بِرَبِّ الْفَلَقْ', latin: 'Bi-rab-bil-fa-laq' },
      ],
      [
        { arabic: 'مِنْ شَرِّ مَا خَلَقْ', latin: 'Min syar-ri maa kha-laq' },
        { arabic: 'مِنْ مَسَدْ', latin: 'Min ma-sad' },
      ],
      [
        { arabic: 'اِذَا وَقَبْ', latin: 'I-dzaa wa-qab' },
        { arabic: 'اِذَا حَسَدْ', latin: 'I-dzaa ha-sad' },
      ],
      [
        { arabic: 'وَلَا شَطَطْ', latin: 'Wa laa sya-thath' },
        { arabic: 'مُحِيطْ', latin: 'Mu-hiith' },
      ],
      [
        { arabic: 'ذِى الْبُرُوجْ', latin: 'Dzil-bu-ruuj' },
        { arabic: 'مِنْ وَرَائِهِمْ مُحِيطْ', latin: 'Miw wa-raa-i-him mu-hiith' },
      ],
    ]
  ),
  buildPage(
    5,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Huruf Lin (وْ dan يْ Setelah Fathah)',
    'Fathah bertemu Waw sukun dibaca lembut "au"; Fathah bertemu Ya sukun dibaca lembut "ai".',
    'Jangan memanjangkan huruf Lin di tengah kata.',
    [
      [
        { arabic: 'خَوْفٍ', latin: 'Khau-fin' },
        { arabic: 'قَوْلٌ', latin: 'Qau-lun' },
        { arabic: 'يَوْمٌ', latin: 'Yau-mun' },
        { arabic: 'قَوْمٌ', latin: 'Qau-mun' },
      ],
      [
        { arabic: 'بَيْتٍ', latin: 'Bai-tin' },
        { arabic: 'لَيْلٌ', latin: 'Lai-lun' },
        { arabic: 'خَيْرٌ', latin: 'Khai-run' },
        { arabic: 'رَيْبَ', latin: 'Rai-ba' },
      ],
      [
        { arabic: 'لِاِيْلٰفِ قُرَيْشٍ', latin: 'Li-ii-laa-fi Qu-rai-syin' },
        { arabic: 'مِنْ خَوْفٍ', latin: 'Min khau-fin' },
      ],
      [
        { arabic: 'صَوْتٌ', latin: 'Shau-tun' },
        { arabic: 'مَوْتٌ', latin: 'Mau-tun' },
        { arabic: 'سَوْفَ', latin: 'Sau-fa' },
        { arabic: 'حَوْلَ', latin: 'Hau-la' },
      ],
      [
        { arabic: 'كَيْفَ', latin: 'Kai-fa' },
        { arabic: 'عَيْنٌ', latin: '‘Ai-nun' },
        { arabic: 'بَيْنَ', latin: 'Bai-na' },
        { arabic: 'شَيْءٍ', latin: 'Syai-in' },
      ],
      [
        { arabic: 'غَيْرِ الْمَغْضُوبِ', latin: 'Ghai-ril-magh-dhuub' },
        { arabic: 'لَيَالٍ وَ لَيْلٍ', latin: 'La-yaa-liw wa lail' },
      ],
    ]
  ),
  buildPage(
    6,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Sukun Huruf Sifat Hams (ف ح ث هـ ش خ ص س ك ت)',
    'Huruf Hams mengeluarkan sedikit desis napas lembut saat disukun, terutama Kaf (كْ) dan Ta (تْ).',
    'Desis Kaf dan Ta harus halus dan wajar, jangan berlebihan.',
    [
      [
        { arabic: 'يَكْتُبُ', latin: 'Yak-tu-bu' },
        { arabic: 'اَكْبَرُ', latin: 'Ak-ba-ru' },
        { arabic: 'لَكُمْ', latin: 'La-kum' },
      ],
      [
        { arabic: 'فِتْنَةٌ', latin: 'Fit-na-tun' },
        { arabic: 'اَتْبَعَ', latin: 'At-ba-‘a' },
        { arabic: 'مَثْوَى', latin: 'Mats-waa' },
      ],
      [
        { arabic: 'اِفْتَحْ', latin: 'If-tah' },
        { arabic: 'نَسْتَعِينُ', latin: 'Nas-ta-‘ii-nu' },
        { arabic: 'يَشْهَدُ', latin: 'Yasy-ha-du' },
      ],
      [
        { arabic: 'يَذْكُرُونَ', latin: 'Yadz-ku-ruu-na' },
        { arabic: 'مِكْيَالٌ', latin: 'Mik-yaa-lun' },
        { arabic: 'نَكْتُبُ', latin: 'Nak-tu-bu' },
      ],
      [
        { arabic: 'جَنَّاتٍ تَجْرِى', latin: 'Jan-naa-tin taj-rii' },
        { arabic: 'خَلَقْتَ', latin: 'Kha-laq-ta' },
        { arabic: 'أَنْعَمْتَ', latin: 'An-‘am-ta' },
      ],
      [
        { arabic: 'مُصْلِحُونَ', latin: 'Mush-li-huu-na' },
        { arabic: 'مُخْلِصِينَ', latin: 'Mukh-li-shii-na' },
        { arabic: 'يُفْلِحُونَ', latin: 'Yuf-li-huu-na' },
      ],
    ]
  ),
  buildPage(
    7,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Membedakan Huruf Sukun yang Mirip',
    'Latih ketelitian agar suara sukun tidak tertukar (contoh: صْ vs سْ, ذْ vs زْ, ضْ vs دْ).',
    'Dhad sukun (ضْ) tidak memantul seperti Dal sukun (دْ).',
    [
      [
        { arabic: 'يَصْبِرُ ≠ يَسْبِقُ', latin: 'Yash-bi-ru ≠ Yas-bi-qu' },
        { arabic: 'يَضْرِبُ ≠ يَدْرُسُ', latin: 'Yadh-ri-bu ≠ Yad-ru-su' },
      ],
      [
        { arabic: 'اِذْكُرْ ≠ اِزْدَادَ', latin: 'Idz-kur ≠ Iz-daa-da' },
        { arabic: 'اَطْعَمَ ≠ اَتْمَمَ', latin: 'Ath-‘a-ma ≠ At-ma-ma' },
      ],
      [
        { arabic: 'اَعْلَمُ ≠ اَأْلَمُ', latin: 'A‘-la-mu ≠ A’-la-mu' },
        { arabic: 'مُحْسِنٌ ≠ مُخْلِصٌ', latin: 'Muh-si-nun ≠ Mukh-li-shun' },
      ],
      [
        { arabic: 'يَظْلِمُ ≠ يَزْحَمُ', latin: 'Yazh-li-mu ≠ Yaz-ha-mu' },
        { arabic: 'تَشْكُرُ ≠ تَثْقُلُ', latin: 'Tasy-ku-ru ≠ Tats-qu-lu' },
      ],
      [
        { arabic: 'اَقْرَبُ ≠ اَكْرَمُ', latin: 'Aq-ra-bu ≠ Ak-ra-mu' },
        { arabic: 'يَغْشَى ≠ يَخْشَى', latin: 'Yagh-syaa ≠ Yakh-syaa' },
      ],
      [
        { arabic: 'مَبْسُوطٌ ≠ مَقْبُوضٌ', latin: 'Mab-suu-thun ≠ Maq-buu-dhun' },
        { arabic: 'نَصْرٌ ≠ نَسْرٌ', latin: 'Nash-run ≠ Nas-run' },
      ],
    ]
  ),
  buildPage(
    8,
    '3A',
    'Tingkat 3A: Sukun, Qalqalah & Huruf Lin',
    'Evaluasi Tingkat 3A (Sukun & Qalqalah)',
    'Pastikan tidak ada bunyi memantul pada selain huruf Qalqalah, dan huruf Lin dibaca lunak.',
    'Baca setiap kata dengan mantap dan bersih.',
    [
      [
        { arabic: 'لَيْلَةِ الْقَدْرِ', latin: 'Lai-la-til-qad-ri' },
        { arabic: 'اِقْرَأْ بِاسْمِ رَبِّكَ', latin: 'Iq-ra’ bis-mi rab-bi-ka' },
      ],
      [
        { arabic: 'وَاِنْ تَصْبِرُوا وَتَتَّقُوا', latin: 'Wa in tash-bi-ruu wa tat-ta-quu' },
      ],
      [
        { arabic: 'فَاذْكُرُونِى اَذْكُرْكُمْ', latin: 'Fadz-ku-ruu-nii adz-kur-kum' },
      ],
      [
        { arabic: 'اَلَمْ نَشْرَحْ لَكَ صَدْرَكَ', latin: 'A-lam nasy-rah la-ka shad-rak' },
      ],
      [
        { arabic: 'وَوَضَعْنَا عَنْكَ وِزْرَكَ', latin: 'Wa wa-dha‘-naa ‘ang-ka wiz-rak' },
      ],
      [
        { arabic: 'قُلْ اَعُوذُ بِرَبِّ الْفَلَقِ', latin: 'Qul a-‘uu-dzu bi-rab-bil-fa-laq' },
      ],
    ],
    true
  ),
  buildPage(
    9,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Pengenalan Tanda Tasydid / Syaddah (ـّ)',
    'Tasydid berarti huruf ganda (satu mati + satu hidup). Tekan suara sejenak pada huruf bertasydid.',
    'Tahan tekanan secara tepat tanpa memantul.',
    [
      [
        { arabic: 'رَبِّ', latin: 'Rab-bi' },
        { arabic: 'حَقٌّ', latin: 'Haq-qun' },
        { arabic: 'حَبَّ', latin: 'Hab-ba' },
        { arabic: 'شَرِّ', latin: 'Syar-ri' },
      ],
      [
        { arabic: 'تَبَّتْ', latin: 'Tab-bat' },
        { arabic: 'قَدَّرَ', latin: 'Qad-da-ra' },
        { arabic: 'عَلَّمَ', latin: '‘Al-la-ma' },
        { arabic: 'سَبَّحَ', latin: 'Sab-ba-ha' },
      ],
      [
        { arabic: 'اِيَّاكَ', latin: 'Iy-yaa-ka' },
        { arabic: 'قُوَّةٌ', latin: 'Quw-wa-tun' },
        { arabic: 'صِدِّيقٌ', latin: 'Shid-dii-qun' },
      ],
      [
        { arabic: 'كَلَّا', latin: 'Kal-laa' },
        { arabic: 'حَتَّى', latin: 'Hat-taa' },
        { arabic: 'يَسَّرَ', latin: 'Yas-sa-ra' },
        { arabic: 'بَشَّرَ', latin: 'Basy-sya-ra' },
      ],
      [
        { arabic: 'نَزَّلَ', latin: 'Naz-za-la' },
        { arabic: 'صَدَّقَ', latin: 'Shad-da-qa' },
        { arabic: 'كَذَّبَ', latin: 'Kadz-dza-ba' },
        { arabic: 'طَهَّرَ', latin: 'Thah-ha-ra' },
      ],
      [
        { arabic: 'عَلَّمَ الْاِنْسَانَ مَا لَمْ يَعْلَمْ', latin: '‘Al-la-mal-in-saa-na maa lam ya‘-lam' },
      ],
    ]
  ),
  buildPage(
    10,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Ghunnah Musyaddadah (نّ dan مّ Bertasydid)',
    'Setiap Nun tasydid (نّ) dan Mim tasydid (مّ) wajib didengungkan ke hidung selama 2–3 harakat.',
    'Rasakan getaran lembut di pangkal hidung (Al-Khaisyum).',
    [
      [
        { arabic: 'اِنَّ', latin: 'In-na (dengung)' },
        { arabic: 'اَنَّ', latin: 'An-na' },
        { arabic: 'ثُمَّ', latin: 'Tsum-ma' },
        { arabic: 'عَمَّ', latin: '‘Am-ma' },
      ],
      [
        { arabic: 'جَنَّةٌ', latin: 'Jan-na-tun' },
        { arabic: 'النَّاسِ', latin: 'An-naa-si' },
        { arabic: 'اُمَّةٌ', latin: 'Um-ma-tun' },
        { arabic: 'مِمَّا', latin: 'Mim-maa' },
      ],
      [
        { arabic: 'عَمَّ يَتَسَاءَلُونَ', latin: '‘Am-ma ya-ta-saa-a-luu-na' },
        { arabic: 'اِنَّ اللّٰهَ مَعَ الصَّابِرِينَ', latin: 'In-nal-laa-ha ma-‘ash-shaa-bi-riin' },
      ],
      [
        { arabic: 'مِنَّا', latin: 'Min-naa' },
        { arabic: 'اِنِّى', latin: 'In-nii' },
        { arabic: 'فَاَمَّا', latin: 'Fa am-maa' },
        { arabic: 'لَمَّا', latin: 'Lam-maa' },
      ],
      [
        { arabic: 'مُحَمَّدٌ', latin: 'Mu-ham-ma-dun' },
        { arabic: 'سُمِّيَتْ', latin: 'Sum-mi-yat' },
        { arabic: 'اَلْجَنَّةُ', latin: 'Al-jan-na-tu' },
        { arabic: 'جَهَنَّمَ', latin: 'Ja-han-na-ma' },
      ],
      [
        { arabic: 'فَاِمَّا مَنًّا بَعْدُ', latin: 'Fa im-maa man-nam ba‘-du' },
        { arabic: 'ثُمَّ كَلَّا سَيَعْلَمُونَ', latin: 'Tsum-ma kal-laa sa-ya‘-la-muun' },
      ],
    ]
  ),
  buildPage(
    11,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Alif Lam Qamariyah (Idzhar Qamariyah)',
    'Alif Lam bertemu 14 huruf Qamariyah (ا ب غ ح ج ك و خ ف ع ق ي م هـ): Lam sukun dibaca jelas "Al".',
    'Contoh: اَلْقَمَرُ, اَلْحَمْدُ, اَلْمَلِكُ.',
    [
      [
        { arabic: 'اَلْقَمَرُ', latin: 'Al-qa-ma-ru' },
        { arabic: 'اَلْحَمْدُ', latin: 'Al-ham-du' },
        { arabic: 'اَلْعَالَمِينَ', latin: 'Al-‘aa-la-mii-na' },
      ],
      [
        { arabic: 'اَلْمُسْتَقِيمَ', latin: 'Al-mus-ta-qii-ma' },
        { arabic: 'اَلْكَوْثَرَ', latin: 'Al-kau-tsa-ra' },
        { arabic: 'اَلْغَفُورُ', latin: 'Al-gha-fuu-ru' },
      ],
      [
        { arabic: 'بِالْحَقِّ', latin: 'Bil-haq-qi' },
        { arabic: 'فِى الْاَرْضِ', latin: 'Fil-ar-dhi' },
        { arabic: 'وَالْفَجْرِ', latin: 'Wal-faj-ri' },
      ],
      [
        { arabic: 'اَلْاَوَّلُ', latin: 'Al-aw-wa-lu' },
        { arabic: 'اَلْبَصِيرُ', latin: 'Al-ba-shii-ru' },
        { arabic: 'اَلْجَنَّةُ', latin: 'Al-jan-na-tu' },
      ],
      [
        { arabic: 'اَلْخَبِيرُ', latin: 'Al-kha-bii-ru' },
        { arabic: 'اَلْوَدُودُ', latin: 'Al-wa-duu-du' },
        { arabic: 'اَلْهَادِى', latin: 'Al-haa-dii' },
      ],
      [
        { arabic: 'اَلْيَوْمِ الْاٰخِرِ', latin: 'Al-yau-mil-aa-khi-ri' },
        { arabic: 'هُوَ الْحَقُّ الْمُبِينُ', latin: 'Hu-wal-haq-qul-mu-biin' },
      ],
    ]
  ),
  buildPage(
    12,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Alif Lam Syamsiyah (Idgham Syamsiyah)',
    'Alif Lam bertemu 14 huruf Syamsiyah: Lam dilebur ke huruf berikutnya yang bertasydid (Lam tidak dibaca).',
    'Contoh: اَلشَّمْسُ dibaca "Asy-syamsu", bukan "Al-syamsu".',
    [
      [
        { arabic: 'اَلشَّمْسُ', latin: 'Asy-syam-su' },
        { arabic: 'اَلرَّحْمٰنُ', latin: 'Ar-rah-maa-nu' },
        { arabic: 'اَلصَّمَدُ', latin: 'Ash-sha-ma-du' },
      ],
      [
        { arabic: 'اَلدِّينِ', latin: 'Ad-dii-ni' },
        { arabic: 'اَلصِّرَاطَ', latin: 'Ash-shi-raa-tha' },
        { arabic: 'اَلظَّالِمِينَ', latin: 'Azh-zhaa-li-mii-na' },
      ],
      [
        { arabic: 'وَالشَّمْسِ وَضُحٰهَا', latin: 'Wasy-syam-si wa dhu-haa-haa' },
        { arabic: 'وَالتِّينِ وَالزَّيْتُونِ', latin: 'Wat-tii-ni waz-zai-tuu-ni' },
      ],
      [
        { arabic: 'اَلثَّوَابُ', latin: 'Ats-tsa-waa-bu' },
        { arabic: 'اَلذِّكْرُ', latin: 'Adz-dzik-ru' },
        { arabic: 'اَلطَّارِقُ', latin: 'Ath-thaa-ri-qu' },
      ],
      [
        { arabic: 'اَلنَّجْمُ', latin: 'An-naj-mu' },
        { arabic: 'اَللَّيْلُ', latin: 'Al-lai-lu' },
        { arabic: 'اَلسَّمِيعُ', latin: 'As-sa-mii-‘u' },
      ],
      [
        { arabic: 'وَالسَّمَاءِ وَالطَّارِقِ', latin: 'Was-sa-maa-i wath-thaa-riq' },
        { arabic: 'وَالضُّحٰى وَاللَّيْلِ', latin: 'Wadh-dhu-haa wal-lail' },
      ],
    ]
  ),
  buildPage(
    13,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Perbandingan Alif Lam Qamariyah & Syamsiyah',
    'Latih perpindahan cepat antara bacaan Lam jelas dan Lam melebur.',
    'Perhatikan tanda sukun di atas Lam (Qamariyah) vs tasydid di huruf setelah Lam (Syamsiyah).',
    [
      [
        { arabic: 'اَلْحَمْدُ ↔ اَلرَّحِيمُ', latin: 'Al-ham-du ↔ Ar-ra-hii-mu' },
        { arabic: 'اَلْمَلِكُ ↔ اَلْقُدُّوسُ ↔ اَلسَّلَامُ', latin: 'Al-ma-li-ku ↔ Al-qud-duu-su ↔ As-sa-laa-mu' },
      ],
      [
        { arabic: 'رَبِّ الْعَالَمِينَ', latin: 'Rab-bil-‘aa-la-mii-na' },
        { arabic: 'يَوْمِ الدِّينِ', latin: 'Yau-mid-dii-ni' },
      ],
      [
        { arabic: 'وَاللَّيْلِ وَالنَّهَارِ', latin: 'Wal-lai-li wan-na-haa-ri' },
        { arabic: 'فِى السَّمٰوٰتِ وَالْاَرْضِ', latin: 'Fis-sa-maa-waa-ti wal-ar-dhi' },
      ],
      [
        { arabic: 'اَلْغَفُورُ ↔ اَلرَّؤُوفُ', latin: 'Al-gha-fuu-ru ↔ Ar-ra-uu-fu' },
        { arabic: 'اَلْعَزِيزُ ↔ اَلصَّادِقُ', latin: 'Al-‘a-zii-zu ↔ Ash-shaa-di-qu' },
      ],
      [
        { arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', latin: 'Mi-nal-jin-na-ti wan-naas' },
        { arabic: 'خَلْقِ السَّمٰوٰتِ وَالْاَرْضِ', latin: 'Khal-qis-sa-maa-waa-ti wal-ardh' },
      ],
      [
        { arabic: 'فِيْهِ الظُّلُمَاتُ وَالنُّورُ', latin: 'Fii-hizh-zhu-lu-maa-tu wan-nuur' },
      ],
    ]
  ),
  buildPage(
    14,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Latihan Tasydid pada Kata Majemuk & Ayat',
    'Bacalah rangkaian ayat dengan tekanan tasydid dan dengung ghunnah yang seimbang.',
    'Jaga panjang dengung 2 ketukan pada نّ dan مّ.',
    [
      [
        { arabic: 'اِنَّا اَعْطَيْنَاكَ الْكَوْثَرَ', latin: 'In-naa a‘-thai-naa-kal-kau-tsar' },
        { arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', latin: 'Fa-shal-li li-rab-bi-ka wan-har' },
      ],
      [
        { arabic: 'اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ', latin: 'In-na syaa-ni-a-ka hu-wal-ab-tar' },
      ],
      [
        { arabic: 'وَلَا يَحُضُّ عَلٰى طَعَامِ الْمِسْكِينِ', latin: 'Wa laa ya-hudh-dhu ‘a-laa tha-‘aa-mil-mis-kiin' },
      ],
      [
        { arabic: 'اَلَّذِى يُكَذِّبُ بِالدِّينِ', latin: 'Al-la-dzii yu-kadz-dzi-bu bid-diin' },
        { arabic: 'فَذٰلِكَ الَّذِى يَدُعُّ الْيَتِيمَ', latin: 'Fa dzaa-li-kal-la-dzii ya-du‘-‘ul-ya-tiim' },
      ],
      [
        { arabic: 'ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ', latin: 'Tsum-ma la-tus-a-lun-na yau-ma-i-dzin ‘a-nin-na-‘iim' },
      ],
      [
        { arabic: 'كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ', latin: 'Kal-laa lau ta‘-la-muu-na ‘il-mal-ya-qiin' },
      ],
    ]
  ),
  buildPage(
    15,
    '3B',
    'Tingkat 3B: Tasydid, Ghunnah & Alif Lam',
    'Evaluasi Tingkat 3B (Tasydid, Ghunnah & Alif Lam)',
    'Uji ketepatan tekanan tasydid, dengung ghunnah, serta Alif Lam Qamariyah/Syamsiyah.',
    'Baca dengan tartil dan tenang.',
    [
      [
        { arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', latin: 'Bis-mil-laa-hir-rah-maa-nir-ra-hiim' },
        { arabic: 'قُلْ اَعُوذُ بِرَبِّ النَّاسِ', latin: 'Qul a-‘uu-dzu bi-rab-bin-naas' },
      ],
      [
        { arabic: 'مَلِكِ النَّاسِ اِلٰهِ النَّاسِ', latin: 'Ma-li-kin-naas, i-laa-hin-naas' },
      ],
      [
        { arabic: 'الَّذِى يُوَسْوِسُ فِى صُدُورِ النَّاسِ', latin: 'Al-la-dzii yu-was-wi-su fii shu-duu-rin-naas' },
      ],
      [
        { arabic: 'وَالْعَصْرِ ۝ اِنَّ الْاِنْسَانَ لَفِى خُسْرٍ ۝', latin: 'Wal-‘ashr. In-nal-in-saa-na la-fii khusr.' },
      ],
      [
        { arabic: 'اَلْهَاكُمُ التَّكَاثُرُ ۝ حَتّٰى زُرْتُمُ الْمَقَابِرَ ۝', latin: 'Al-haa-ku-mut-ta-kaa-tsur. Hat-taa zur-tu-mul-ma-qaa-bir.' },
      ],
      [
        { arabic: 'اِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ', latin: 'In-na rab-ba-hum bi-him yau-ma-i-dzil la-kha-biir' },
      ],
    ],
    true
  ),
  buildPage(
    16,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Idzhar Halqi (Bacaan Jelas Tanpa Dengung)',
    'Nun sukun (نْ) atau Tanwin bertemu huruf tenggorokan (ء هـ ع ح غ خ) dibaca jelas tanpa dengung.',
    'Suara Nun tidak ditahan atau dipantulkan.',
    [
      [
        { arabic: 'مِنْ خَوْفٍ', latin: 'Min khau-fin' },
        { arabic: 'مَنْ اٰمَنَ', latin: 'Man aa-ma-na' },
        { arabic: 'عَلِيمٌ حَكِيمٌ', latin: '‘A-lii-mun ha-kii-mun' },
      ],
      [
        { arabic: 'سَلَامٌ هِىَ', latin: 'Sa-laa-mun hi-ya' },
        { arabic: 'يَنْهَوْنَ', latin: 'Yan-hau-na' },
        { arabic: 'مِنْ غِلٍّ', latin: 'Min ghil-lin' },
      ],
      [
        { arabic: 'كُفُوًا اَحَدٌ', latin: 'Ku-fu-wan a-ha-dun' },
        { arabic: 'نَارٌ حَامِيَةٌ', latin: 'Naa-run haa-mi-ya-tun' },
      ],
      [
        { arabic: 'مِنْ عِلْمٍ', latin: 'Min ‘il-min' },
        { arabic: 'أَنْعَمْتَ', latin: 'An-‘am-ta' },
        { arabic: 'حَقٌّ عَلَى', latin: 'Haq-qun ‘a-laa' },
      ],
      [
        { arabic: 'عَذَابٌ أَلِيمٌ', latin: '‘A-dzaa-bun a-lii-mun' },
        { arabic: 'عَلِيمٌ خَبِيرٌ', latin: '‘A-lii-mun kha-bii-run' },
      ],
      [
        { arabic: 'مِنْ حَيْثُ لَا يَحْتَسِبُ', latin: 'Min hai-tsu laa yah-ta-sib' },
        { arabic: 'يَوْمَئِذٍ خَاشِعَةٌ', latin: 'Yau-ma-i-dzin khaa-syi-‘ah' },
      ],
    ]
  ),
  buildPage(
    17,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Idgham Bighunnah (Melebur dengan Dengung: ي ن م و)',
    'Nun sukun atau Tanwin bertemu ي ن م و dilebur masuk ke huruf berikutnya disertai dengung 2–3 harakat.',
    'Kecuali jika dalam satu kata seperti دُنْيَا dan بُنْيَانٌ (dibaca jelas/Idzhar Muthlaq).',
    [
      [
        { arabic: 'مَنْ يَعْمَلْ', latin: 'May-ya‘-mal' },
        { arabic: 'مِنْ نِعْمَةٍ', latin: 'Min-ni‘-ma-tin' },
        { arabic: 'مِنْ مَاءٍ', latin: 'Mim-maa-in' },
      ],
      [
        { arabic: 'مِنْ وَرَائِهِمْ', latin: 'Miw-wa-raa-i-him' },
        { arabic: 'خَيْرًا يَرَهُ', latin: 'Khai-ray-ya-rah' },
        { arabic: 'لَهَبٍ وَتَبَّ', latin: 'La-ha-biw-wa-tabb' },
      ],
      [
        { arabic: 'صُحُفًا مُطَهَّرَةً', latin: 'Shu-hu-fam-mu-thah-ha-rah' },
        { arabic: 'حَبْلٌ مِنْ مَسَدٍ', latin: 'Hab-lum-mim-ma-sad' },
      ],
      [
        { arabic: 'مَنْ يَقُولُ', latin: 'May-ya-quu-lu' },
        { arabic: 'لَنْ نُؤْمِنَ', latin: 'Lan-nu’-mi-na' },
        { arabic: 'مِنْ وَلِىٍّ', latin: 'Miw-wa-liy-yin' },
      ],
      [
        { arabic: 'يَوْمَئِذٍ نَاعِمَةٌ', latin: 'Yau-ma-i-dzin-naa-‘i-mah' },
        { arabic: 'بَرْقٌ يَجْعَلُونَ', latin: 'Bar-quy-yaj-‘a-luun' },
      ],
      [
        { arabic: 'دُنْيَا — بُنْيَانٌ — صِنْوَانٌ', latin: 'Dun-yaa — Bun-yaa-nun — Shin-waa-nun', note: 'Idzhar Muthlaq (1 kata, jelas)' },
      ],
    ]
  ),
  buildPage(
    18,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Idgham Bilaghunnah (Melebur Tanpa Dengung: ل dan ر)',
    'Nun sukun atau Tanwin bertemu ل atau ر langsung masuk ke huruf berikutnya tanpa dengung.',
    'Suara Nun hilang sepenuhnya masuk ke Lam atau Ra.',
    [
      [
        { arabic: 'مِنْ لَدُنْهُ', latin: 'Mil-la-dun-hu' },
        { arabic: 'مِنْ رَبِّهِمْ', latin: 'Mir-rab-bi-him' },
        { arabic: 'هُدًى لِلْمُتَّقِينَ', latin: 'Hu-dal-lil-mut-ta-qiin' },
      ],
      [
        { arabic: 'غَفُورٌ رَحِيمٌ', latin: 'Gha-fuu-rur-ra-hiim' },
        { arabic: 'وَيْلٌ لِكُلِّ', latin: 'Wai-lul-li-kul-li' },
      ],
      [
        { arabic: 'فِى عِيشَةٍ رَاضِيَةٍ', latin: 'Fii ‘ii-sya-tir-raa-dhi-yah' },
        { arabic: 'خَيْرٌ لَكُمْ', latin: 'Khai-rul-la-kum' },
      ],
      [
        { arabic: 'وَلَمْ يَكُنْ لَهُ', latin: 'Wa lam ya-kul-la-hu' },
        { arabic: 'مِنْ رِزْقِ اللّٰهِ', latin: 'Mir-riz-qil-laah' },
      ],
      [
        { arabic: 'ثَمَرَةٍ رِزْقًا', latin: 'Tsa-ma-ra-tir-riz-qan' },
        { arabic: 'فَسَلَامٌ لَكَ', latin: 'Fa-sa-laa-mul-la-ka' },
      ],
      [
        { arabic: 'بَشَرًا رَسُولًا', latin: 'Ba-sya-rar-ra-suu-laa' },
        { arabic: 'رَحْمَةً لِلْعَالَمِينَ', latin: 'Rah-ma-tal-lil-‘aa-la-miin' },
      ],
    ]
  ),
  buildPage(
    19,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Iqlab (Berubah Menjadi Mim Dengung saat Bertemu ب)',
    'Nun sukun atau Tanwin bertemu huruf Ba (ب) berubah bunyi menjadi Mim disertai dengung lembut.',
    'Kedua bibir menutup ringan (tanpa ditekan keras) selama 2 harakat.',
    [
      [
        { arabic: 'مِنْ بَعْدِ', latin: 'Mim-ba‘-di' },
        { arabic: 'اَنْبِئْهُمْ', latin: 'Am-bi’-hum' },
        { arabic: 'سَمِيعٌ بَصِيرٌ', latin: 'Sa-mii-‘um-ba-shiir' },
      ],
      [
        { arabic: 'لَيُنْبَذَنَّ', latin: 'La-yum-ba-dzan-na' },
        { arabic: 'كِرَامٍ بَرَرَةٍ', latin: 'Ki-raa-mim-ba-ra-rah' },
      ],
      [
        { arabic: 'زَوْجٍ بَهِيجٍ', latin: 'Zau-jim-ba-hiij' },
        { arabic: 'عَلِيمٌ بِذَاتِ الصُّدُورِ', latin: '‘A-lii-mum-bi-dzaa-tish-shu-duur' },
      ],
      [
        { arabic: 'اَنْ بُورِكَ', latin: 'Am-buu-ri-ka' },
        { arabic: 'مِنْ بَيْنِ', latin: 'Mim-bai-ni' },
        { arabic: 'يُنْبِتُ', latin: 'Yum-bi-tu' },
      ],
      [
        { arabic: 'حِلٌّ بِهٰذَا الْبَلَدِ', latin: 'Hil-lum-bi-haa-dzal-ba-lad' },
        { arabic: 'آيَاتٍ بَيِّنَاتٍ', latin: 'Aa-yaa-tim-bay-yi-naat' },
      ],
      [
        { arabic: 'بَصِيرٌ بِالْعِبَادِ', latin: 'Ba-shii-rum-bil-‘i-baad' },
        { arabic: 'خَبِيرٌ بِمَا تَعْمَلُونَ', latin: 'Kha-bii-rum-bi-maa ta‘-ma-luun' },
      ],
    ]
  ),
  buildPage(
    20,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Ikhfa Haqiqi (Samar & Dengung pada 15 Huruf) — Bagian 1',
    'Nun sukun/Tanwin bertemu ت ث ج د ذ ز س ش dibaca samar menuju makhraj huruf berikutnya dengan dengung.',
    'Lidah bersiap di posisi huruf setelah Nun sebelum harakat berpindah.',
    [
      [
        { arabic: 'اَنْتُمْ', latin: 'An-tum (samar)' },
        { arabic: 'مِنْ تَحْتِهَا', latin: 'Min tah-ti-haa' },
        { arabic: 'مَنْثُورًا', latin: 'Man-tsuu-ran' },
      ],
      [
        { arabic: 'اَنْجَيْنَا', latin: 'An-jai-naa' },
        { arabic: 'عِنْدَ', latin: '‘In-da' },
        { arabic: 'مُنْذِرٌ', latin: 'Mun-dzi-run' },
      ],
      [
        { arabic: 'اَنْزَلْنَا', latin: 'An-zal-naa' },
        { arabic: 'اِنْسَانٌ', latin: 'In-saa-nun' },
        { arabic: 'مِنْ شَرِّ', latin: 'Min syar-ri' },
      ],
      [
        { arabic: 'مِنْ ذَهَبٍ', latin: 'Min dza-ha-bin' },
        { arabic: 'مِنْ دُونِ', latin: 'Min duu-ni' },
        { arabic: 'اَنْشَأْنَا', latin: 'An-sya’-naa' },
      ],
      [
        { arabic: 'جَنَّاتٍ تَجْرِى', latin: 'Jan-naa-tin taj-rii' },
        { arabic: 'مَاءً ثَجَّاجًا', latin: 'Maa-an tsaj-jaa-jan' },
      ],
      [
        { arabic: 'نَفْسًا زَكِيَّةً', latin: 'Naf-san za-kiy-yah' },
        { arabic: 'رَجُلًا سَلَمًا', latin: 'Ra-ju-lan sa-la-maa' },
      ],
    ]
  ),
  buildPage(
    21,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Ikhfa Haqiqi (ص ض ط ظ ف ق ك) — Bagian 2',
    'Jika bertemu huruf tebal (ص ض ط ظ ق), dengung Ikhfa ikut bernuansa tebal (Tafkhim).',
    'Jika bertemu ق/ك, pangkal lidah menutup jalan mulut sehingga bunyi terdengar "ng".',
    [
      [
        { arabic: 'مَنْصُورًا', latin: 'Man-shuu-ran' },
        { arabic: 'مَنْضُودٍ', latin: 'Man-dhuu-din' },
        { arabic: 'يَنْطِقُ', latin: 'Yan-thi-qu' },
      ],
      [
        { arabic: 'يَنْظُرُونَ', latin: 'Yan-zhu-ruu-na' },
        { arabic: 'اَنْفُسَهُمْ', latin: 'An-fu-sa-hum' },
        { arabic: 'مِنْ قَبْلُ', latin: 'Ming-qab-lu' },
      ],
      [
        { arabic: 'مِنْكُمْ', latin: 'Ming-kum' },
        { arabic: 'يَوْمَئِذٍ صَدَرًا', latin: 'Yau-ma-i-dzin sha-da-ran' },
        { arabic: 'كِتَابٌ كَرِيمٌ', latin: 'Ki-taa-bung-ka-riim' },
      ],
      [
        { arabic: 'عَنْ صَلَاتِهِمْ', latin: '‘An sha-laa-ti-him' },
        { arabic: 'مِنْ طَيِّبَاتِ', latin: 'Min thay-yi-baa-ti' },
        { arabic: 'مِنْ ضَعْفٍ', latin: 'Min dha‘-fin' },
      ],
      [
        { arabic: 'ظِلًّا ظَلِيلًا', latin: 'Zhil-lan zha-lii-laa' },
        { arabic: 'خَالِدًا فِيهَا', latin: 'Khaa-li-dan fii-haa' },
      ],
      [
        { arabic: 'مِنْ كُلِّ اَمْرٍ', latin: 'Ming-kul-li amr' },
        { arabic: 'سَمِيعٌ قَرِيبٌ', latin: 'Sa-mii-‘ung-qa-riib' },
      ],
    ]
  ),
  buildPage(
    22,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Hukum Mim Sukun: Ikhfa Syafawi & Idgham Mimi',
    'Mim sukun bertemu Ba (ب) dibaca samar berdengung (Ikhfa Syafawi); bertemu Mim (م) melebur berdengung (Idgham Mimi).',
    'Kedua bibir merapat lembut selama 2–3 harakat dengung.',
    [
      [
        { arabic: 'تَرْمِيهِمْ بِحِجَارَةٍ', latin: 'Tar-mii-him-bi-hi-jaa-rah' },
        { arabic: 'وَمَا هُمْ بِمُؤْمِنِينَ', latin: 'Wa maa hum-bi-mu’-mi-niin' },
      ],
      [
        { arabic: 'لَهُمْ مَغْفِرَةٌ', latin: 'La-hum-magh-fi-rah' },
        { arabic: 'كَمْ مِنْ فِئَةٍ', latin: 'Kam-min fi-a-tin' },
      ],
      [
        { arabic: 'اِنَّ رَبَّهُمْ بِهِمْ', latin: 'In-na rab-ba-hum-bi-him' },
        { arabic: 'اَطْعَمَهُمْ مِنْ جُوعٍ', latin: 'Ath-‘a-ma-hum-min juu-‘in' },
      ],
      [
        { arabic: 'اِلَيْهِمْ بِهَدِيَّةٍ', latin: 'I-lai-him-bi-ha-diy-yah' },
        { arabic: 'فَاحْكُمْ بَيْنَهُمْ', latin: 'Fah-kum-bai-na-hum' },
      ],
      [
        { arabic: 'وَهُمْ مُهْتَدُونَ', latin: 'Wa hum-muh-ta-duun' },
        { arabic: 'لَكُمْ مَا كَسَبْتُمْ', latin: 'La-kum-maa ka-sab-tum' },
      ],
      [
        { arabic: 'عَلَيْهِمْ مُؤْصَدَةٌ', latin: '‘A-lai-him-mu’-sha-dah' },
        { arabic: 'دَخَلْتُمْ بِهِنَّ', latin: 'Da-khal-tum-bi-hin-na' },
      ],
    ]
  ),
  buildPage(
    23,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Hukum Mim Sukun: Idzhar Syafawi',
    'Mim sukun bertemu huruf selain Ba dan Mim dibaca jelas tanpa dengung panjang (terutama saat bertemu و atau ف).',
    'Rapatkan bibir dengan tegas lalu langsung berpindah ke huruf berikutnya.',
    [
      [
        { arabic: 'هُمْ فِيهَا', latin: 'Hum fii-haa' },
        { arabic: 'عَلَيْهِمْ وَلَا', latin: '‘A-lai-him wa laa' },
        { arabic: 'اَنْعَمْتَ', latin: 'An-‘am-ta' },
      ],
      [
        { arabic: 'لَكُمْ دِينُكُمْ', latin: 'La-kum dii-nu-kum' },
        { arabic: 'اَلَمْ تَرَ', latin: 'A-lam ta-ra' },
        { arabic: 'اَلَمْ نَشْرَحْ', latin: 'A-lam nasy-rah' },
      ],
      [
        { arabic: 'وَاٰمَنَهُمْ مِنْ خَوْفٍ', latin: 'Wa aa-ma-na-hum min khauf' },
      ],
      [
        { arabic: 'هُمْ خَيْرُ الْبَرِيَّةِ', latin: 'Hum khai-rul-ba-riy-yah' },
        { arabic: 'جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ', latin: 'Ja-zaa-u-hum ‘in-da rab-bi-him' },
      ],
      [
        { arabic: 'لَمْ يَكُنْ', latin: 'Lam ya-kun' },
        { arabic: 'لَهُمْ جَنَّاتٌ', latin: 'La-hum jan-naa-tun' },
        { arabic: 'كُنْتُمْ تَعْمَلُونَ', latin: 'Kung-tum ta‘-ma-luun' },
      ],
      [
        { arabic: 'عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ', latin: '‘A-lai-him ghai-ril-magh-dhuub' },
      ],
    ]
  ),
  buildPage(
    24,
    '3C',
    'Tingkat 3C: Hukum Nun Sukun, Tanwin & Mim Sukun',
    'Evaluasi Tingkat 3C (Nun Sukun & Mim Sukun)',
    'Uji kemampuan membedakan 5 hukum Nun Sukun/Tanwin dan 3 hukum Mim Sukun dalam ayat.',
    'Tunjukkan ketepatan mana yang jelas (Idzhar), melebur (Idgham), dan berdengung samar (Ikhfa/Iqlab).',
    [
      [
        { arabic: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', latin: 'Min syar-ril-was-waa-sil-khan-naas' },
        { arabic: 'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ', latin: 'Fa may-ya‘-mal mits-qaa-la dzar-ra-tin khai-ray-ya-rah' },
      ],
      [
        { arabic: 'فِى عَمَدٍ مُمَدَّدَةٍ', latin: 'Fii ‘a-ma-dim-mu-mad-da-dah' },
        { arabic: 'لَا اَعْبُدُ مَا تَعْبُدُونَ', latin: 'Laa a‘-bu-du maa ta‘-bu-duun' },
      ],
      [
        { arabic: 'وَلَا اَنْتُمْ عَابِدُونَ مَا اَعْبُدُ', latin: 'Wa laa an-tum ‘aa-bi-duu-na maa a‘-bud' },
        { arabic: 'لَكُمْ دِينُكُمْ وَلِىَ دِينِ', latin: 'La-kum dii-nu-kum wa li-ya diin' },
      ],
      [
        { arabic: 'جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ', latin: 'Ja-zaa-u-hum ‘in-da rab-bi-him jan-naa-tu ‘adn' },
      ],
      [
        { arabic: 'نَارُ اللّٰهِ الْمُوقَدَةُ ۝ الَّتِى تَطَّلِعُ عَلَى الْاَفْئِدَةِ ۝', latin: 'Naa-rul-laa-hil-muu-qa-dah. Al-la-tii tat-tha-li-‘u ‘a-lal-af-i-dah.' },
      ],
      [
        { arabic: 'كَلَّا لَيُنْبَذَنَّ فِى الْحُطَمَةِ ۝', latin: 'Kal-laa la-yum-ba-dzan-na fil-hu-tha-mah.' },
      ],
    ],
    true
  ),
  buildPage(
    25,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Lafdzul Jalalah (اللّٰه): Tafkhim & Tarqiq',
    'Kata "Allah" dibaca tebal (Tafkhim) jika didahului Fathah/Dhammah, dan tipis (Tarqiq) jika didahului Kasrah.',
    'Perhatikan bunyi "Llaah" (tebal) vs "llaah" (tipis).',
    [
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ', latin: 'Qul hu-wal-laa-hu (Tebal)' },
        { arabic: 'رَسُولُ اللّٰهِ', latin: 'Ra-suu-lul-laa-hi (Tebal)' },
        { arabic: 'عَبْدُ اللّٰهِ', latin: '‘Ab-dul-laa-hi (Tebal)' },
      ],
      [
        { arabic: 'بِسْمِ اللّٰهِ', latin: 'Bis-mil-laa-hi (Tipis)' },
        { arabic: 'لِلّٰهِ', latin: 'Lil-laa-hi (Tipis)' },
        { arabic: 'فِى دِينِ اللّٰهِ', latin: 'Fii dii-nil-laa-hi (Tipis)' },
      ],
      [
        { arabic: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ', latin: 'Al-ham-du lil-laa-hi rab-bil-‘aa-la-miin' },
      ],
      [
        { arabic: 'شَهِدَ اللّٰهُ', latin: 'Sya-hi-dal-laa-hu (Tebal)' },
        { arabic: 'نَصْرُ اللّٰهِ', latin: 'Nash-rul-laa-hi (Tebal)' },
        { arabic: 'يُؤْمِنُ بِاللّٰهِ', latin: 'Yu’-mi-nu bil-laa-hi (Tipis)' },
      ],
      [
        { arabic: 'قُلِ اللّٰهُمَّ', latin: 'Qu-lil-laa-hum-ma (Tipis)' },
        { arabic: 'مِنْ عِنْدِ اللّٰهِ', latin: 'Min ‘in-dil-laa-hi (Tipis)' },
      ],
      [
        { arabic: 'اِنَّ اللّٰهَ بِكُلِّ شَيْءٍ عَلِيمٌ', latin: 'In-nal-laa-ha bi-kul-li syai-in ‘a-liim' },
      ],
    ]
  ),
  buildPage(
    26,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Hukum Huruf Ra (Tafkhim / Tebal)',
    'Ra dibaca tebal saat berharakat Fathah/Dhammah, atau sukun setelah huruf berharakat Fathah/Dhammah.',
    'Angkat pangkal lidah sedikit tanpa menggetarkan ujung lidah secara berlebihan.',
    [
      [
        { arabic: 'رَبَّنَا', latin: 'Rab-ba-naa' },
        { arabic: 'رُسُلٌ', latin: 'Ru-su-lun' },
        { arabic: 'قَرْيَةٍ', latin: 'Qar-ya-tin' },
      ],
      [
        { arabic: 'قُرْاٰنٌ', latin: 'Qur-aa-nun' },
        { arabic: 'وَالْاَرْضِ', latin: 'Wal-ar-dhi' },
        { arabic: 'مُرْسَلِينَ', latin: 'Mur-sa-liin' },
      ],
      [
        { arabic: 'رَبِّ اشْرَحْ لِى صَدْرِى', latin: 'Rab-bisy-rah lii shad-rii' },
      ],
      [
        { arabic: 'رَحْمَةً', latin: 'Rah-ma-tan' },
        { arabic: 'يَرْضَوْنَ', latin: 'Yar-dhau-na' },
        { arabic: 'بُرْهَانٌ', latin: 'Bur-haa-nun' },
      ],
      [
        { arabic: 'مِرْصَادًا', latin: 'Mir-shaa-daa', note: 'Ra sukun bertemu huruf Isti’la (tebal)' },
        { arabic: 'قِرْطَاسٍ', latin: 'Qir-thaa-sin', note: 'Ra sukun bertemu Tha (tebal)' },
      ],
      [
        { arabic: 'اِنَّ رَبَّكَ لَبِالْمِرْصَادِ', latin: 'In-na rab-ba-ka la-bil-mir-shaad' },
      ],
    ]
  ),
  buildPage(
    27,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Hukum Huruf Ra (Tarqiq / Tipis)',
    'Ra dibaca tipis saat berharakat Kasrah, atau sukun setelah Kasrah asli (bukan diikuti huruf Isti’la).',
    'Turunkan pangkal lidah dan tersenyum ringan agar suara Ra tipis.',
    [
      [
        { arabic: 'رِزْقًا', latin: 'Riz-qan' },
        { arabic: 'فِرْعَوْنَ', latin: 'Fir-‘au-na' },
        { arabic: 'مِرْيَةٍ', latin: 'Mir-ya-tin' },
      ],
      [
        { arabic: 'بَصِيرٌ', latin: 'Ba-shiir (Tipis saat waqaf)' },
        { arabic: 'خَبِيرٌ', latin: 'Kha-biir (Tipis saat waqaf)' },
        { arabic: 'قَدِيرٌ', latin: 'Qa-diir (Tipis saat waqaf)' },
      ],
      [
        { arabic: 'وَبَشِّرِ الصَّابِرِينَ', latin: 'Wa basy-syi-rish-shaa-bi-riin' },
      ],
      [
        { arabic: 'رِجَالٌ', latin: 'Ri-jaa-lun' },
        { arabic: 'شِرْعَةً', latin: 'Syir-‘a-tan' },
        { arabic: 'اَنْذِرْهُمْ', latin: 'An-dzir-hum' },
      ],
      [
        { arabic: 'مِنْ خَيْرٍ ۝', latin: 'Min khair (Tipis setelah Ya sukun)' },
        { arabic: 'لَا ضَيْرَ ۝', latin: 'Laa dhair (Tipis setelah Ya sukun)' },
      ],
      [
        { arabic: 'فَاذْكُرُونِى فِى السَّرَّاءِ وَالضَّرَّاءِ', latin: 'Fadz-ku-ruu-nii fis-sar-raa-i wadh-dhar-raa’' },
      ],
    ]
  ),
  buildPage(
    28,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Mengenal Hamzah Washal (ٱ)',
    'Hamzah Washal dibaca jika di awal kalimat, dan gugur (tidak dibaca) jika disambung dari kata sebelumnya.',
    'Pada kata kerja tanpa Alif Lam, lihat huruf ketiga untuk menentukan harakat awal (Dhammah -> U, selainnya -> I).',
    [
      [
        { arabic: 'اِهْدِنَا', latin: 'Ih-di-naa (awal)' },
        { arabic: 'اُدْعُ اِلٰى', latin: 'Ud-‘u i-laa (awal)' },
        { arabic: 'اُتْلُ مَا', latin: 'Ut-lu maa (awal)' },
      ],
      [
        { arabic: 'وَاهْدِنَا', latin: 'Wah-di-naa (sambung)' },
        { arabic: 'وَادْعُ', latin: 'Wad-‘u (sambung)' },
        { arabic: 'قُلِ انْظُرُوا', latin: 'Qu-lin-zhu-ruu (sambung)' },
      ],
      [
        { arabic: 'بِاسْمِ رَبِّكَ', latin: 'Bis-mi rab-bi-ka' },
        { arabic: 'وَاذْكُرْ رَبَّكَ', latin: 'Wadz-kur rab-ba-ka' },
      ],
      [
        { arabic: 'اِقْرَأْ', latin: 'Iq-ra’ (awal -> I)' },
        { arabic: 'اُخْرُجْ', latin: 'Ukh-ruj (awal -> U)' },
        { arabic: 'اِسْتَغْفِرْ', latin: 'Is-tagh-fir (awal -> I)' },
      ],
      [
        { arabic: 'فَاسْتَغْفِرْهُ', latin: 'Fas-tagh-fir-hu (sambung)' },
        { arabic: 'ثُمَّ اقْضُوا', latin: 'Tsum-maq-dhuu (sambung)' },
      ],
      [
        { arabic: 'وَقُلِ اعْمَلُوا فَسَيَرَى اللّٰهُ عَمَلَكُمْ', latin: 'Wa qu-li‘-ma-luu fa sa-ya-ral-laa-hu ‘a-ma-la-kum' },
      ],
    ]
  ),
  buildPage(
    29,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Latihan Gabungan Tajwid Jilid 3',
    'Gabungkan seluruh kaidah Sukun, Qalqalah, Tasydid, Nun/Mim Sukun, dan Ra dalam bacaan ayat.',
    'Perhatikan ritme panjang-pendek serta konsistensi dengung 2 harakat.',
    [
      [
        { arabic: 'وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', latin: 'Wa ta-waa-shau bil-haq-qi wa ta-waa-shau bish-shabr' },
      ],
      [
        { arabic: 'اِنَّ الْاِنْسَانَ لَفِى خُسْرٍ', latin: 'In-nal-in-saa-na la-fii khusr' },
      ],
      [
        { arabic: 'اِلَّا الَّذِينَ اٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ', latin: 'Il-lal-la-dzii-na aa-ma-nuu wa ‘a-mi-lush-shaa-li-haat' },
      ],
      [
        { arabic: 'قَدْ اَفْلَحَ مَنْ زَكّٰهَا ۝ وَقَدْ خَابَ مَنْ دَسّٰهَا ۝', latin: 'Qad af-la-ha man zak-kaa-haa. Wa qad khaa-ba man das-saa-haa.' },
      ],
      [
        { arabic: 'فَاَمَّا مَنْ اَعْطٰى وَاتَّقٰى ۝ وَصَدَّقَ بِالْحُسْنٰى ۝', latin: 'Fa am-maa man a‘-thaa wat-ta-qaa. Wa shad-da-qa bil-hus-naa.' },
      ],
      [
        { arabic: 'فَسَنُيَسِّرُهُ لِلْيُسْرٰى ۝', latin: 'Fa sa-nu-yas-si-ru-huu lil-yus-raa.' },
      ],
    ]
  ),
  buildPage(
    30,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Evaluasi Paruh Tingkat 3D (Surat Al-Qadr)',
    'Uji penguasaan Sukun, Qalqalah, Tasydid, Alif Lam, Hukum Nun & Mim Sukun dengan tartil.',
    'Lanjutkan ke halaman 31–38 untuk memperdalam latihan tajwid dan tartil ayat.',
    [
      [
        { arabic: 'اِنَّا اَنْزَلْنَاهُ فِى لَيْلَةِ الْقَدْرِ', latin: 'In-naa an-zal-naa-hu fii lai-la-til-qadr' },
      ],
      [
        { arabic: 'وَمَا اَدْرٰىكَ مَا لَيْلَةُ الْقَدْرِ', latin: 'Wa maa ad-raa-ka maa lai-la-tul-qadr' },
      ],
      [
        { arabic: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ اَلْفِ شَهْرٍ', latin: 'Lai-la-tul-qad-ri khai-rum-min al-fi syahr' },
      ],
      [
        { arabic: 'تَنَزَّلُ الْمَلٰئِكَةُ وَالرُّوحُ فِيهَا بِاِذْنِ رَبِّهِمْ مِنْ كُلِّ اَمْرٍ', latin: 'Ta-naz-za-lul-ma-laa-i-ka-tu war-ruu-hu fii-haa bi-idz-ni rab-bi-him ming-kul-li amr' },
      ],
      [
        { arabic: 'سَلَامٌ هِىَ حَتّٰى مَطْلَعِ الْفَجْرِ', latin: 'Sa-laa-mun hi-ya hat-taa math-la-‘il-fajr' },
      ],
      [
        { arabic: 'فَاسْتَمِعُوا لَهُ وَاَنْصِتُوا لَعَلَّكُمْ تُرْحَمُونَ', latin: 'Fas-ta-mi-‘uu la-huu wa an-shi-tuu la-‘al-la-kum tur-ha-muun' },
      ],
    ],
    true
  ),
  buildPage(
    31,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Latihan Lanjutan: Tebal & Tipis Huruf Ra + Lafdzul Jalalah',
    'Latih pergantian cepat antara Ra Tafkhim/Tarqiq dan Lafdzul Jalalah dalam satu penggalan ayat.',
    'Ra setelah kasrah yang langsung bertemu huruf isti’la dibaca tebal; selainnya dibaca tipis.',
    [
      [
        { arabic: 'رَسُولُ اللّٰهِ ≠ بِاِذْنِ اللّٰهِ', latin: 'Ra-suu-lul-laah (Tebal) ≠ Bi-idz-nil-laah (Tipis)' },
        { arabic: 'فِى سَبِيلِ اللّٰهِ', latin: 'Fii sa-bii-lil-laah (Tipis)' },
      ],
      [
        { arabic: 'اَمْرُ اللّٰهِ — نِعْمَةُ اللّٰهِ', latin: 'Am-rul-laah (Tebal) — Ni‘-ma-tul-laah (Tebal)' },
        { arabic: 'آيَاتِ اللّٰهِ', latin: 'Aa-yaa-til-laah (Tipis)' },
      ],
      [
        { arabic: 'فَاصْبِرْ صَبْرًا جَمِيلًا', latin: 'Fash-bir shab-ran ja-mii-laa', note: 'Tipis saat sukun setelah kasrah, tebal saat fathatain' },
      ],
      [
        { arabic: 'اَنْ اَشْكُرَ نِعْمَتَكَ', latin: 'An asy-ku-ra ni‘-ma-ta-ka' },
        { arabic: 'وَاَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ', latin: 'Wa as-tagh-fi-rul-laa-hal-‘a-zhiim' },
      ],
      [
        { arabic: 'بِشَرَرٍ كَالْقَصْرِ', latin: 'Bi-sya-ra-ring-kal-qashr', note: 'Dua Ra tipis karena dekat kasrah' },
      ],
      [
        { arabic: 'وَلِلّٰهِ مُلْكُ السَّمٰوٰتِ وَالْاَرْضِ', latin: 'Wa lil-laa-hi mul-kus-sa-maa-waa-ti wal-ardh' },
      ],
    ]
  ),
  buildPage(
    32,
    '3D',
    'Tingkat 3D: Lafdzul Jalalah, Ra & Hamzah Washal',
    'Latihan Lanjutan: Idgham Mutamatsilain, Mutajanisain & Mutaqaribain',
    'Kenali beberapa pertemuan dua huruf sukun-hidup yang melebur sempurna di dalam bacaan Al-Qur’an.',
    'Huruf pertama yang sukun langsung dileburkan masuk ke huruf kedua yang bertasydid.',
    [
      [
        { arabic: 'قَدْ دَخَلُوا', latin: 'Qad-da-kha-luu', note: 'Dal sukun bertemu Dal' },
        { arabic: 'اِذْ ذَهَبَ', latin: 'Idz-dza-ha-ba', note: 'Dzal sukun bertemu Dzal' },
        { arabic: 'بَلْ لَا', latin: 'Bal-laa', note: 'Lam sukun bertemu Lam' },
      ],
      [
        { arabic: 'قُلْ رَبِّ', latin: 'Qur-rab-bi', note: 'Lam sukun bertemu Ra -> melebur' },
        { arabic: 'بَلْ رَفَعَهُ', latin: 'Bar-ra-fa-‘a-hu', note: 'Lam sukun bertemu Ra' },
      ],
      [
        { arabic: 'قَدْ تَبَيَّنَ', latin: 'Qat-ta-bay-ya-na', note: 'Dal sukun melebur ke Ta' },
        { arabic: 'لَئِنْ بَسَطْتَ', latin: 'La-im ba-sat-ta', note: 'Tha melebur sebagian ke Ta' },
      ],
      [
        { arabic: 'اِرْكَبْ مَعَنَا', latin: 'Ir-kam-ma-‘a-naa', note: 'Ba sukun melebur berdengung ke Mim' },
        { arabic: 'يَلْهَثْ ذٰلِكَ', latin: 'Yal-hadz-dzaa-li-ka', note: 'Tsa sukun melebur ke Dzal' },
      ],
      [
        { arabic: 'اَلَمْ نَخْلُقْكُمْ', latin: 'A-lam nakh-luk-kum', note: 'Qaf melebur ke Kaf' },
        { arabic: 'وَقَالَتْ طَائِفَةٌ', latin: 'Wa qaa-lat-thaa-i-fah', note: 'Ta sukun melebur ke Tha' },
      ],
      [
        { arabic: 'فَمَا رَبِحَتْ تِجَارَتُهُمْ', latin: 'Fa maa ra-bi-hat-ti-jaa-ra-tu-hum' },
      ],
    ]
  ),
  buildPage(
    33,
    '3E',
    'Tingkat 3E: Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3',
    'Latihan Intensif 5 Hukum Nun Sukun & Tanwin',
    'Bacalah rangkaian ayat dan frasa yang memadukan Idzhar, Idgham Bighunnah, Bilaghunnah, Iqlab, dan Ikhfa.',
    'Tahan dengung pada Idgham Bighunnah, Iqlab, dan Ikhfa selama 2–3 harakat.',
    [
      [
        { arabic: 'مِنْ عِلْمٍ — مَنْ خَشِىَ', latin: 'Min ‘il-min — Man kha-syi-ya', note: 'Idzhar Halqi (jelas)' },
        { arabic: 'سَلَامٌ هِىَ — قَوْمٍ هَادٍ', latin: 'Sa-laa-mun hi-ya — Qau-min haa-din' },
      ],
      [
        { arabic: 'مَنْ يَعْمَلْ — مِنْ مَاءٍ مَهِينٍ', latin: 'May-ya‘-mal — Mim-maa-im ma-hiin', note: 'Idgham Bighunnah' },
        { arabic: 'خَيْرٌ وَ اَبْقٰى', latin: 'Khai-ruw wa ab-qaa' },
      ],
      [
        { arabic: 'مِنْ رَبِّهِمْ — هُدًى لِلْمُتَّقِينَ', latin: 'Mir-rab-bi-him — Hu-dal-lil-mut-ta-qiin', note: 'Idgham Bilaghunnah' },
        { arabic: 'عِيشَةٍ رَاضِيَةٍ', latin: '‘Ii-sya-tir-raa-dhi-yah' },
      ],
      [
        { arabic: 'مِنْ بَعْدِ مَا — سَمِيعًا بَصِيرًا', latin: 'Mim-ba‘-di maa — Sa-mii-‘am-ba-shii-ran', note: 'Iqlab' },
        { arabic: 'اَنْبِئْهُمْ بِاَسْمَائِهِمْ', latin: 'Am-bi’-hum bi-as-maa-i-him' },
      ],
      [
        { arabic: 'مِنْ تَحْتِهَا — يَنْظُرُونَ — مِنْ قَبْلُ', latin: 'Min tah-ti-haa — Yan-zhu-ruun — Ming-qab-lu', note: 'Ikhfa Haqiqi' },
      ],
      [
        { arabic: 'وَمَا لَهُمْ مِنْ نَاصِرِينَ', latin: 'Wa maa la-hum-min-naa-shi-riin' },
      ],
    ]
  ),
  buildPage(
    34,
    '3E',
    'Tingkat 3E: Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3',
    'Latihan Intensif Qalqalah & Mim Sukun dalam Surat Pendek',
    'Padukan pantulan Qalqalah Sughra/Kubra dengan tiga hukum Mim Sukun secara mengalir.',
    'Jaga bibir tetap rapat dan mantap pada Mim Idzhar Syafawi.',
    [
      [
        { arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝', latin: 'Qul a-‘uu-dzu bi-rab-bil-fa-laq. Min syar-ri maa kha-laq.' },
      ],
      [
        { arabic: 'وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۝', latin: 'Wa min syar-ri ghaa-si-qin i-dzaa wa-qab.' },
      ],
      [
        { arabic: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِى الْعُقَدِ ۝', latin: 'Wa min syar-rin-naf-faa-tsaa-ti fil-‘u-qad.' },
      ],
      [
        { arabic: 'وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ۝', latin: 'Wa min syar-ri haa-si-din i-dzaa ha-sad.' },
      ],
      [
        { arabic: 'اَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍ ۝', latin: 'A-lam yaj-‘al kai-da-hum fii tadh-liil.' },
      ],
      [
        { arabic: 'تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ ۝', latin: 'Tar-mii-him-bi-hi-jaa-ra-tim-min sij-jiil. Fa ja-‘a-la-hum ka-‘ash-fim-ma’-kuul.' },
      ],
    ]
  ),
  buildPage(
    35,
    '3E',
    'Tingkat 3E: Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3',
    'Latihan Tartil Surat Al-Kafirun & An-Nashr',
    'Praktikkan seluruh hukum tajwid Jilid 3 sambil menjaga kelancaran napas di setiap ayat.',
    'Perhatikan Idzhar Syafawi pada "Lakum diinukum wa li-ya diin".',
    [
      [
        { arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝', latin: 'Qul yaa ay-yu-hal-kaa-fi-ruun. Laa a‘-bu-du maa ta‘-bu-duun.' },
      ],
      [
        { arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝', latin: 'Wa laa an-tum ‘aa-bi-duu-na maa a‘-bud.' },
      ],
      [
        { arabic: 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝', latin: 'Wa laa a-na ‘aa-bi-dum-maa ‘a-bat-tum. Wa laa an-tum ‘aa-bi-duu-na maa a‘-bud.' },
      ],
      [
        { arabic: 'لَكُمْ دِينُكُمْ وَلِىَ دِينِ ۝', latin: 'La-kum dii-nu-kum wa li-ya diin.' },
      ],
      [
        { arabic: 'اِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝ وَرَاَيْتَ النَّاسَ يَدْخُلُونَ فِى دِينِ اللّٰهِ اَفْوَاجًا ۝', latin: 'I-dzaa jaa-a nash-rul-laa-hi wal-fath. Wa ra-ai-tan-naa-sa yad-khu-luu-na fii dii-nil-laa-hi af-waa-jaa.' },
      ],
      [
        { arabic: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۝ اِنَّهُ كَانَ تَوَّابًا ۝', latin: 'Fa sab-bih bi-ham-di rab-bi-ka was-tagh-fir-hu. In-na-huu kaa-na taw-waa-baa.' },
      ],
    ]
  ),
  buildPage(
    36,
    '3E',
    'Tingkat 3E: Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3',
    'Latihan Tartil Surat Al-‘Adiyat & Al-Qari’ah Pilihan',
    'Latih pengucapan Sukun beruntun, Ghunnah, Qalqalah, dan Alif Lam Syamsiyah/Qamariyah.',
    'Jaga keseragaman bunyi vokal dan dengung pada setiap ayat.',
    [
      [
        { arabic: 'وَالْعَادِيَاتِ ضَبْحًا ۝ فَالْمُورِيَاتِ قَدْحًا ۝', latin: 'Wal-‘aa-di-yaa-ti dhab-haa. Fal-muu-ri-yaa-ti qad-haa.' },
      ],
      [
        { arabic: 'فَالْمُغِيرَاتِ صُبْحًا ۝ فَاَثَرْنَ بِهٖ نَقْعًا ۝', latin: 'Fal-mu-ghii-raa-ti shub-haa. Fa a-tsar-na bi-hii naq-‘aa.' },
      ],
      [
        { arabic: 'فَوَسَطْنَ بِهٖ جَمْعًا ۝ اِنَّ الْاِنْسَانَ لِرَبِّهٖ لَكَنُودٌ ۝', latin: 'Fa wa-sath-na bi-hii jam-‘aa. In-nal-in-saa-na li-rab-bi-hii la-ka-nuud.' },
      ],
      [
        { arabic: 'وَاِنَّهُ عَلٰى ذٰلِكَ لَشَهِيدٌ ۝ وَاِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ ۝', latin: 'Wa in-na-huu ‘a-laa dzaa-li-ka la-sya-hiid. Wa in-na-huu li-hub-bil-khai-ri la-sya-diid.' },
      ],
      [
        { arabic: 'اَفَلَا يَعْلَمُ اِذَا بُعْثِرَ مَا فِى الْقُبُورِ ۝ وَحُصِّلَ مَا فِى الصُّدُورِ ۝', latin: 'A-fa-laa ya‘-la-mu i-dzaa bu‘-tsi-ra maa fil-qu-buur. Wa hush-shi-la maa fish-shu-duur.' },
      ],
      [
        { arabic: 'اِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ ۝', latin: 'In-na rab-ba-hum bi-him yau-ma-i-dzil la-kha-biir.' },
      ],
    ]
  ),
  buildPage(
    37,
    '3E',
    'Tingkat 3E: Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3',
    'Latihan Tartil Surat Al-Bayyinah (Ayat 1–5)',
    'Latih ayat-ayat yang lebih panjang dengan kombinasi hukum tajwid lengkap.',
    'Perhatikan Ikhfa, Idgham, Hamzah Washal, dan tebal-tipis Lafdzul Jalalah.',
    [
      [
        { arabic: 'لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ اَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتّٰى تَأْتِيَهُمُ الْبَيِّنَةُ ۝', latin: 'Lam ya-ku-nil-la-dzii-na ka-fa-ruu min ah-lil-ki-taa-bi wal-musy-ri-kii-na mung-fak-kii-na hat-taa ta’-ti-ya-hu-mul-bay-yi-nah.' },
      ],
      [
        { arabic: 'رَسُولٌ مِنَ اللّٰهِ يَتْلُو صُحُفًا مُطَهَّرَةً ۝', latin: 'Ra-suu-lum-mi-nal-laa-hi yat-luu shu-hu-fam-mu-thah-ha-rah.' },
      ],
      [
        { arabic: 'فِيهَا كُتُبٌ قَيِّمَةٌ ۝', latin: 'Fii-haa ku-tu-bung-qay-yi-mah.' },
      ],
      [
        { arabic: 'وَمَا تَفَرَّقَ الَّذِينَ اُوتُوا الْكِتَابَ اِلَّا مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ ۝', latin: 'Wa maa ta-far-ra-qal-la-dzii-na uu-tul-ki-taa-ba il-laa mim-ba‘-di maa jaa-at-hu-mul-bay-yi-nah.' },
      ],
      [
        { arabic: 'وَمَا اُمِرُوا اِلَّا لِيَعْبُدُوا اللّٰهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ', latin: 'Wa maa u-mi-ruu il-laa li-ya‘-bu-dul-laa-ha mukh-li-shii-na la-hud-dii-na hu-na-faa’' },
      ],
      [
        { arabic: 'وَيُقِيمُوا الصَّلٰوةَ وَيُؤْتُوا الزَّكٰوةَ ۚ وَذٰلِكَ دِينُ الْقَيِّمَةِ ۝', latin: 'Wa yu-qii-mush-sha-laa-ta wa yu’-tuz-za-kaah. Wa dzaa-li-ka dii-nul-qay-yi-mah.' },
      ],
    ]
  ),
  buildPage(
    38,
    '3E',
    'Tingkat 3E: Latihan Tartil Ayat Pilihan & Pra-Ujian Jilid 3',
    'Simulasi Pra-Ujian Akhir Jilid 3 (EBTA Lengkap)',
    'Uji kesiapan akhir sebelum menempuh 2 halaman Ujian Naik Level Jilid 3 (Hal 39–40).',
    'Pastikan semua hukum Sukun, Qalqalah, Tasydid, Nun/Mim Sukun, dan Ra terjaga rapi.',
    [
      [
        { arabic: 'سَبِّحِ اسْمَ رَبِّكَ الْاَعْلٰى ۝ الَّذِى خَلَقَ فَسَوّٰى ۝', latin: 'Sab-bi-his-ma rab-bi-kal-a‘-laa. Al-la-dzii kha-la-qa fa saw-waa.' },
      ],
      [
        { arabic: 'وَالَّذِى قَدَّرَ فَهَدٰى ۝ وَالَّذِى اَخْرَجَ الْمَرْعٰى ۝', latin: 'Wal-la-dzii qad-da-ra fa ha-daa. Wal-la-dzii akh-ra-jal-mar-‘aa.' },
      ],
      [
        { arabic: 'فَجَعَلَهُ غُثَاءً اَحْوٰى ۝ سَنُقْرِئُكَ فَلَا تَنْسٰى ۝', latin: 'Fa ja-‘a-la-huu ghu-tsaa-an ah-waa. Sa-nuq-ri-u-ka fa laa tan-saa.' },
      ],
      [
        { arabic: 'اِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفٰى ۝ وَنُيَسِّرُكَ لِلْيُسْرٰى ۝', latin: 'In-na-huu ya‘-la-mul-jah-ra wa maa yakh-faa. Wa nu-yas-si-ru-ka lil-yus-raa.' },
      ],
      [
        { arabic: 'فَذَكِّرْ اِنْ نَفَعَتِ الذِّكْرٰى ۝ سَيَذَّكَّرُ مَنْ يَخْشٰى ۝', latin: 'Fa dzak-kir in-na-fa-‘a-tidz-dzik-raa. Sa-yadz-dzak-ka-ru may-yakh-syaa.' },
      ],
      [
        { arabic: 'قَدْ اَفْلَحَ مَنْ تَزَكّٰى ۝ وَذَكَرَ اسْمَ رَبِّهٖ فَصَلّٰى ۝', latin: 'Qad af-la-ha man ta-zak-kaa. Wa dza-ka-ras-ma rab-bi-hii fa shal-laa.' },
      ],
    ],
    true
  ),
  buildPage(
    39,
    '3U',
    'Ujian Naik Level: Jilid 3 → Jilid 4',
    'Ujian Naik Level Bagian 1: Sukun, Qalqalah, Tasydid & Ghunnah',
    'Uji penguasaan huruf sukun (mantap tanpa memantul), pantulan Qalqalah (ق ط ب ج د), penekanan Tasydid, serta dengung Ghunnah 2–3 harakat.',
    'Bagian 1 dari 2 halaman Ujian Naik Level Jilid 3. Pastikan bacaan dengung dan pantulan terdengar proporsional.',
    [
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ', latin: 'Qul hu-wal-laa-hu a-had', note: 'Qalqalah Kubra' },
        { arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', latin: 'Lam ya-lid wa lam yuu-lad', note: 'Idzhar Syafawi + Qalqalah' },
      ],
      [
        { arabic: 'إِنَّا أَعْطَيْنَا — ثُمَّ كَلَّا', latin: 'In-naa a‘-thai-naa — tsum-ma kal-laa', note: 'Ghunnah 2 harakat' },
        { arabic: 'وَالشَّمْسِ وَالْقَمَرِ', latin: 'Wasy-syam-si wal-qa-mar', note: 'Syamsiyah vs Qamariyah' },
      ],
      [
        { arabic: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ', latin: 'Tab-bat ya-daa a-bii la-ha-biw-wa tabb' },
      ],
      [
        { arabic: 'يَقْطَعُ — يَدْخُلُ — سُبْحَانَ', latin: 'Yaq-tha-‘u — Yad-khu-lu — Sub-haa-na', note: 'Qalqalah Sughra' },
        { arabic: 'خَوْفٍ — بَيْتٍ — قُرَيْشٍ', latin: 'Khau-fin — Bai-tin — Qu-rai-syin', note: 'Huruf Lin' },
      ],
      [
        { arabic: 'اَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۝ وَوَضَعْنَا عَنْكَ وِزْرَكَ ۝', latin: 'A-lam nasy-rah la-ka shad-rak. Wa wa-dha‘-naa ‘ang-ka wiz-rak.' },
      ],
      [
        { arabic: 'فَاِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ اِنَّ مَعَ الْعُسْرِ يُسْرًا ۝', latin: 'Fa in-na ma-‘al-‘us-ri yus-raa. In-na ma-‘al-‘us-ri yus-raa.' },
      ],
    ],
    true,
    true,
    1
  ),
  buildPage(
    40,
    '3U',
    'Ujian Naik Level: Jilid 3 → Jilid 4',
    'Ujian Naik Level Bagian 2: Hukum Nun/Mim Sukun, Ra & Ayat Tartil',
    'Ujian akhir penentu naik ke Jilid 4: terapkan Idzhar, Idgham, Iqlab, Ikhfa, hukum Mim Sukun, serta tebal-tipis Lafdzul Jalalah & Ra.',
    'Rekam bacaan Anda lalu serahkan kepada Guru/Pengampu untuk mendapatkan kelulusan masuk ke Jilid 4.',
    [
      [
        { arabic: 'مِنْ خَوْفٍ — مِنْ بَعْدِ — مِنْ رَبِّهِمْ', latin: 'Min khau-fin — Mim-ba‘-di — Mir-rab-bi-him', note: 'Idzhar, Iqlab, Idgham' },
        { arabic: 'كُنْتُمْ خَيْرَ — تَرْمِيهِمْ بِحِجَارَةٍ', latin: 'Kung-tum khai-ra — tar-mii-him-bi-hi-jaa-rah', note: 'Ikhfa & Ikhfa Syafawi' },
      ],
      [
        { arabic: 'لِإِيلَافِ قُرَيْشٍ ۝ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝', latin: 'Li-ii-laa-fi qu-raisy. Ii-laa-fi-him rih-la-tasy-syi-taa-i wash-shaif.' },
      ],
      [
        { arabic: 'فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ ۝', latin: 'Fal-ya‘-bu-duu rab-ba haa-dzal-bait. Al-la-dzii ath-‘a-ma-hum-ming-juu-‘iw-wa aa-ma-na-hum-min khauf.' },
      ],
      [
        { arabic: 'قُلْ هُوَ اللّٰهُ — بِسْمِ اللّٰهِ — بِشَرَرٍ', latin: 'Qul hu-wal-laah (Tebal) — Bis-mil-laah (Tipis) — Bi-sya-ra-rin (Tipis)' },
        { arabic: 'وَقُلِ اعْمَلُوا — وَاهْدِنَا الصِّرَاطَ', latin: 'Wa qu-li‘-ma-luu — Wah-di-nash-shi-raath', note: 'Hamzah Washal' },
      ],
      [
        { arabic: 'اِنَّا اَنْزَلْنَاهُ فِى لَيْلَةِ الْقَدْرِ ۝ لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ اَلْفِ شَهْرٍ ۝', latin: 'In-naa an-zal-naa-hu fii lai-la-til-qadr. Lai-la-tul-qad-ri khai-rum-min al-fi syahr.' },
      ],
      [
        { arabic: 'فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ ۝', latin: 'Fa may-ya‘-mal mits-qaa-la dzar-ra-tin khai-ray-ya-rah. Wa may-ya‘-mal mits-qaa-la dzar-ra-tin syar-ray-ya-rah.' },
      ],
    ],
    true,
    true,
    2
  ),
];
