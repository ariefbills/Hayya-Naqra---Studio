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
    level: 2,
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

export const LEVEL_2_PAGES: IqraPage[] = [
  buildPage(
    1,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Bentuk Awal, Tengah, dan Akhir: ب ت ث ن ي',
    'Kenali huruf bertitik yang badannya menyambung di awal, tengah, dan akhir.',
    'Perhatikan jumlah dan letak titik: Ba (1 bawah), Ta (2 atas), Tsa (3 atas), Nun (1 atas), Ya (2 bawah).',
    [
      [
        { arabic: 'بَـ ـبَـ ـبَ', latin: 'Ba - Ba - Ba' },
        { arabic: 'تَـ ـتَـ ـتَ', latin: 'Ta - Ta - Ta' },
        { arabic: 'ثَـ ـثَـ ـثَ', latin: 'Tsa - Tsa - Tsa' },
      ],
      [
        { arabic: 'نَـ ـنَـ ـنَ', latin: 'Na - Na - Na' },
        { arabic: 'يَـ ـيَـ ـيَ', latin: 'Ya - Ya - Ya' },
        { arabic: 'بَتَنَ', latin: 'Ba Ta Na' },
      ],
      [
        { arabic: 'نَبَتَ', latin: 'Na Ba Ta' },
        { arabic: 'ثَبَتَ', latin: 'Tsa Ba Ta' },
        { arabic: 'يَتَبَ', latin: 'Ya Ta Ba' },
      ],
      [
        { arabic: 'تَبَنَ', latin: 'Ta Ba Na' },
        { arabic: 'بَيَتَ', latin: 'Ba Ya Ta' },
        { arabic: 'نَيَبَ', latin: 'Na Ya Ba' },
      ],
      [
        { arabic: 'بَثَتَ', latin: 'Ba Tsa Ta' },
        { arabic: 'تَنَبَ', latin: 'Ta Na Ba' },
        { arabic: 'يَنَبَ', latin: 'Ya Na Ba' },
      ],
      [
        { arabic: 'ثَنَيَ', latin: 'Tsa Na Ya' },
        { arabic: 'يَبَثَ', latin: 'Ya Ba Tsa' },
        { arabic: 'نَتَبَ', latin: 'Na Ta Ba' },
      ],
    ]
  ),
  buildPage(
    2,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Huruf Tidak Menyambung ke Kiri: ا د ذ ر ز و',
    'Keenam huruf ini hanya mau disambung dari kanan, tidak bisa menyambung huruf setelahnya.',
    'Latih membaca sambungan agar tidak bingung saat bertemu huruf terputus di tengah kata.',
    [
      [
        { arabic: 'بَا', latin: 'Baa' },
        { arabic: 'بَدَ', latin: 'Ba Da' },
        { arabic: 'بَذَ', latin: 'Ba Dza' },
        { arabic: 'بَرَ', latin: 'Ba Ra' },
      ],
      [
        { arabic: 'وَزَنَ', latin: 'Wa Za Na' },
        { arabic: 'ذَرَاَ', latin: 'Dza Ra A' },
        { arabic: 'دَرَسَ', latin: 'Da Ra Sa' },
      ],
      [
        { arabic: 'رَزَقَ', latin: 'Ra Za Qa' },
        { arabic: 'زَرَعَ', latin: 'Za Ra ‘A' },
        { arabic: 'وَرَدَ', latin: 'Wa Ra Da' },
      ],
      [
        { arabic: 'بَرَدَ', latin: 'Ba Ra Da' },
        { arabic: 'نَذَرَ', latin: 'Na Dza Ra' },
        { arabic: 'وَلَدَ', latin: 'Wa La Da' },
      ],
      [
        { arabic: 'دَعَا', latin: 'Da ‘Aa' },
        { arabic: 'زَادَ', latin: 'Zaa Da' },
        { arabic: 'رَدَعَ', latin: 'Ra Da ‘A' },
      ],
      [
        { arabic: 'وَعَدَ', latin: 'Wa ‘A Da' },
        { arabic: 'عَذَرَ', latin: '‘A Dza Ra' },
        { arabic: 'بَذَلَ', latin: 'Ba Dza La' },
      ],
    ]
  ),
  buildPage(
    3,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Sambung Huruf ج ح خ',
    'Kepala Jim, Ha, dan Kha tetap di atas garis saat di awal dan tengah kata.',
    'Jaga kebersihan suara Ha (ح) agar tidak tertukar dengan Kha (خ).',
    [
      [
        { arabic: 'جَـ ـجَـ ـجَ', latin: 'Ja - Ja - Ja' },
        { arabic: 'حَـ ـحَـ ـحَ', latin: 'Ha - Ha - Ha' },
        { arabic: 'خَـ ـخَـ ـخَ', latin: 'Kha - Kha - Kha' },
      ],
      [
        { arabic: 'حَجَبَ', latin: 'Ha Ja Ba' },
        { arabic: 'خَتَمَ', latin: 'Kha Ta Ma' },
        { arabic: 'جَمَعَ', latin: 'Ja Ma ‘A' },
      ],
      [
        { arabic: 'نَجَحَ', latin: 'Na Ja Ha' },
        { arabic: 'فَخَرَ', latin: 'Fa Kha Ra' },
        { arabic: 'صَلَحَ', latin: 'Sha La Ha' },
      ],
      [
        { arabic: 'خَرَجَ', latin: 'Kha Ra Ja' },
        { arabic: 'دَخَلَ', latin: 'Da Kha La' },
        { arabic: 'جَعَلَ', latin: 'Ja ‘A La' },
      ],
      [
        { arabic: 'حَمَدَ', latin: 'Ha Ma Da' },
        { arabic: 'خَشَعَ', latin: 'Kha Sya ‘A' },
        { arabic: 'فَتَحَ', latin: 'Fa Ta Ha' },
      ],
      [
        { arabic: 'سَجَدَ', latin: 'Sa Ja Da' },
        { arabic: 'رَحَمَ', latin: 'Ra Ha Ma' },
        { arabic: 'نَخَلَ', latin: 'Na Kha La' },
      ],
    ]
  ),
  buildPage(
    4,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Sambung Huruf س ش ص ض',
    'Huruf bergigi tiga dan huruf tebal tetap mempertahankan ciri kepalanya ketika bersambung.',
    'Pastikan bunyi Sha dan Dha terdengar penuh dan tebal.',
    [
      [
        { arabic: 'سَـ ـسَـ ـسَ', latin: 'Sa - Sa - Sa' },
        { arabic: 'شَـ ـشَـ ـشَ', latin: 'Sya - Sya - Sya' },
        { arabic: 'صَـ ـصَـ ـصَ', latin: 'Sha - Sha - Sha' },
      ],
      [
        { arabic: 'سَبَقَ', latin: 'Sa Ba Qa' },
        { arabic: 'شَرَحَ', latin: 'Sya Ra Ha' },
        { arabic: 'صَبَرَ', latin: 'Sha Ba Ra' },
      ],
      [
        { arabic: 'ضَحَكَ', latin: 'Dha Ha Ka' },
        { arabic: 'قَصَدَ', latin: 'Qa Sha Da' },
        { arabic: 'حَشَرَ', latin: 'Ha Sya Ra' },
      ],
      [
        { arabic: 'ضَـ ـضَـ ـضَ', latin: 'Dha - Dha - Dha' },
        { arabic: 'سَجَدَ', latin: 'Sa Ja Da' },
        { arabic: 'شَكَرَ', latin: 'Sya Ka Ra' },
      ],
      [
        { arabic: 'صَدَقَ', latin: 'Sha Da Qa' },
        { arabic: 'ضَرَبَ', latin: 'Dha Ra Ba' },
        { arabic: 'نَصَرَ', latin: 'Na Sha Ra' },
      ],
      [
        { arabic: 'بَسَطَ', latin: 'Ba Sa Tha' },
        { arabic: 'فَصَلَ', latin: 'Fa Sha La' },
        { arabic: 'رَضَعَ', latin: 'Ra Dha ‘A' },
      ],
    ]
  ),
  buildPage(
    5,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Sambung Huruf ط ظ ع غ',
    'Perhatikan bentuk Ain dan Ghain yang tertutup (segitiga terbalik) saat di tengah atau akhir.',
    'Ucapkan Ain dari tengah tenggorokan, bukan dari hidung.',
    [
      [
        { arabic: 'طَـ ـطَـ ـطَ', latin: 'Tha - Tha - Tha' },
        { arabic: 'عَـ ـعَـ ـعَ', latin: '‘A - ‘A - ‘A' },
        { arabic: 'غَـ ـغَـ ـغَ', latin: 'Gha - Gha - Gha' },
      ],
      [
        { arabic: 'طَبَعَ', latin: 'Tha Ba ‘A' },
        { arabic: 'ظَلَمَ', latin: 'Zha La Ma' },
        { arabic: 'بَلَغَ', latin: 'Ba La Gha' },
      ],
      [
        { arabic: 'سَمَعَ', latin: 'Sa Ma ‘A' },
        { arabic: 'شَغَلَ', latin: 'Sya Gha La' },
        { arabic: 'نَفَعَ', latin: 'Na Fa ‘A' },
      ],
      [
        { arabic: 'ظَـ ـظَـ ـظَ', latin: 'Zha - Zha - Zha' },
        { arabic: 'طَلَبَ', latin: 'Tha La Ba' },
        { arabic: 'عَبَدَ', latin: '‘A Ba Da' },
      ],
      [
        { arabic: 'غَفَرَ', latin: 'Gha Fa Ra' },
        { arabic: 'نَظَرَ', latin: 'Na Zha Ra' },
        { arabic: 'رَفَعَ', latin: 'Ra Fa ‘A' },
      ],
      [
        { arabic: 'قَطَعَ', latin: 'Qa Tha ‘A' },
        { arabic: 'حَفَظَ', latin: 'Ha Fa Zha' },
        { arabic: 'ظَهَرَ', latin: 'Zha Ha Ra' },
      ],
    ]
  ),
  buildPage(
    6,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Sambung Huruf ف ق ك ل',
    'Perhatikan Kaf awal (كـ) yang melengkung tegak, sangat berbeda dengan bentuk tunggalnya (ك).',
    'Bedakan Fa (1 titik) dan Qaf (2 titik) saat berada di tengah kata.',
    [
      [
        { arabic: 'فَـ ـفَـ ـفَ', latin: 'Fa - Fa - Fa' },
        { arabic: 'قَـ ـقَـ ـقَ', latin: 'Qa - Qa - Qa' },
        { arabic: 'كَـ ـكَـ ـكَ', latin: 'Ka - Ka - Ka' },
      ],
      [
        { arabic: 'كَسَبَ', latin: 'Ka Sa Ba' },
        { arabic: 'فَقَهَ', latin: 'Fa Qa Ha' },
        { arabic: 'لَعَبَ', latin: 'La ‘A Ba' },
      ],
      [
        { arabic: 'مَلَكَ', latin: 'Ma La Ka' },
        { arabic: 'خَلَقَ', latin: 'Kha La Qa' },
        { arabic: 'سَلَفَ', latin: 'Sa La Fa' },
      ],
      [
        { arabic: 'لَـ ـلَـ ـلَ', latin: 'La - La - La' },
        { arabic: 'فَتَحَ', latin: 'Fa Ta Ha' },
        { arabic: 'قَرَاَ', latin: 'Qa Ra A' },
      ],
      [
        { arabic: 'كَتَبَ', latin: 'Ka Ta Ba' },
        { arabic: 'سَكَنَ', latin: 'Sa Ka Na' },
        { arabic: 'جَلَسَ', latin: 'Ja La Sa' },
      ],
      [
        { arabic: 'نَفَقَ', latin: 'Na Fa Qa' },
        { arabic: 'عَقَلَ', latin: '‘A Qa La' },
        { arabic: 'تَرَكَ', latin: 'Ta Ra Ka' },
      ],
    ]
  ),
  buildPage(
    7,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Sambung Huruf م هـ dan Lam-Alif (لا)',
    'Perhatikan Ha tengah (ـهـ) yang menyerupai pita kupu-kupu dan Ha akhir (ـه).',
    'Lam-Alif (لا) terdiri atas Lam dan Alif; jangan tertukar dengan Kaf.',
    [
      [
        { arabic: 'مَـ ـمَـ ـمَ', latin: 'Ma - Ma - Ma' },
        { arabic: 'هَـ ـهَـ ـهَ', latin: 'Ha - Ha - Ha' },
        { arabic: 'لَا', latin: 'Laa' },
      ],
      [
        { arabic: 'مَهَدَ', latin: 'Ma Ha Da' },
        { arabic: 'شَهِدَ', latin: 'Sya Hi Da', note: 'Bentuk Ha tengah' },
        { arabic: 'فَهِمَ', latin: 'Fa Hi Ma' },
      ],
      [
        { arabic: 'كَهَفَ', latin: 'Ka Ha Fa' },
        { arabic: 'ذَهَبَ', latin: 'Dza Ha Ba' },
        { arabic: 'وَلَدَ', latin: 'Wa La Da' },
      ],
      [
        { arabic: 'هَلَكَ', latin: 'Ha La Ka' },
        { arabic: 'نَهَرَ', latin: 'Na Ha Ra' },
        { arabic: 'جَهَرَ', latin: 'Ja Ha Ra' },
      ],
      [
        { arabic: 'مَنَعَ', latin: 'Ma Na ‘A' },
        { arabic: 'حَكَمَ', latin: 'Ha Ka Ma' },
        { arabic: 'سَلَمَ', latin: 'Sa La Ma' },
      ],
      [
        { arabic: 'ظَهَرَ', latin: 'Zha Ha Ra' },
        { arabic: 'بَهَتَ', latin: 'Ba Ha Ta' },
        { arabic: 'لَامَ', latin: 'Laa Ma' },
      ],
    ]
  ),
  buildPage(
    8,
    '2A',
    'Tingkat 2A: Huruf Bersambung Fathah',
    'Latihan Kata Panjang Bersambung Fathah',
    'Bacalah rangkaian 4–5 huruf bersambung berharakat Fathah secara lancar.',
    'Tetap baca pendek setiap hurufnya tanpa memanjangkan bagian akhir.',
    [
      [
        { arabic: 'وَجَعَلَ', latin: 'Wa Ja ‘A La' },
        { arabic: 'فَخَلَقَ', latin: 'Fa Kha La Qa' },
        { arabic: 'وَرَفَعَ', latin: 'Wa Ra Fa ‘A' },
      ],
      [
        { arabic: 'فَنَظَرَ', latin: 'Fa Na Zha Ra' },
        { arabic: 'وَكَتَبَ', latin: 'Wa Ka Ta Ba' },
        { arabic: 'فَسَجَدَ', latin: 'Fa Sa Ja Da' },
      ],
      [
        { arabic: 'كَسَبَ وَ شَكَرَ', latin: 'Ka Sa Ba Wa Sya Ka Ra' },
        { arabic: 'ذَهَبَ وَ رَجَعَ', latin: 'Dza Ha Ba Wa Ra Ja ‘A' },
      ],
      [
        { arabic: 'وَعَبَدَ', latin: 'Wa ‘A Ba Da' },
        { arabic: 'فَحَمَدَ', latin: 'Fa Ha Ma Da' },
        { arabic: 'وَغَفَرَ', latin: 'Wa Gha Fa Ra' },
      ],
      [
        { arabic: 'فَبَلَغَ', latin: 'Fa Ba La Gha' },
        { arabic: 'وَصَبَرَ', latin: 'Wa Sha Ba Ra' },
        { arabic: 'فَحَفَظَ', latin: 'Fa Ha Fa Zha' },
      ],
      [
        { arabic: 'دَخَلَ فَقَرَاَ', latin: 'Da Kha La Fa Qa Ra A' },
        { arabic: 'طَلَبَ فَوَجَدَ', latin: 'Tha La Ba Fa Wa Ja Da' },
      ],
    ]
  ),
  buildPage(
    9,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Pengenalan Harakat Kasrah (ـِ)',
    'Kasrah adalah garis di bawah huruf yang berbunyi vokal "i" bersih dan pendek.',
    'Turunkan rahang bawah sedikit agar bunyi "i" tidak terdengar seperti "e".',
    [
      [
        { arabic: 'اِ بِ تِ ثِ', latin: 'I Bi Ti Tsi' },
        { arabic: 'جِ حِ خِ دِ', latin: 'Ji Hi Khi Di' },
        { arabic: 'ذِ رِ زِ سِ', latin: 'Dzi Ri Zi Si' },
      ],
      [
        { arabic: 'اَبِ', latin: 'A Bi' },
        { arabic: 'بِكَ', latin: 'Bi Ka' },
        { arabic: 'لِمَ', latin: 'Li Ma' },
        { arabic: 'هِىَ', latin: 'Hi Ya' },
      ],
      [
        { arabic: 'عَمِلَ', latin: '‘A Mi La' },
        { arabic: 'شَرِبَ', latin: 'Sya Ri Ba' },
        { arabic: 'سَمِعَ', latin: 'Sa Mi ‘A' },
      ],
      [
        { arabic: 'شِ صِ ضِ طِ', latin: 'Syi Shi Dhi Thi' },
        { arabic: 'ظِ عِ غِ فِ', latin: 'Zhi ‘I Ghi Fi' },
        { arabic: 'قِ كِ لِ مِ نِ', latin: 'Qi Ki Li Mi Ni' },
      ],
      [
        { arabic: 'لَبِثَ', latin: 'La Bi Tsa' },
        { arabic: 'وَثِقَ', latin: 'Wa Tsi Qa' },
        { arabic: 'حَسِبَ', latin: 'Ha Si Ba' },
      ],
      [
        { arabic: 'تَعِبَ', latin: 'Ta ‘I Ba' },
        { arabic: 'صَحِبَ', latin: 'Sha Hi Ba' },
        { arabic: 'بَرِئَ', latin: 'Ba Ri A' },
      ],
    ]
  ),
  buildPage(
    10,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Latihan Kata Berharakat Fathah dan Kasrah',
    'Gabungkan bunyi "a" dan "i" dalam kata bersambung dengan lancar.',
    'Ra berharakat Kasrah (رِ) dibaca tipis (Tarqiq).',
    [
      [
        { arabic: 'حَمِدَ', latin: 'Ha Mi Da' },
        { arabic: 'عَلِمَ', latin: '‘A Li Ma' },
        { arabic: 'رَحِمَ', latin: 'Ra Hi Ma' },
        { arabic: 'قَدِمَ', latin: 'Qa Di Ma' },
      ],
      [
        { arabic: 'فَرِحَ', latin: 'Fa Ri Ha' },
        { arabic: 'نَسِىَ', latin: 'Na Si Ya' },
        { arabic: 'خَسِرَ', latin: 'Kha Si Ra' },
        { arabic: 'شَهِدَ', latin: 'Sya Hi Da' },
      ],
      [
        { arabic: 'بِسْمِ', latin: 'Bismi', note: 'Awal kalimat' },
        { arabic: 'مَلِكِ', latin: 'Ma Li Ki' },
        { arabic: 'صَاحِبِ', latin: 'Sha Hi Bi' },
      ],
      [
        { arabic: 'عَهِدَ', latin: '‘A Hi Da' },
        { arabic: 'وَجِلَ', latin: 'Wa Ji La' },
        { arabic: 'لَعِبَ', latin: 'La ‘I Ba' },
        { arabic: 'رَكِبَ', latin: 'Ra Ki Ba' },
      ],
      [
        { arabic: 'نَدِمَ', latin: 'Na Di Ma' },
        { arabic: 'سَخِطَ', latin: 'Sa Khi Tha' },
        { arabic: 'بَقِىَ', latin: 'Ba Qi Ya' },
        { arabic: 'ذَكِىَ', latin: 'Dza Ki Ya' },
      ],
      [
        { arabic: 'عَمِلَ فَفَرِحَ', latin: '‘A Mi La Fa Fa Ri Ha' },
        { arabic: 'سَمِعَ فَعَلِمَ', latin: 'Sa Mi ‘A Fa ‘A Li Ma' },
      ],
    ]
  ),
  buildPage(
    11,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Pemantapan Kasrah pada Huruf Tenggorokan & Tebal',
    'Latih huruf tebal & tenggorokan saat berharakat Kasrah agar tetap jernih.',
    'Perhatikan: صِ ضِ طِ ظِ قِ عِ غِ حِ.',
    [
      [
        { arabic: 'صِ ضِ طِ ظِ', latin: 'Shi Dhi Thi Zhi' },
        { arabic: 'عِ غِ قِ كِ', latin: '‘I Ghi Qi Ki' },
      ],
      [
        { arabic: 'غَضِبَ', latin: 'Gha Dhi Ba' },
        { arabic: 'حَفِظَ', latin: 'Ha Fi Zha' },
        { arabic: 'بَخِلَ', latin: 'Ba Khi La' },
        { arabic: 'عَطِشَ', latin: '‘A Thi Sya' },
      ],
      [
        { arabic: 'لَقِىَ', latin: 'La Qi Ya' },
        { arabic: 'رَضِىَ', latin: 'Ra Dhi Ya' },
        { arabic: 'صَحِبَ', latin: 'Sha Hi Ba' },
      ],
      [
        { arabic: 'خَشِىَ', latin: 'Kha Syi Ya' },
        { arabic: 'ضَحِكَ', latin: 'Dha Hi Ka' },
        { arabic: 'طَفِقَ', latin: 'Tha Fi Qa' },
        { arabic: 'قَنِطَ', latin: 'Qa Ni Tha' },
      ],
      [
        { arabic: 'حَرِصَ', latin: 'Ha Ri Sha' },
        { arabic: 'غَرِقَ', latin: 'Gha Ri Qa' },
        { arabic: 'ظَلِلَ', latin: 'Zha Li La' },
        { arabic: 'بَرِقَ', latin: 'Ba Ri Qa' },
      ],
      [
        { arabic: 'عَظِمَ', latin: '‘A Zhi Ma' },
        { arabic: 'فَطِنَ', latin: 'Fa Thi Na' },
        { arabic: 'قَبِلَ', latin: 'Qa Bi La' },
      ],
    ]
  ),
  buildPage(
    12,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Pengenalan Harakat Dhammah (ـُ)',
    'Dhammah adalah tanda seperti waw kecil di atas huruf yang berbunyi vokal "u" bersih.',
    'Monyongkan kedua bibir dengan sempurna saat mengucapkan bunyi "u".',
    [
      [
        { arabic: 'اُ بُ تُ ثُ', latin: 'U Bu Tu Tsu' },
        { arabic: 'جُ حُ خُ دُ', latin: 'Ju Hu Khu Du' },
        { arabic: 'ذُ رُ زُ سُ', latin: 'Dzu Ru Zu Su' },
      ],
      [
        { arabic: 'كُتُبُ', latin: 'Ku Tu Bu' },
        { arabic: 'رُسُلُ', latin: 'Ru Su Lu' },
        { arabic: 'سُبُلُ', latin: 'Su Bu Lu' },
      ],
      [
        { arabic: 'خُلِقَ', latin: 'Khu Li Qa' },
        { arabic: 'قُتِلَ', latin: 'Qu Ti La' },
        { arabic: 'نُصِرَ', latin: 'Nu Shi Ra' },
      ],
      [
        { arabic: 'شُ صُ ضُ طُ', latin: 'Syu Shu Dhu Thu' },
        { arabic: 'ظُ عُ غُ فُ', latin: 'Zhu ‘U Ghu Fu' },
        { arabic: 'قُ كُ لُ مُ نُ', latin: 'Qu Ku Lu Mu Nu' },
      ],
      [
        { arabic: 'نُظُمُ', latin: 'Nu Zhu Mu' },
        { arabic: 'صُحُفُ', latin: 'Shu Hu Fu' },
        { arabic: 'غُرُفُ', latin: 'Ghu Ru Fu' },
      ],
      [
        { arabic: 'قُرِئَ', latin: 'Qu Ri A' },
        { arabic: 'رُزِقَ', latin: 'Ru Zi Qa' },
        { arabic: 'حُشِرَ', latin: 'Hu Syi Ra' },
      ],
    ]
  ),
  buildPage(
    13,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Latihan Kata Berharakat Fathah, Kasrah, Dhammah',
    'Kombinasikan ketiga harakat dasar (a - i - u) dalam kata bersambung.',
    'Kembalikan posisi bibir dari monyong (u) ke netral saat berpindah ke huruf berharakat Fathah/Kasrah.',
    [
      [
        { arabic: 'كُتِبَ', latin: 'Ku Ti Ba' },
        { arabic: 'فُتِحَ', latin: 'Fu Ti Ha' },
        { arabic: 'جُعِلَ', latin: 'Ju ‘I La' },
        { arabic: 'ذُكِرَ', latin: 'Dzu Ki Ra' },
      ],
      [
        { arabic: 'يَجِدُ', latin: 'Ya Ji Du' },
        { arabic: 'يَصِلُ', latin: 'Ya Shi Lu' },
        { arabic: 'يَعِدُ', latin: 'Ya ‘I Du' },
        { arabic: 'تَجِدُ', latin: 'Ta Ji Du' },
      ],
      [
        { arabic: 'كَرُمَ', latin: 'Ka Ru Ma' },
        { arabic: 'حَسُنَ', latin: 'Ha Su Na' },
        { arabic: 'عَظُمَ', latin: '‘A Zhu Ma' },
      ],
      [
        { arabic: 'سُئِلَ', latin: 'Su I La' },
        { arabic: 'غُفِرَ', latin: 'Ghu Fi Ra' },
        { arabic: 'بُعِثَ', latin: 'Bu ‘I Tsa' },
        { arabic: 'جُمِعَ', latin: 'Ju Mi ‘A' },
      ],
      [
        { arabic: 'يَلِدُ', latin: 'Ya Li Du' },
        { arabic: 'يَزِنُ', latin: 'Ya Zi Nu' },
        { arabic: 'تَقِفُ', latin: 'Ta Qi Fu' },
        { arabic: 'نَصِفُ', latin: 'Na Shi Fu' },
      ],
      [
        { arabic: 'قَرُبَ', latin: 'Qa Ru Ba' },
        { arabic: 'بَعُدَ', latin: 'Ba ‘U Da' },
        { arabic: 'طَهُرَ', latin: 'Tha Hu Ra' },
      ],
    ]
  ),
  buildPage(
    14,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Kelancaran Kombinasi Harakat Tiga Vokal',
    'Bacalah kata-kata pendek dan kalimat sederhana berikut dengan tempo teratur.',
    'Jangan memanjangkan huruf akhir atau huruf tengah.',
    [
      [
        { arabic: 'هُوَ', latin: 'Hu Wa' },
        { arabic: 'هُمُ', latin: 'Hu Mu' },
        { arabic: 'لَهُ', latin: 'La Hu' },
        { arabic: 'بِهِ', latin: 'Bi Hi' },
      ],
      [
        { arabic: 'يَلِجُ', latin: 'Ya Li Ju' },
        { arabic: 'يَضَعُ', latin: 'Ya Dha ‘U' },
        { arabic: 'تَقَعُ', latin: 'Ta Qa ‘U' },
        { arabic: 'نَسُدُ', latin: 'Na Su Du' },
      ],
      [
        { arabic: 'خُلِقَ فَرُزِقَ', latin: 'Khu Li Qa Fa Ru Zi Qa' },
        { arabic: 'سُئِلَ فَقَرَاَ', latin: 'Su I La Fa Qa Ra A' },
      ],
      [
        { arabic: 'لَكُمُ', latin: 'La Ku Mu' },
        { arabic: 'بِكُمُ', latin: 'Bi Ku Mu' },
        { arabic: 'مَعَهُ', latin: 'Ma ‘A Hu' },
        { arabic: 'فِيْهِ', latin: 'Fii Hi' },
      ],
      [
        { arabic: 'تَعِظُ', latin: 'Ta ‘I Zhu' },
        { arabic: 'يَزِغُ', latin: 'Ya Zi Ghu' },
        { arabic: 'نَشِطُ', latin: 'Na Syi Thu' },
        { arabic: 'أَجِدُ', latin: 'A Ji Du' },
      ],
      [
        { arabic: 'كُتِبَ فَقُرِئَ', latin: 'Ku Ti Ba Fa Qu Ri A' },
        { arabic: 'ذُكِرَ فَعُلِمَ', latin: 'Dzu Ki Ra Fa ‘U Li Ma' },
      ],
    ]
  ),
  buildPage(
    15,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Latihan Membaca Kalimat Pendek 3 Harakat',
    'Gabungkan kata demi kata dengan ketukan pendek yang mantap.',
    'Perhatikan perubahan harakat di setiap huruf dengan cermat.',
    [
      [
        { arabic: 'عَمِلَ صَلُحَ', latin: '‘A Mi La Sha Lu Ha' },
        { arabic: 'فَهِمَ كُتُبَ', latin: 'Fa Hi Ma Ku Tu Ba' },
      ],
      [
        { arabic: 'يَعِظُكُمُ', latin: 'Ya ‘I Zhu Ku Mu' },
        { arabic: 'يُرِيكُمُ', latin: 'Yu Ri Ku Mu', note: 'Latihan vokal i-u' },
      ],
      [
        { arabic: 'نَظَرَ فَعَلِمَ', latin: 'Na Zha Ra Fa ‘A Li Ma' },
        { arabic: 'حَفِظَ فَنُصِرَ', latin: 'Ha Fi Zha Fa Nu Shi Ra' },
      ],
      [
        { arabic: 'رُسُلُ رَبِّهِ', latin: 'Ru Su Lu Rab-bi-hi' },
        { arabic: 'صُحُفُ مُوسَى', latin: 'Shu Hu Fu Muu Saa' },
      ],
      [
        { arabic: 'يَسْأَلُكُمُ', latin: 'Yas-a-lu-ku-mu' },
        { arabic: 'نُعَلِّمُكُمُ', latin: 'Nu-‘al-li-mu-ku-mu' },
      ],
      [
        { arabic: 'قُتِلَ فَحُشِرَ', latin: 'Qu Ti La Fa Hu Syi Ra' },
        { arabic: 'شَرِبَ فَحَمِدَ', latin: 'Sya Ri Ba Fa Ha Mi Da' },
      ],
    ]
  ),
  buildPage(
    16,
    '2B',
    'Tingkat 2B: Harakat Kasrah & Dhammah',
    'Evaluasi Tingkat 2B (Fathah, Kasrah, Dhammah)',
    'Uji kemampuan membaca seluruh harakat dasar tanpa tertukar.',
    'Pastikan vokal i dan u terdengar murni.',
    [
      [
        { arabic: 'اُبِتَ', latin: 'U Bi Ta' },
        { arabic: 'خُشِعَ', latin: 'Khu Syi ‘A' },
        { arabic: 'ضُرِبَ', latin: 'Dhu Ri Ba' },
        { arabic: 'ظُلِمَ', latin: 'Zhu Li Ma' },
      ],
      [
        { arabic: 'يَرِثُ', latin: 'Ya Ri Tsu' },
        { arabic: 'يَثِقُ', latin: 'Ya Tsi Qu' },
        { arabic: 'يَعِدُ', latin: 'Ya ‘I Du' },
        { arabic: 'تَصِفُ', latin: 'Ta Shi Fu' },
      ],
      [
        { arabic: 'طُبِعَ عَلَى', latin: 'Thu Bi ‘A ‘A La' },
        { arabic: 'سَبَقَ قَدَرُهُ', latin: 'Sa Ba Qa Qa Da Ru Hu' },
      ],
      [
        { arabic: 'قُبِضَ', latin: 'Qu Bi Dha' },
        { arabic: 'وُجِدَ', latin: 'Wu Ji Da' },
        { arabic: 'وُضِعَ', latin: 'Wu Dhi ‘A' },
        { arabic: 'رُفِعَ', latin: 'Ru Fi ‘A' },
      ],
      [
        { arabic: 'نَجِدُ', latin: 'Na Ji Du' },
        { arabic: 'تَعِظُ', latin: 'Ta ‘I Zhu' },
        { arabic: 'يَهَبُ', latin: 'Ya Ha Bu' },
        { arabic: 'أَصِلُ', latin: 'A Shi Lu' },
      ],
      [
        { arabic: 'قُرِئَ كِتَابُهُ', latin: 'Qu Ri A Ki Taa Bu Hu' },
        { arabic: 'عُلِمَ عَمَلُهُ', latin: '‘U Li Ma ‘A Ma Lu Hu' },
      ],
    ],
    true
  ),
  buildPage(
    17,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Pengenalan Fathatain (ـً)',
    'Fathatain berbunyi "an" dan umumnya diikuti Alif penyangga (kecuali pada Ta Marbuthah ةً dan Hamzah).',
    'Bunyikan huruf + "n" secara jelas tanpa memanjangkan vokal.',
    [
      [
        { arabic: 'بًا تًا ثًا', latin: 'Ban Tan Tsan' },
        { arabic: 'جًا حًا خًا', latin: 'Jan Han Khan' },
        { arabic: 'دًا ذًا رًا', latin: 'Dan Dzan Ran' },
      ],
      [
        { arabic: 'اَبَدًا', latin: 'A Ba Dan' },
        { arabic: 'حَسَنًا', latin: 'Ha Sa Nan' },
        { arabic: 'عَمَلًا', latin: '‘A Ma Lan' },
      ],
      [
        { arabic: 'جَمَعًا', latin: 'Ja Ma ‘An' },
        { arabic: 'رَغَدًا', latin: 'Ra Gha Dan' },
        { arabic: 'صَفًّا', latin: 'Shaf-fan' },
      ],
      [
        { arabic: 'زًا سًا شًا', latin: 'Zan San Syan' },
        { arabic: 'صًا ضًا طًا', latin: 'Shan Dhan Than' },
        { arabic: 'عًا غًا فًا قًا', latin: '‘An Ghan Fan Qan' },
      ],
      [
        { arabic: 'وَلَدًا', latin: 'Wa La Dan' },
        { arabic: 'قَسَمًا', latin: 'Qa Sa Man' },
        { arabic: 'عَجَبًا', latin: '‘A Ja Ban' },
      ],
      [
        { arabic: 'شَطَطًا', latin: 'Sya Tha Than' },
        { arabic: 'قَلَمًا', latin: 'Qa La Man' },
        { arabic: 'نَظَرًا', latin: 'Na Zha Ran' },
      ],
    ]
  ),
  buildPage(
    18,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Latihan Fathatain pada Ta Marbuthah & Hamzah',
    'Ta Marbuthah bertanwin (ةً) dan Hamzah (ءً) tidak ditambah Alif di belakangnya.',
    'Tetap dibaca pendek: "tan", "an".',
    [
      [
        { arabic: 'رَحْمَةً', latin: 'Rah-ma-tan' },
        { arabic: 'جَنَّةً', latin: 'Jan-na-tan' },
        { arabic: 'نِعْمَةً', latin: 'Ni‘-ma-tan' },
      ],
      [
        { arabic: 'مَاءً', latin: 'Maa-an' },
        { arabic: 'سَمَاءً', latin: 'Sa-maa-an' },
        { arabic: 'دُعَاءً', latin: 'Du-‘aa-an' },
      ],
      [
        { arabic: 'قَرْيَةً', latin: 'Qar-ya-tan' },
        { arabic: 'هَدًى', latin: 'Hu-dan', note: 'Alif Maqshurah bertanwin' },
        { arabic: 'ضُحًى', latin: 'Dhu-han' },
      ],
      [
        { arabic: 'آيَةً', latin: 'Aa-ya-tan' },
        { arabic: 'حَسَنَةً', latin: 'Ha-sa-na-tan' },
        { arabic: 'بَيِّنَةً', latin: 'Bay-yi-na-tan' },
      ],
      [
        { arabic: 'جَزَاءً', latin: 'Ja-zaa-an' },
        { arabic: 'شِفَاءً', latin: 'Syi-faa-an' },
        { arabic: 'نِدَاءً', latin: 'Ni-daa-an' },
      ],
      [
        { arabic: 'تُقًى', latin: 'Tu-qan' },
        { arabic: 'أَذًى', latin: 'A-dzan' },
        { arabic: 'فَتًى', latin: 'Fa-tan' },
      ],
    ]
  ),
  buildPage(
    19,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Pengenalan Kasratain (ـٍ)',
    'Kasratain adalah dua garis di bawah huruf, berbunyi "in".',
    'Jaga vokal "i" tetap jernih sebelum bunyi "n".',
    [
      [
        { arabic: 'بٍ تٍ ثٍ', latin: 'Bin Tin Tsin' },
        { arabic: 'جٍ حٍ خٍ', latin: 'Jin Hin Khin' },
        { arabic: 'عٍ غٍ فٍ', latin: '‘In Ghin Fin' },
      ],
      [
        { arabic: 'بِلَهَبٍ', latin: 'Bi La Ha Bin' },
        { arabic: 'بِحَسَدٍ', latin: 'Bi Ha Sa Din' },
        { arabic: 'فِى كَبَدٍ', latin: 'Fi Ka Ba Din' },
      ],
      [
        { arabic: 'اَحَدٍ', latin: 'A Ha Din' },
        { arabic: 'عَلَقٍ', latin: '‘A La Qin' },
        { arabic: 'وَقَبٍ', latin: 'Wa Qa Bin' },
      ],
      [
        { arabic: 'دٍ ذٍ رٍ زٍ', latin: 'Din Dzin Rin Zin' },
        { arabic: 'سٍ شٍ صٍ ضٍ', latin: 'Sin Syin Shin Dhin' },
        { arabic: 'قٍ كٍ لٍ مٍ نٍ', latin: 'Qin Kin Lin Min Nin' },
      ],
      [
        { arabic: 'نَسَقٍ', latin: 'Na Sa Qin' },
        { arabic: 'غَسَقٍ', latin: 'Gha Sa Qin' },
        { arabic: 'مَسَدٍ', latin: 'Ma Sa Din' },
      ],
      [
        { arabic: 'فِى كِتَابٍ', latin: 'Fii Ki Taa Bin' },
        { arabic: 'بِقَلَمٍ', latin: 'Bi Qa La Min' },
        { arabic: 'مِنْ ذَهَبٍ', latin: 'Min Dza Ha Bin' },
      ],
    ]
  ),
  buildPage(
    20,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Pengenalan Dhammatain (ـٌ)',
    'Dhammatain adalah dua harakat Dhammah di atas huruf, berbunyi "un".',
    'Bibir membulat pada bunyi "u" lalu lidah naik menyentuh gusi untuk bunyi "n".',
    [
      [
        { arabic: 'بٌ تٌ ثٌ', latin: 'Bun Tun Tsun' },
        { arabic: 'جٌ حٌ خٌ', latin: 'Jun Hun Khun' },
        { arabic: 'قٌ كٌ لٌ', latin: 'Qun Kun Lun' },
      ],
      [
        { arabic: 'اَحَدٌ', latin: 'A Ha Dun' },
        { arabic: 'صَمَدٌ', latin: 'Sha Ma Dun' },
        { arabic: 'كُفُوًا اَحَدٌ', latin: 'Ku Fu Wan A Ha Dun' },
      ],
      [
        { arabic: 'حَسَنٌ', latin: 'Ha Sa Nun' },
        { arabic: 'قَلَمٌ', latin: 'Qa La Mun' },
        { arabic: 'رَجُلٌ', latin: 'Ra Ju Lun' },
      ],
      [
        { arabic: 'سٌ شٌ صٌ ضٌ', latin: 'Sun Syun Shun Dhun' },
        { arabic: 'طٌ ظٌ عٌ غٌ', latin: 'Thun Zhun ‘Un Ghun' },
        { arabic: 'مٌ نٌ هٌ يٌ', latin: 'Mun Nun Hun Yun' },
      ],
      [
        { arabic: 'جَبَلٌ', latin: 'Ja Ba Lun' },
        { arabic: 'بَلَدٌ', latin: 'Ba La Dun' },
        { arabic: 'وَلَدٌ', latin: 'Wa La Dun' },
      ],
      [
        { arabic: 'نَظَرٌ', latin: 'Na Zha Run' },
        { arabic: 'قَمَرٌ', latin: 'Qa Ma Run' },
        { arabic: 'شَجَرٌ', latin: 'Sya Ja Run' },
      ],
    ]
  ),
  buildPage(
    21,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Perbandingan Tiga Tanwin (ـً ـٍ ـٌ)',
    'Latih perpindahan cepat antara bunyi "an", "in", dan "un" pada huruf yang sama.',
    'Pastikan semua tanwin dibaca pendek (1 ketukan).',
    [
      [
        { arabic: 'بًا بٍ بٌ', latin: 'Ban Bin Bun' },
        { arabic: 'عًا عٍ عٌ', latin: '‘An ‘In ‘Un' },
        { arabic: 'قًا قٍ قٌ', latin: 'Qan Qin Qun' },
      ],
      [
        { arabic: 'كِتَابًا كِتَابٍ كِتَابٌ', latin: 'Ki-taa-ban Ki-taa-bin Ki-taa-bun' },
        { arabic: 'عَلِيمًا عَلِيمٍ عَلِيمٌ', latin: '‘A-lii-man ‘A-lii-min ‘A-lii-mun' },
      ],
      [
        { arabic: 'حَكِيمًا حَكِيمٌ', latin: 'Ha-kii-man Ha-kii-mun' },
        { arabic: 'شَدِيدًا شَدِيدٌ', latin: 'Sya-dii-dan Sya-dii-dun' },
      ],
      [
        { arabic: 'حًا حٍ حٌ', latin: 'Han Hin Hun' },
        { arabic: 'دًا دٍ دٌ', latin: 'Dan Din Dun' },
        { arabic: 'سًا سٍ سٌ', latin: 'San Sin Sun' },
      ],
      [
        { arabic: 'رَسُولًا رَسُولٍ رَسُولٌ', latin: 'Ra-suu-lan Ra-suu-lin Ra-suu-lun' },
        { arabic: 'غَفُورًا غَفُورٍ غَفُورٌ', latin: 'Gha-fuu-ran Gha-fuu-rin Gha-fuu-run' },
      ],
      [
        { arabic: 'عَزِيزًا عَزِيزٌ', latin: '‘A-zii-zan ‘A-zii-zun' },
        { arabic: 'كَرِيمًا كَرِيمٌ', latin: 'Ka-rii-man Ka-rii-mun' },
      ],
    ]
  ),
  buildPage(
    22,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Latihan Kata Bertanwin dalam Rangkaian',
    'Bacalah variasi kata bertanwin tanpa terputus atau mengulang.',
    'Perhatikan makhraj huruf sebelum tanda tanwin.',
    [
      [
        { arabic: 'مَثَلًا حَسَنًا', latin: 'Ma Tsa Lan Ha Sa Nan' },
        { arabic: 'عَمَلًا صَالِحًا', latin: '‘A Ma Lan Sha Li Han' },
      ],
      [
        { arabic: 'قَوْمٍ ظَالِمِينَ', latin: 'Qau Min Zha Li Mii Na' },
        { arabic: 'نَارٍ حَامِيَةٍ', latin: 'Naa Rin Haa Mi Ya Tin' },
      ],
      [
        { arabic: 'رَسُولٌ كَرِيمٌ', latin: 'Ra Suu Lun Ka Rii Mun' },
        { arabic: 'كِتَابٌ مُبِينٌ', latin: 'Ki Taa Bun Mu Bii Nun' },
      ],
      [
        { arabic: 'رِزْقًا حَسَنًا', latin: 'Riz Qan Ha Sa Nan' },
        { arabic: 'قَوْلًا مَعْرُوفًا', latin: 'Qau Lan Ma‘ Ruu Fan' },
      ],
      [
        { arabic: 'بِحَقٍّ مُبِينٍ', latin: 'Bi Haq Qin Mu Bii Nin' },
        { arabic: 'فِى يَوْمٍ عَظِيمٍ', latin: 'Fii Yau Min ‘A Zhii Min' },
      ],
      [
        { arabic: 'سَلَامٌ قَوْلًا', latin: 'Sa Laa Mun Qau Lan' },
        { arabic: 'عَذَابٌ شَدِيدٌ', latin: '‘A Dzaa Bun Sya Dii Dun' },
      ],
    ]
  ),
  buildPage(
    23,
    '2C',
    'Tingkat 2C: Tanwin (ـً ـٍ ـٌ)',
    'Evaluasi Tingkat 2C (Tanwin Lengkap)',
    'Uji penguasaan Fathatain, Kasratain, dan Dhammatain secara acak.',
    'Hindari memanjangkan bunyi tanwin saat berhenti.',
    [
      [
        { arabic: 'غَفُورٌ رَحِيمٌ', latin: 'Gha Fuu Run Ra Hii Mun' },
        { arabic: 'سَمِيعٌ بَصِيرٌ', latin: 'Sa Mii ‘Un Ba Shii Run' },
      ],
      [
        { arabic: 'بِقَلْبٍ سَلِيمٍ', latin: 'Bi Qal Bin Sa Lii Min' },
        { arabic: 'فِى عِيشَةٍ رَاضِيَةٍ', latin: 'Fii ‘Ii Sya Tin Raa Dhi Ya Tin' },
      ],
      [
        { arabic: 'جَزَاءً وِفَاقًا', latin: 'Ja Zaa An Wi Faa Qan' },
        { arabic: 'قَوْلًا سَدِيدًا', latin: 'Qau Lan Sa Dii Dan' },
      ],
      [
        { arabic: 'عَلِيمٌ خَبِيرٌ', latin: '‘A Lii Mun Kha Bii Run' },
        { arabic: 'عَزِيزٌ حَكِيمٌ', latin: '‘A Zii Zun Ha Kii Mun' },
      ],
      [
        { arabic: 'بِلِسَانٍ عَرَبِيٍّ', latin: 'Bi Li Saa Nin ‘A Ra Biy Yin' },
        { arabic: 'مِنْ قَرْيَةٍ ظَالِمَةٍ', latin: 'Min Qar Ya Tin Zha Li Ma Tin' },
      ],
      [
        { arabic: 'صُحُفًا مُطَهَّرَةً', latin: 'Shu Hu Fan Mu Thah Ha Ra Tan' },
        { arabic: 'أَجْرًا كَبِيرًا', latin: 'Aj Ran Ka Bii Ran' },
      ],
    ],
    true
  ),
  buildPage(
    24,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Mad Thabi’i Alif Setelah Fathah',
    'Setiap huruf berharakat Fathah diikuti Alif dibaca panjang tepat 2 harakat (1 ayunan).',
    'Bedakan jelas mana huruf pendek (1 ketukan) dan mana yang panjang (2 ketukan).',
    [
      [
        { arabic: 'بَ ← بَا', latin: 'Ba ← Baa (2 ketukan)' },
        { arabic: 'تَ ← تَا', latin: 'Ta ← Taa' },
        { arabic: 'قَ ← قَا', latin: 'Qa ← Qaa' },
      ],
      [
        { arabic: 'قَالَ', latin: 'Qaa-la' },
        { arabic: 'كَانَ', latin: 'Kaa-na' },
        { arabic: 'عَادَ', latin: '‘Aa-da' },
        { arabic: 'جَاهَدَ', latin: 'Jaa-ha-da' },
      ],
      [
        { arabic: 'قَتَلَ ≠ قَاتَلَ', latin: 'Qa-ta-la ≠ Qaa-ta-la' },
        { arabic: 'سَمَعَ ≠ سَامَعَ', latin: 'Sa-ma-‘a ≠ Saa-ma-‘a' },
      ],
      [
        { arabic: 'صَ ← صَا', latin: 'Sha ← Shaa' },
        { arabic: 'نَ ← نَا', latin: 'Na ← Naa' },
        { arabic: 'مَ ← مَا', latin: 'Ma ← Maa' },
      ],
      [
        { arabic: 'تَابَ', latin: 'Taa-ba' },
        { arabic: 'خَافَ', latin: 'Khaa-fa' },
        { arabic: 'صَامَ', latin: 'Shaa-ma' },
        { arabic: 'بَارَكَ', latin: 'Baa-ra-ka' },
      ],
      [
        { arabic: 'عَبَدَ ≠ عَابِدٌ', latin: '‘A-ba-da ≠ ‘Aa-bi-dun' },
        { arabic: 'حَسَدَ ≠ حَاسِدٌ', latin: 'Ha-sa-da ≠ Haa-si-dun' },
      ],
    ]
  ),
  buildPage(
    25,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Mad Thabi’i Ya Sukun Setelah Kasrah',
    'Setiap huruf berharakat Kasrah diikuti Ya sukun (يْ / ي) dibaca panjang 2 harakat ("ii").',
    'Jangan menekan bunyi "y" di akhir; lepaskan mulus.',
    [
      [
        { arabic: 'بِ ← بِى', latin: 'Bi ← Bii' },
        { arabic: 'فِ ← فِى', latin: 'Fi ← Fii' },
        { arabic: 'دِ ← دِى', latin: 'Di ← Dii' },
      ],
      [
        { arabic: 'فِيهَا', latin: 'Fii-haa' },
        { arabic: 'دِينِى', latin: 'Dii-nii' },
        { arabic: 'كَرِيمٌ', latin: 'Ka-rii-mun' },
      ],
      [
        { arabic: 'عَلِيمٌ', latin: '‘A-lii-mun' },
        { arabic: 'حَكِيمٌ', latin: 'Ha-kii-mun' },
        { arabic: 'قَدِيرٌ', latin: 'Qa-dii-run' },
      ],
      [
        { arabic: 'سِ ← سِى', latin: 'Si ← Sii' },
        { arabic: 'لِ ← لِى', latin: 'Li ← Lii' },
        { arabic: 'رِ ← رِى', latin: 'Ri ← Rii' },
      ],
      [
        { arabic: 'رَحِيمٌ', latin: 'Ra-hii-mun' },
        { arabic: 'بَصِيرٌ', latin: 'Ba-shii-run' },
        { arabic: 'سَمِيعٌ', latin: 'Sa-mii-‘un' },
      ],
      [
        { arabic: 'قَرِيبٌ', latin: 'Qa-rii-bun' },
        { arabic: 'مُجِيبٌ', latin: 'Mu-jii-bun' },
        { arabic: 'شَهِيدٌ', latin: 'Sya-hii-dun' },
      ],
    ]
  ),
  buildPage(
    26,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Mad Thabi’i Waw Sukun Setelah Dhammah',
    'Setiap huruf berharakat Dhammah diikuti Waw sukun (وْ / و) dibaca panjang 2 harakat ("uu").',
    'Bibir tetap membulat stabil selama 2 ketukan.',
    [
      [
        { arabic: 'بُ ← بُو', latin: 'Bu ← Buu' },
        { arabic: 'نُ ← نُو', latin: 'Nu ← Nuu' },
        { arabic: 'قُ ← قُو', latin: 'Qu ← Quu' },
      ],
      [
        { arabic: 'نُورٌ', latin: 'Nuu-run' },
        { arabic: 'يَقُولُ', latin: 'Ya-quu-lu' },
        { arabic: 'غَفُورٌ', latin: 'Gha-fuu-run' },
      ],
      [
        { arabic: 'تُوبُوا', latin: 'Tuu-buu' },
        { arabic: 'قُولُوا', latin: 'Quu-luu' },
        { arabic: 'عَمِلُوا', latin: '‘A-mi-luu' },
      ],
      [
        { arabic: 'رُ ← رُو', latin: 'Ru ← Ruu' },
        { arabic: 'سُ ← سُو', latin: 'Su ← Suu' },
        { arabic: 'يُ ← يُو', latin: 'Yu ← Yuu' },
      ],
      [
        { arabic: 'رَسُولٌ', latin: 'Ra-suu-lun' },
        { arabic: 'شَكُورٌ', latin: 'Sya-kuu-run' },
        { arabic: 'صَبُورٌ', latin: 'Sha-buu-run' },
      ],
      [
        { arabic: 'يَدْخُلُونَ', latin: 'Yad-khu-luu-na' },
        { arabic: 'يَكْتُبُونَ', latin: 'Yak-tu-buu-na' },
        { arabic: 'يَعْمَلُونَ', latin: 'Ya‘-ma-luu-na' },
      ],
    ]
  ),
  buildPage(
    27,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Tanda Panjang Berdiri (Fathah/Kasrah/Dhammah Tegak)',
    'Fathah berdiri (ـٰ), Kasrah berdiri (ـٖ), dan Dhammah terbalik (ـٗ) juga dibaca panjang 2 harakat.',
    'Tanda ini sering muncul pada kata هٰذَا, ذٰلِكَ, الرَّحْمٰنِ, بِهٖ, لَهٗ.',
    [
      [
        { arabic: 'هٰذَا', latin: 'Haa-dzaa' },
        { arabic: 'ذٰلِكَ', latin: 'Dzaa-li-ka' },
        { arabic: 'كِتٰبٌ', latin: 'Ki-taa-bun' },
      ],
      [
        { arabic: 'اِلٰهُ', latin: 'I-laa-hu' },
        { arabic: 'بِهٖ', latin: 'Bi-hii' },
        { arabic: 'لَهٗ', latin: 'La-huu' },
      ],
      [
        { arabic: 'رَسُولُهٗ', latin: 'Ra-suu-lu-huu' },
        { arabic: 'سَمٰوٰتٍ', latin: 'Sa-maa-waa-tin' },
        { arabic: 'مٰلِكِ', latin: 'Maa-li-ki' },
      ],
      [
        { arabic: 'الرَّحْمٰنُ', latin: 'Ar-rah-maa-nu' },
        { arabic: 'صِرٰطَ', latin: 'Shi-raa-tha' },
        { arabic: 'عِبٰدِى', latin: '‘I-baa-dii' },
      ],
      [
        { arabic: 'عِلْمِهٖ', latin: '‘Il-mi-hii' },
        { arabic: 'دِينِهٖ', latin: 'Dii-ni-hii' },
        { arabic: 'قَلْبِهٖ', latin: 'Qal-bi-hii' },
      ],
      [
        { arabic: 'مَالُهٗ', latin: 'Maa-lu-huu' },
        { arabic: 'وَلَدُهٗ', latin: 'Wa-la-du-huu' },
        { arabic: 'أَمْرُهٗ', latin: 'Am-ru-huu' },
      ],
    ]
  ),
  buildPage(
    28,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Membedakan Panjang (2 Harakat) dan Pendek (1 Harakat)',
    'Kunci kelancaran membaca: huruf pendek tidak dipanjangkan, huruf panjang tidak dipendekkan.',
    'Latih dengan membandingkan dua kata berpasangan.',
    [
      [
        { arabic: 'كَتَبَ ≠ كَاتَبَ', latin: 'Ka-ta-ba ≠ Kaa-ta-ba' },
        { arabic: 'عَلِمَ ≠ عَالِمٌ', latin: '‘A-li-ma ≠ ‘Aa-li-mun' },
      ],
      [
        { arabic: 'نَصَرَ ≠ نَاصِرٌ', latin: 'Na-sha-ra ≠ Naa-shi-run' },
        { arabic: 'مَلِكِ ≠ مَالِكِ', latin: 'Ma-li-ki ≠ Maa-li-ki' },
      ],
      [
        { arabic: 'يَدْخُلُ ≠ يَدْخُلُونَ', latin: 'Yad-khu-lu ≠ Yad-khu-luu-na' },
        { arabic: 'تَعْمَلُ ≠ تَعْمَلُونَ', latin: 'Ta‘-ma-lu ≠ Ta‘-ma-luu-na' },
      ],
      [
        { arabic: 'رَحِمَ ≠ رَحِيمٌ', latin: 'Ra-hi-ma ≠ Ra-hii-mun' },
        { arabic: 'حَكَمَ ≠ حَكِيمٌ', latin: 'Ha-ka-ma ≠ Ha-kii-mun' },
      ],
      [
        { arabic: 'شَكَرَ ≠ شَكُورٌ', latin: 'Sya-ka-ra ≠ Sya-kuu-run' },
        { arabic: 'غَفَرَ ≠ غَفُورٌ', latin: 'Gha-fa-ra ≠ Gha-fuu-run' },
      ],
      [
        { arabic: 'يَسْمَعُ ≠ يَسْمَعُونَ', latin: 'Yas-ma-‘u ≠ Yas-ma-‘uu-na' },
        { arabic: 'يَنْظُرُ ≠ يَنْظُرُونَ', latin: 'Yan-zhu-ru ≠ Yan-zhu-ruu-na' },
      ],
    ]
  ),
  buildPage(
    29,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Latihan Kalimat Panjang dengan Mad Thabi’i',
    'Terapkan panjang 2 harakat secara konsisten dalam rangkaian kata.',
    'Jaga napas dan ketukan tetap stabil.',
    [
      [
        { arabic: 'قَالُوا سَمِعْنَا وَ اَطَعْنَا', latin: 'Qaa-luu sa-mi‘-naa wa a-tha‘-naa' },
        { arabic: 'وَاللّٰهُ غَفُورٌ رَحِيمٌ', latin: 'Wal-laa-hu gha-fuu-run ra-hii-mun' },
      ],
      [
        { arabic: 'ذٰلِكَ الْكِتٰبُ لَا رَيْبَ فِيهِ', latin: 'Dzaa-li-kal-ki-taa-bu laa rai-ba fii-hi' },
      ],
      [
        { arabic: 'فَآمِنُوا بِاللّٰهِ وَرَسُولِهٖ', latin: 'Fa-aa-mi-nuu bil-laa-hi wa ra-suu-li-hii' },
      ],
      [
        { arabic: 'وَمَا كَانَ رَبُّكَ نَسِيًّا', latin: 'Wa maa kaa-na rab-bu-ka na-siy-yan' },
        { arabic: 'إِنَّهٗ كَانَ بِهِمْ بَصِيرًا', latin: 'In-na-huu kaa-na bi-him ba-shii-ran' },
      ],
      [
        { arabic: 'يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلٰوةَ', latin: 'Yu’-mi-nuu-na bil-ghai-bi wa yu-qii-muu-nash-sha-laah' },
      ],
      [
        { arabic: 'أُولٰئِكَ عَلَى هُدًى مِنْ رَبِّهِمْ', latin: 'U-laa-i-ka ‘a-laa hu-dam mir-rab-bi-him' },
      ],
    ]
  ),
  buildPage(
    30,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Evaluasi Paruh Tingkat 2D (EBTA Awal Jilid 2)',
    'Uji kemampuan menyambung huruf, Kasrah, Dhammah, Tanwin, dan Mad Thabi’i 2 harakat.',
    'Lanjutkan ke halaman 31–38 untuk memperbanyak latihan membaca kata & kalimat.',
    [
      [
        { arabic: 'خَلَقَ السَّمٰوٰتِ', latin: 'Kha-la-qas-sa-maa-waa-ti' },
        { arabic: 'عَلِيمًا حَكِيمًا', latin: '‘A-lii-man ha-kii-man' },
      ],
      [
        { arabic: 'هُوَ اللّٰهُ الَّذِى لَا اِلٰهَ اِلَّا هُوَ', latin: 'Hu-wal-laa-hul-la-dzii laa i-laa-ha il-laa hu-wa' },
      ],
      [
        { arabic: 'فِيْهَا كُتُبٌ قَيِّمَةٌ', latin: 'Fii-haa ku-tu-bun qay-yi-ma-tun' },
      ],
      [
        { arabic: 'وَبَشِّرِ الَّذِينَ اٰمَنُوا وَعَمِلُوا الصَّالِحَاتِ', latin: 'Wa basy-syi-ril-la-dzii-na aa-ma-nuu wa ‘a-mi-lush-shaa-li-haat' },
      ],
      [
        { arabic: 'لَهُمْ فِيهَا أَزْوَاجٌ مُطَهَّرَةٌ', latin: 'La-hum fii-haa az-waa-jum mu-thah-ha-rah' },
      ],
      [
        { arabic: 'إِنَّ اللّٰهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', latin: 'In-nal-laa-ha ‘a-laa kul-li syai-ing qa-diir' },
      ],
    ],
    true
  ),
  buildPage(
    31,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Latihan Mad Thabi’i Campuran (ا — ي — و) dalam Satu Kata',
    'Latih perpindahan vokal panjang "aa", "ii", dan "uu" dalam kata yang sama.',
    'Jaga panjang setiap mad tetap tepat 2 harakat tanpa kelebihan atau kekurangan.',
    [
      [
        { arabic: 'صَالِحِينَ', latin: 'Shaa-li-hii-na' },
        { arabic: 'خَالِدُونَ', latin: 'Khaa-li-duu-na' },
        { arabic: 'صَادِقُونَ', latin: 'Shaa-di-quu-na' },
      ],
      [
        { arabic: 'ظَالِمُونَ', latin: 'Zhaa-li-muu-na' },
        { arabic: 'عَالَمِينَ', latin: '‘Aa-la-mii-na' },
        { arabic: 'كَاذِبُونَ', latin: 'Kaa-dzi-buu-na' },
      ],
      [
        { arabic: 'قَانِتِينَ', latin: 'Qaa-ni-tii-na' },
        { arabic: 'صَابِرِينَ', latin: 'Shaa-bi-rii-na' },
        { arabic: 'شَاكِرِينَ', latin: 'Syaa-ki-rii-na' },
      ],
      [
        { arabic: 'مُهَاجِرِينَ', latin: 'Mu-haa-ji-rii-na' },
        { arabic: 'مُجَاهِدُونَ', latin: 'Mu-jaa-hi-duu-na' },
        { arabic: 'مُسَافِرِينَ', latin: 'Mu-saa-fi-rii-na' },
      ],
      [
        { arabic: 'يُقَاتِلُونَ', latin: 'Yu-qaa-ti-luu-na' },
        { arabic: 'يُجَاهِدُونَ', latin: 'Yu-jaa-hi-duu-na' },
        { arabic: 'تُؤْمِنُونَ', latin: 'Tu’-mi-nuu-na' },
      ],
      [
        { arabic: 'كَانُوا صَادِقِينَ', latin: 'Kaa-nuu shaa-di-qii-na' },
        { arabic: 'آمِنُوا تَفْلَحُوا', latin: 'Aa-mi-nuu taf-la-huu' },
      ],
    ]
  ),
  buildPage(
    32,
    '2D',
    'Tingkat 2D: Mad Thabi’i (Panjang 2 Harakat)',
    'Latihan Alif Maqshurah (ى) & Huruf Berharakat Tegak',
    'Kenali huruf Ya tanpa titik di akhir kata yang didahului Fathah: tetap dibaca panjang "aa" 2 harakat.',
    'Contoh: مُوسَى, عِيسَى, هُدًى, عَلَى, اِلَى.',
    [
      [
        { arabic: 'مُوسَى', latin: 'Muu-saa' },
        { arabic: 'عِيسَى', latin: '‘Ii-saa' },
        { arabic: 'يَحْيَى', latin: 'Yah-yaa' },
        { arabic: 'عَلَى', latin: '‘A-laa' },
      ],
      [
        { arabic: 'اِلَى', latin: 'I-laa' },
        { arabic: 'مَتَى', latin: 'Ma-taa' },
        { arabic: 'بَلَى', latin: 'Ba-laa' },
        { arabic: 'حَتَّى', latin: 'Hat-taa' },
      ],
      [
        { arabic: 'تَرٰى', latin: 'Ta-raa' },
        { arabic: 'يَخْشٰى', latin: 'Yakh-syaa' },
        { arabic: 'يَسْعٰى', latin: 'Yas-‘aa' },
        { arabic: 'اَبٰى', latin: 'A-baa' },
      ],
      [
        { arabic: 'هُدًى لِلنَّاسِ', latin: 'Hu-dal-lin-naas' },
        { arabic: 'ضُحًى وَ لَيْلٍ', latin: 'Dhu-haw-wa lai-lin' },
      ],
      [
        { arabic: 'اَعْطٰى وَ اتَّقٰى', latin: 'A‘-thaa wat-ta-qaa' },
        { arabic: 'تَزَكّٰى وَ صَلّٰى', latin: 'Ta-zak-kaa wa shal-laa' },
      ],
      [
        { arabic: 'قُلْ اِلَى رَبِّكَ الْمُنْتَهٰى', latin: 'Qul i-laa rab-bi-kal-mun-ta-haa' },
        { arabic: 'فَسَوَّٰهَا وَ هَدٰى', latin: 'Fa saw-waa-haa wa ha-daa' },
      ],
    ]
  ),
  buildPage(
    33,
    '2E',
    'Tingkat 2E: Latihan Intensif Sambung, Tanwin & Mad',
    'Latihan Intensif Rangkaian Kata Fathah-Kasrah-Dhammah',
    'Perbanyak latihan membaca kata bersambung tiga harakat dengan tempo yang rata.',
    'Pastikan perubahan mulut dari a-i-u terjadi secara bersih di setiap suku kata.',
    [
      [
        { arabic: 'يَعْرِفُ', latin: 'Ya‘-ri-fu' },
        { arabic: 'يَغْفِرُ', latin: 'Yagh-fi-ru' },
        { arabic: 'يَصْبِرُ', latin: 'Yash-bi-ru' },
        { arabic: 'يَحْكُمُ', latin: 'Yah-ku-mu' },
      ],
      [
        { arabic: 'نَعْبُدُ', latin: 'Na‘-bu-du' },
        { arabic: 'نَسْجُدُ', latin: 'Nas-ju-du' },
        { arabic: 'نَرْكَعُ', latin: 'Nar-ka-‘u' },
        { arabic: 'نَشْكُرُ', latin: 'Nasy-ku-ru' },
      ],
      [
        { arabic: 'يُؤْمِنُ', latin: 'Yu’-mi-nu' },
        { arabic: 'يُرْسِلُ', latin: 'Yur-si-lu' },
        { arabic: 'يُخْرِجُ', latin: 'Yukh-ri-ju' },
        { arabic: 'يُدْخِلُ', latin: 'Yud-khi-lu' },
      ],
      [
        { arabic: 'أَسْلَمَ', latin: 'As-la-ma' },
        { arabic: 'أَنْزَلَ', latin: 'An-za-la' },
        { arabic: 'أَرْسَلَ', latin: 'Ar-sa-la' },
        { arabic: 'أَخْرَجَ', latin: 'Akh-ra-ja' },
      ],
      [
        { arabic: 'يَتَذَكَّرُ', latin: 'Ya-ta-dzak-ka-ru' },
        { arabic: 'يَتَفَكَّرُ', latin: 'Ya-ta-fak-ka-ru' },
        { arabic: 'يَسْتَغْفِرُ', latin: 'Yas-tagh-fi-ru' },
      ],
      [
        { arabic: 'فَاسْتَبِقُوا الْخَيْرَاتِ', latin: 'Fas-ta-bi-qul-khai-raat' },
        { arabic: 'وَاعْبُدُوا رَبَّكُمْ', latin: 'Wa‘-bu-duu rab-ba-kum' },
      ],
    ]
  ),
  buildPage(
    34,
    '2E',
    'Tingkat 2E: Latihan Intensif Sambung, Tanwin & Mad',
    'Latihan Intensif Pasangan Kata Berakhiran Tanwin',
    'Bacalah rangkaian dua kata sifat/benda bertanwin sebagaimana sering muncul di akhir ayat.',
    'Jaga panjang mad sebelum tanwin tetap 2 harakat, lalu tutup tanwin 1 ketukan.',
    [
      [
        { arabic: 'سَمِيعًا عَلِيمًا', latin: 'Sa-mii-‘an ‘a-lii-man' },
        { arabic: 'عَزِيزًا حَكِيمًا', latin: '‘A-zii-zan ha-kii-man' },
      ],
      [
        { arabic: 'غَفُورًا رَحِيمًا', latin: 'Gha-fuu-ran ra-hii-man' },
        { arabic: 'عَلِيمًا خَبِيرًا', latin: '‘A-lii-man kha-bii-ran' },
      ],
      [
        { arabic: 'لَطِيفٌ خَبِيرٌ', latin: 'La-thii-fun kha-bii-run' },
        { arabic: 'قَوِيٌّ عَزِيزٌ', latin: 'Qa-wiy-yun ‘a-zii-zun' },
      ],
      [
        { arabic: 'وَاسِعٌ عَلِيمٌ', latin: 'Waa-si-‘un ‘a-lii-mun' },
        { arabic: 'حَلِيمٌ غَفُورٌ', latin: 'Ha-lii-mun gha-fuu-run' },
      ],
      [
        { arabic: 'مِنْ رِزْقٍ كَرِيمٍ', latin: 'Min riz-qin ka-rii-min' },
        { arabic: 'عَلَى صِرَاطٍ مُسْتَقِيمٍ', latin: '‘A-laa shi-raa-thin mus-ta-qii-min' },
      ],
      [
        { arabic: 'بِرَحْمَةٍ وَ مَغْفِرَةٍ', latin: 'Bi rah-ma-tiw wa magh-fi-ra-tin' },
        { arabic: 'جَنَّاتٍ وَ نَعِيمٍ', latin: 'Jan-naa-tiw wa na-‘ii-min' },
      ],
    ]
  ),
  buildPage(
    35,
    '2E',
    'Tingkat 2E: Latihan Intensif Sambung, Tanwin & Mad',
    'Latihan Intensif Disiplin Panjang-Pendek dalam Kalimat',
    'Bandingkan frasa serupa yang berbeda panjang-pendeknya untuk melatih ketelitian mata.',
    'Jangan terbawa kebiasaan memanjangkan harakat di akhir atau awal kata.',
    [
      [
        { arabic: 'قَالَ رَبِّى ≠ قُلْ رَبِّى', latin: 'Qaa-la rab-bii ≠ Qul rab-bii' },
        { arabic: 'كَانَ عَلِيمًا ≠ كَانُوا عَلِيمِينَ', latin: 'Kaa-na ‘a-lii-man ≠ Kaa-nuu ‘a-lii-miin' },
      ],
      [
        { arabic: 'فِيهَا عَيْنٌ ≠ فِى عَيْنٍ', latin: 'Fii-haa ‘ai-nun ≠ Fii ‘ai-nin' },
        { arabic: 'لَهٗ مَالٌ ≠ لَهُمْ مَالٌ', latin: 'La-huu maa-lun ≠ La-hum maa-lun' },
      ],
      [
        { arabic: 'وَمَا خَلَقَ', latin: 'Wa maa kha-la-qa' },
        { arabic: 'بِمَا عَمِلُوا', latin: 'Bi maa ‘a-mi-luu' },
        { arabic: 'فِيمَا رَزَقْنَاهُمْ', latin: 'Fii-maa ra-zaq-naa-hum' },
      ],
      [
        { arabic: 'تَعْلَمُونَ مَا تَفْعَلُونَ', latin: 'Ta‘-la-muu-na maa taf-‘a-luun' },
        { arabic: 'يُؤْمِنُونَ بِمَا أُنْزِلَ', latin: 'Yu’-mi-nuu-na bi-maa un-zil' },
      ],
      [
        { arabic: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى', latin: 'Sab-bi-his-ma rab-bi-kal-a‘-laa' },
        { arabic: 'الَّذِى خَلَقَ فَسَوَّى', latin: 'Al-la-dzii kha-la-qa fa saw-waa' },
      ],
      [
        { arabic: 'وَالَّذِى قَدَّرَ فَهَدَى', latin: 'Wal-la-dzii qad-da-ra fa ha-daa' },
      ],
    ]
  ),
  buildPage(
    36,
    '2E',
    'Tingkat 2E: Latihan Intensif Sambung, Tanwin & Mad',
    'Latihan Membaca Penggalan Ayat Pendek Al-Qur’an (1)',
    'Biasakan membaca rangkaian kata bersambung berharakat lengkap dari surat-surat pendek.',
    'Tetap jaga tempo tartil yang tenang dan panjang mad 2 harakat.',
    [
      [
        { arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', latin: 'Bis-mil-laa-hir-rah-maa-nir-ra-hiim' },
      ],
      [
        { arabic: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ', latin: 'Al-ham-du lil-laa-hi rab-bil-‘aa-la-miin' },
      ],
      [
        { arabic: 'مٰلِكِ يَوْمِ الدِّينِ', latin: 'Maa-li-ki yau-mid-diin' },
      ],
      [
        { arabic: 'اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِينُ', latin: 'Iy-yaa-ka na‘-bu-du wa iy-yaa-ka nas-ta-‘iin' },
      ],
      [
        { arabic: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', latin: 'Ih-di-nash-shi-raa-thal-mus-ta-qiim' },
      ],
      [
        { arabic: 'عَمَّ يَتَسَاءَلُونَ ۝ عَنِ النَّبَإِ الْعَظِيمِ', latin: '‘Am-ma ya-ta-saa-a-luun. ‘A-nin-na-ba-il-‘a-zhiim.' },
      ],
    ]
  ),
  buildPage(
    37,
    '2E',
    'Tingkat 2E: Latihan Intensif Sambung, Tanwin & Mad',
    'Latihan Membaca Penggalan Ayat Pendek Al-Qur’an (2)',
    'Lanjutkan latihan kelancaran membaca dengan menggabungkan mad, tanwin, dan huruf sambung.',
    'Perhatikan tanda panjang tegak dan Alif Maqshurah pada ayat-ayat Juz ‘Amma.',
    [
      [
        { arabic: 'وَالضُّحٰى ۝ وَاللَّيْلِ اِذَا سَجٰى ۝', latin: 'Wadh-dhu-haa. Wal-lai-li i-dzaa sa-jaa.' },
      ],
      [
        { arabic: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلٰى ۝', latin: 'Maa wad-da-‘a-ka rab-bu-ka wa maa qa-laa.' },
      ],
      [
        { arabic: 'وَلَلْاٰخِرَةُ خَيْرٌ لَكَ مِنَ الْاُولٰى ۝', latin: 'Wa lal-aa-khi-ra-tu khai-rul-la-ka mi-nal-uu-laa.' },
      ],
      [
        { arabic: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضٰى ۝', latin: 'Wa la-sau-fa yu‘-thii-ka rab-bu-ka fa tar-dhaa.' },
      ],
      [
        { arabic: 'وَالتِّينِ وَالزَّيْتُونِ ۝ وَطُورِ سِينِينَ ۝', latin: 'Wat-tii-ni waz-zai-tuun. Wa thuu-ri sii-niin.' },
      ],
      [
        { arabic: 'وَهٰذَا الْبَلَدِ الْاَمِينِ ۝', latin: 'Wa haa-dzal-ba-la-dil-a-miin.' },
      ],
    ]
  ),
  buildPage(
    38,
    '2E',
    'Tingkat 2E: Latihan Intensif Sambung, Tanwin & Mad',
    'Simulasi Pra-Ujian Akhir Jilid 2 (EBTA Lengkap)',
    'Evaluasi kesiapan menyeluruh sebelum menempuh 2 halaman Ujian Naik Level (Hal 39–40).',
    'Pastikan semua sambungan, tanwin, dan mad 2 harakat terbaca bersih.',
    [
      [
        { arabic: 'كَتَبَ — كُتُبٌ — كِتَابًا', latin: 'Ka-ta-ba — Ku-tu-bun — Ki-taa-ban' },
        { arabic: 'عَلِمَ — عِلْمًا — عَلِيمٌ', latin: '‘A-li-ma — ‘Il-man — ‘A-lii-mun' },
      ],
      [
        { arabic: 'فَتَحَ اللّٰهُ لَهُمْ بَابًا مِنَ الرَّحْمَةِ', latin: 'Fa-ta-hal-laa-hu la-hum baa-bam mi-nar-rah-mah' },
      ],
      [
        { arabic: 'قَالُوا رَبُّنَا اللّٰهُ ثُمَّ اسْتَقَامُوا', latin: 'Qaa-luu rab-bu-nal-laa-hu tsum-mas-ta-qaa-muu' },
      ],
      [
        { arabic: 'رَسُولٌ مِنَ اللّٰهِ يَتْلُو صُحُفًا مُطَهَّرَةً', latin: 'Ra-suu-lum mi-nal-laa-hi yat-luu shu-hu-fam mu-thah-ha-rah' },
      ],
      [
        { arabic: 'ذٰلِكَ بِاَنَّ اللّٰهَ هُوَ الْحَقُّ الْمُبِينُ', latin: 'Dzaa-li-ka bi-an-nal-laa-ha hu-wal-haq-qul-mu-biin' },
      ],
      [
        { arabic: 'لَهُمْ أَجْرٌ كَبِيرٌ وَ رِزْقٌ كَرِيمٌ', latin: 'La-hum aj-run ka-bii-ruw wa riz-qun ka-riim' },
      ],
    ],
    true
  ),
  buildPage(
    39,
    '2U',
    'Ujian Naik Level: Jilid 2 → Jilid 3',
    'Ujian Naik Level Bagian 1: Huruf Bersambung, Harakat & Tanwin',
    'Ujilah ketepatan menyambung huruf serta pelafalan Fathah, Kasrah (i), Dhammah (u), dan Tanwin (an-in-un).',
    'Bagian 1 dari 2 halaman Ujian Naik Level Jilid 2. Jaga agar bunyi Kasrah dan Dhammah tetap murni dan pendek.',
    [
      [
        { arabic: 'كُتِبَ عَلَيْكُمْ', latin: 'Ku-ti-ba ‘a-lai-kum', note: 'Dhammah-Kasrah-Fathah' },
        { arabic: 'شَهِدَ رَسُولٌ', latin: 'Sya-hi-da ra-suu-lun', note: 'Tanwin un' },
        { arabic: 'سُرُرٍ مَرْفُوعَةٍ', latin: 'Su-ru-rin mar-fuu-‘a-tin', note: 'Kasratain' },
      ],
      [
        { arabic: 'أَمَرَ نَبِيًّا صَادِقًا', latin: 'A-ma-ra na-biy-yan shaa-di-qan', note: 'Fathatain' },
        { arabic: 'صُحُفًا مُطَهَّرَةً', latin: 'Shu-hu-fan mu-thah-ha-ra-tan', note: 'Ta Marbuthah tanwin' },
      ],
      [
        { arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْاٰنَ', latin: 'Wa la-qad yas-sar-nal-qur-aa-na' },
      ],
      [
        { arabic: 'غَفُورٌ رَحِيمٌ', latin: 'Gha-fuu-rur ra-hii-mun' },
        { arabic: 'بِقَلْبٍ سَلِيمٍ', latin: 'Bi-qal-bin sa-lii-min' },
        { arabic: 'عَمَلًا صَالِحًا', latin: '‘A-ma-lan shaa-li-han' },
      ],
      [
        { arabic: 'مَاءً — سَمَاءً — هُدًى', latin: 'Maa-an — Sa-maa-an — Hu-dan', note: 'Hamzah & Maqshurah tanwin' },
        { arabic: 'رَحْمَةً — جَنَّةً — نِعْمَةً', latin: 'Rah-ma-tan — Jan-na-tan — Ni‘-ma-tan' },
      ],
      [
        { arabic: 'فَسَجَدُوا وَ سَبَّحُوا بِحَمْدِ رَبِّهِمْ', latin: 'Fa sa-ja-duu wa sab-ba-huu bi-ham-di rab-bi-him' },
      ],
    ],
    true,
    true,
    1
  ),
  buildPage(
    40,
    '2U',
    'Ujian Naik Level: Jilid 2 → Jilid 3',
    'Ujian Naik Level Bagian 2: Disiplin Mad Thabi’i (Panjang-Pendek)',
    'Ujian akhir penentu naik ke Jilid 3: bedakan secara tegas bacaan 1 harakat dengan Mad Thabi’i 2 harakat (Alif, Ya sukun, Waw sukun, harakat berdiri).',
    'Rekam bacaan Anda dan kirimkan ke Guru/Pengampu untuk keputusan Lulus naik ke Jilid 3.',
    [
      [
        { arabic: 'قَتَلَ — قَاتَلَ', latin: 'Qa-ta-la — Qaa-ta-la', note: 'Pendek vs 2 harakat' },
        { arabic: 'عَلِمَ — عَلِيمٌ', latin: '‘A-li-ma — ‘A-lii-mun', note: 'Mad Ya' },
        { arabic: 'شَكَرَ — شَكُورٌ', latin: 'Sya-ka-ra — Sya-kuu-run', note: 'Mad Waw' },
      ],
      [
        { arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', latin: 'In-naa a‘-thai-naa-kal-kau-tsar' },
        { arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', latin: 'Fa-shal-li li-rab-bi-ka wan-har' },
      ],
      [
        { arabic: 'سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ', latin: 'Sub-haa-na rab-bi-ka rab-bil-‘iz-za-ti ‘am-maa ya-shi-fuun' },
      ],
      [
        { arabic: 'هٰذَا — ذٰلِكَ — بِهٖ — لَهٗ', latin: 'Haa-dzaa — Dzaa-li-ka — Bi-hii — La-huu', note: 'Harakat berdiri 2 harakat' },
        { arabic: 'مُوسَى — عِيسَى — عَلَى', latin: 'Muu-saa — ‘Ii-saa — ‘A-laa' },
      ],
      [
        { arabic: 'خَالِدِينَ فِيهَا أَبَدًا', latin: 'Khaa-li-dii-na fii-haa a-ba-dan' },
        { arabic: 'قَالُوا سَمِعْنَا وَ أَطَعْنَا', latin: 'Qaa-luu sa-mi‘-naa wa a-tha‘-naa' },
      ],
      [
        { arabic: 'وَاللّٰهُ عَلِيمٌ حَكِيمٌ وَ غَفُورٌ رَحِيمٌ', latin: 'Wal-laa-hu ‘a-lii-mun ha-kii-muw wa gha-fuu-rur ra-hiim' },
      ],
    ],
    true,
    true,
    2
  ),
];
