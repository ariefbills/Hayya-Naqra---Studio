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
    level: 1,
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

export const LEVEL_1_PAGES: IqraPage[] = [
  buildPage(
    1,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf اَ dan بَ',
    'Bacalah langsung dengan suara pendek dan tegas (CBSA). Jangan dieja panjang.',
    'Alif keluar dari rongga mulut (Al-Jauf), Ba dengan merapatkan kedua bibir (Asy-Syafatan).',
    [
      [
        { arabic: 'اَ', latin: 'A' },
        { arabic: 'بَ', latin: 'Ba' },
        { arabic: 'اَ', latin: 'A' },
        { arabic: 'بَ', latin: 'Ba' },
      ],
      [
        { arabic: 'بَ', latin: 'Ba' },
        { arabic: 'اَ', latin: 'A' },
        { arabic: 'بَ', latin: 'Ba' },
        { arabic: 'اَ', latin: 'A' },
      ],
      [
        { arabic: 'اَ بَ', latin: 'A Ba' },
        { arabic: 'بَ اَ', latin: 'Ba A' },
        { arabic: 'اَ اَ', latin: 'A A' },
        { arabic: 'بَ بَ', latin: 'Ba Ba' },
      ],
      [
        { arabic: 'اَ اَ بَ', latin: 'A A Ba' },
        { arabic: 'بَ بَ اَ', latin: 'Ba Ba A' },
        { arabic: 'اَ بَ اَ', latin: 'A Ba A' },
        { arabic: 'بَ اَ بَ', latin: 'Ba A Ba' },
      ],
      [
        { arabic: 'اَ بَ بَ', latin: 'A Ba Ba' },
        { arabic: 'بَ اَ اَ', latin: 'Ba A A' },
        { arabic: 'اَ اَ اَ', latin: 'A A A' },
        { arabic: 'بَ بَ بَ', latin: 'Ba Ba Ba' },
      ],
      [
        { arabic: 'اَ بَ اَ بَ', latin: 'A Ba A Ba' },
        { arabic: 'بَ اَ بَ اَ', latin: 'Ba A Ba A' },
        { arabic: 'اَ اَ بَ بَ', latin: 'A A Ba Ba' },
      ],
    ]
  ),
  buildPage(
    2,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf تَ dan ثَ',
    'Perhatikan titik dua di atas untuk Ta dan titik tiga di atas untuk Tsa.',
    'Ta: ujung lidah menyentuh pangkal gigi seri atas. Tsa: ujung lidah sedikit keluar menyentuh ujung gigi seri atas dengan lembut.',
    [
      [
        { arabic: 'تَ', latin: 'Ta' },
        { arabic: 'ثَ', latin: 'Tsa' },
        { arabic: 'تَ', latin: 'Ta' },
        { arabic: 'ثَ', latin: 'Tsa' },
      ],
      [
        { arabic: 'بَ تَ', latin: 'Ba Ta' },
        { arabic: 'تَ ثَ', latin: 'Ta Tsa' },
        { arabic: 'بَ ثَ', latin: 'Ba Tsa' },
        { arabic: 'ثَ تَ', latin: 'Tsa Ta' },
      ],
      [
        { arabic: 'اَ بَ تَ', latin: 'A Ba Ta' },
        { arabic: 'بَ تَ ثَ', latin: 'Ba Ta Tsa' },
        { arabic: 'ثَ تَ بَ', latin: 'Tsa Ta Ba' },
      ],
      [
        { arabic: 'تَ اَ ثَ', latin: 'Ta A Tsa' },
        { arabic: 'ثَ بَ تَ', latin: 'Tsa Ba Ta' },
        { arabic: 'اَ ثَ تَ', latin: 'A Tsa Ta' },
      ],
      [
        { arabic: 'بَ ثَ اَ', latin: 'Ba Tsa A' },
        { arabic: 'تَ بَ ثَ', latin: 'Ta Ba Tsa' },
        { arabic: 'ثَ اَ بَ', latin: 'Tsa A Ba' },
      ],
      [
        { arabic: 'اَ تَ بَ ثَ', latin: 'A Ta Ba Tsa' },
        { arabic: 'ثَ تَ بَ اَ', latin: 'Tsa Ta Ba A' },
        { arabic: 'بَ ثَ تَ اَ', latin: 'Ba Tsa Ta A' },
      ],
    ]
  ),
  buildPage(
    3,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf جَ, حَ, dan خَ',
    'Bedakan letak titik: titik di tengah (Ja), tanpa titik (Ha bersih), titik di atas (Kha).',
    'Jim dari tengah lidah; Ha dari tengah tenggorokan (bersih/halus); Kha dari ujung tenggorokan (sedikit berdesir).',
    [
      [
        { arabic: 'جَ', latin: 'Ja' },
        { arabic: 'حَ', latin: 'Ha' },
        { arabic: 'خَ', latin: 'Kha' },
        { arabic: 'حَ', latin: 'Ha' },
      ],
      [
        { arabic: 'جَ حَ خَ', latin: 'Ja Ha Kha' },
        { arabic: 'خَ حَ جَ', latin: 'Kha Ha Ja' },
        { arabic: 'حَ جَ خَ', latin: 'Ha Ja Kha' },
      ],
      [
        { arabic: 'بَ حَ جَ', latin: 'Ba Ha Ja' },
        { arabic: 'تَ خَ ثَ', latin: 'Ta Kha Tsa' },
        { arabic: 'اَ جَ حَ', latin: 'A Ja Ha' },
      ],
      [
        { arabic: 'خَ تَ جَ', latin: 'Kha Ta Ja' },
        { arabic: 'حَ ثَ بَ', latin: 'Ha Tsa Ba' },
        { arabic: 'جَ اَ خَ', latin: 'Ja A Kha' },
      ],
      [
        { arabic: 'بَ خَ تَ', latin: 'Ba Kha Ta' },
        { arabic: 'ثَ حَ جَ', latin: 'Tsa Ha Ja' },
        { arabic: 'حَ اَ خَ', latin: 'Ha A Kha' },
      ],
      [
        { arabic: 'تَ جَ حَ خَ', latin: 'Ta Ja Ha Kha' },
        { arabic: 'خَ حَ تَ بَ', latin: 'Kha Ha Ta Ba' },
        { arabic: 'اَ بَ جَ حَ', latin: 'A Ba Ja Ha' },
      ],
    ]
  ),
  buildPage(
    4,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pemantapan اَ hingga خَ',
    'Latih kelancaran membaca 7 huruf pertama secara acak tanpa jeda mengeja.',
    'Jaga keseragaman tempo pendek satu ketukan pada setiap huruf.',
    [
      [
        { arabic: 'اَ بَ تَ', latin: 'A Ba Ta' },
        { arabic: 'ثَ جَ حَ', latin: 'Tsa Ja Ha' },
        { arabic: 'خَ حَ جَ', latin: 'Kha Ha Ja' },
      ],
      [
        { arabic: 'بَ تَ ثَ', latin: 'Ba Ta Tsa' },
        { arabic: 'جَ خَ اَ', latin: 'Ja Kha A' },
        { arabic: 'ثَ حَ تَ', latin: 'Tsa Ha Ta' },
      ],
      [
        { arabic: 'حَ بَ خَ', latin: 'Ha Ba Kha' },
        { arabic: 'اَ ثَ جَ', latin: 'A Tsa Ja' },
        { arabic: 'خَ تَ بَ', latin: 'Kha Ta Ba' },
      ],
      [
        { arabic: 'تَ حَ خَ', latin: 'Ta Ha Kha' },
        { arabic: 'جَ بَ ثَ', latin: 'Ja Ba Tsa' },
        { arabic: 'حَ اَ تَ', latin: 'Ha A Ta' },
      ],
      [
        { arabic: 'خَ ثَ حَ', latin: 'Kha Tsa Ha' },
        { arabic: 'بَ جَ اَ', latin: 'Ba Ja A' },
        { arabic: 'ثَ تَ خَ', latin: 'Tsa Ta Kha' },
      ],
      [
        { arabic: 'اَ جَ بَ تَ', latin: 'A Ja Ba Ta' },
        { arabic: 'حَ خَ ثَ جَ', latin: 'Ha Kha Tsa Ja' },
        { arabic: 'تَ ثَ حَ خَ', latin: 'Ta Tsa Ha Kha' },
      ],
    ]
  ),
  buildPage(
    5,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf دَ dan ذَ',
    'Bedakan Dal (tanpa titik) dan Dzal (bertitik satu di atas).',
    'Dal dari ujung lidah dengan pangkal gigi seri atas; Dzal ujung lidah menyentuh ujung gigi seri atas.',
    [
      [
        { arabic: 'دَ', latin: 'Da' },
        { arabic: 'ذَ', latin: 'Dza' },
        { arabic: 'دَ', latin: 'Da' },
        { arabic: 'ذَ', latin: 'Dza' },
      ],
      [
        { arabic: 'دَ ذَ دَ', latin: 'Da Dza Da' },
        { arabic: 'ذَ دَ ذَ', latin: 'Dza Da Dza' },
        { arabic: 'جَ دَ ذَ', latin: 'Ja Da Dza' },
      ],
      [
        { arabic: 'حَ ذَ دَ', latin: 'Ha Dza Da' },
        { arabic: 'خَ دَ ثَ', latin: 'Kha Da Tsa' },
        { arabic: 'ذَ بَ تَ', latin: 'Dza Ba Ta' },
      ],
      [
        { arabic: 'اَ دَ ذَ', latin: 'A Da Dza' },
        { arabic: 'تَ ذَ حَ', latin: 'Ta Dza Ha' },
        { arabic: 'ثَ دَ جَ', latin: 'Tsa Da Ja' },
      ],
      [
        { arabic: 'ذَ خَ دَ', latin: 'Dza Kha Da' },
        { arabic: 'بَ ذَ اَ', latin: 'Ba Dza A' },
        { arabic: 'دَ تَ ذَ', latin: 'Da Ta Dza' },
      ],
      [
        { arabic: 'حَ خَ دَ ذَ', latin: 'Ha Kha Da Dza' },
        { arabic: 'جَ دَ ثَ ذَ', latin: 'Ja Da Tsa Dza' },
        { arabic: 'بَ دَ تَ ذَ', latin: 'Ba Da Ta Dza' },
      ],
    ]
  ),
  buildPage(
    6,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf رَ dan زَ',
    'Ra tidak bertitik, Zay bertitik satu di atas. Bentuknya melengkung ke bawah.',
    'Ra dibunyikan tebal pada fathah dengan getaran halus tunggal; Zay mendesis jelas dari ujung lidah dan gigi seri.',
    [
      [
        { arabic: 'رَ', latin: 'Ra' },
        { arabic: 'زَ', latin: 'Za' },
        { arabic: 'رَ', latin: 'Ra' },
        { arabic: 'زَ', latin: 'Za' },
      ],
      [
        { arabic: 'دَ ذَ رَ', latin: 'Da Dza Ra' },
        { arabic: 'رَ زَ ذَ', latin: 'Ra Za Dza' },
        { arabic: 'زَ رَ دَ', latin: 'Za Ra Da' },
      ],
      [
        { arabic: 'اَ رَ زَ', latin: 'A Ra Za' },
        { arabic: 'ثَ ذَ زَ', latin: 'Tsa Dza Za' },
        { arabic: 'خَ رَ حَ', latin: 'Kha Ra Ha' },
      ],
      [
        { arabic: 'بَ رَ زَ', latin: 'Ba Ra Za' },
        { arabic: 'تَ زَ رَ', latin: 'Ta Za Ra' },
        { arabic: 'جَ رَ دَ', latin: 'Ja Ra Da' },
      ],
      [
        { arabic: 'ذَ زَ رَ', latin: 'Dza Za Ra' },
        { arabic: 'حَ زَ دَ', latin: 'Ha Za Da' },
        { arabic: 'رَ اَ زَ', latin: 'Ra A Za' },
      ],
      [
        { arabic: 'دَ ذَ رَ زَ', latin: 'Da Dza Ra Za' },
        { arabic: 'زَ رَ ذَ دَ', latin: 'Za Ra Dza Da' },
        { arabic: 'ثَ رَ زَ خَ', latin: 'Tsa Ra Za Kha' },
      ],
    ]
  ),
  buildPage(
    7,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pembeda دَ ذَ رَ زَ dan Huruf Sebelumnya',
    'Latih fokus mata membedakan ujung lidah pada Dza, Tsa, dan desis Za.',
    'Jangan tertukar antara Dzal (lembut) dan Zay (tajam berdesis).',
    [
      [
        { arabic: 'ذَ زَ', latin: 'Dza Za' },
        { arabic: 'دَ رَ', latin: 'Da Ra' },
        { arabic: 'ثَ ذَ', latin: 'Tsa Dza' },
        { arabic: 'زَ رَ', latin: 'Za Ra' },
      ],
      [
        { arabic: 'جَ رَ زَ', latin: 'Ja Ra Za' },
        { arabic: 'حَ دَ ذَ', latin: 'Ha Da Dza' },
        { arabic: 'بَ زَ تَ', latin: 'Ba Za Ta' },
      ],
      [
        { arabic: 'خَ ذَ رَ', latin: 'Kha Dza Ra' },
        { arabic: 'اَ دَ زَ', latin: 'A Da Za' },
        { arabic: 'تَ رَ ذَ', latin: 'Ta Ra Dza' },
      ],
      [
        { arabic: 'ذَ ثَ زَ', latin: 'Dza Tsa Za' },
        { arabic: 'رَ دَ حَ', latin: 'Ra Da Ha' },
        { arabic: 'زَ ذَ خَ', latin: 'Za Dza Kha' },
      ],
      [
        { arabic: 'بَ دَ رَ', latin: 'Ba Da Ra' },
        { arabic: 'جَ ذَ زَ', latin: 'Ja Dza Za' },
        { arabic: 'ثَ رَ دَ', latin: 'Tsa Ra Da' },
      ],
      [
        { arabic: 'اَ ثَ ذَ زَ', latin: 'A Tsa Dza Za' },
        { arabic: 'دَ رَ حَ خَ', latin: 'Da Ra Ha Kha' },
        { arabic: 'زَ رَ ذَ تَ', latin: 'Za Ra Dza Ta' },
      ],
    ]
  ),
  buildPage(
    8,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf سَ dan شَ',
    'Sin memiliki tiga gigi tanpa titik; Syin memiliki tiga titik di atas.',
    'Sin berdesis tipis (Shafir); Syin menyebar angin di tengah lidah (Tafasyi).',
    [
      [
        { arabic: 'سَ', latin: 'Sa' },
        { arabic: 'شَ', latin: 'Sya' },
        { arabic: 'سَ', latin: 'Sa' },
        { arabic: 'شَ', latin: 'Sya' },
      ],
      [
        { arabic: 'سَ شَ سَ', latin: 'Sa Sya Sa' },
        { arabic: 'شَ سَ زَ', latin: 'Sya Sa Za' },
        { arabic: 'رَ سَ شَ', latin: 'Ra Sa Sya' },
      ],
      [
        { arabic: 'بَ سَ تَ', latin: 'Ba Sa Ta' },
        { arabic: 'شَ حَ دَ', latin: 'Sya Ha Da' },
        { arabic: 'ثَ سَ شَ', latin: 'Tsa Sa Sya' },
      ],
      [
        { arabic: 'سَ رَ خَ', latin: 'Sa Ra Kha' },
        { arabic: 'شَ ذَ رَ', latin: 'Sya Dza Ra' },
        { arabic: 'جَ سَ دَ', latin: 'Ja Sa Da' },
      ],
      [
        { arabic: 'حَ شَ رَ', latin: 'Ha Sya Ra' },
        { arabic: 'زَ سَ شَ', latin: 'Za Sa Sya' },
        { arabic: 'دَ رَ سَ', latin: 'Da Ra Sa' },
      ],
      [
        { arabic: 'ثَ شَ سَ زَ', latin: 'Tsa Sya Sa Za' },
        { arabic: 'خَ شَ جَ سَ', latin: 'Kha Sya Ja Sa' },
        { arabic: 'اَ بَ سَ شَ', latin: 'A Ba Sa Sya' },
      ],
    ]
  ),
  buildPage(
    9,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Pengenalan Huruf صَ dan ضَ',
    'Shad dan Dhad adalah huruf tebal (Isti’la). Tebalkan suara dari pangkal lidah.',
    'Shad berdesis tebal; Dhad menekan sisi kiri/kanan lidah ke geraham atas.',
    [
      [
        { arabic: 'صَ', latin: 'Sha' },
        { arabic: 'ضَ', latin: 'Dha' },
        { arabic: 'صَ', latin: 'Sha' },
        { arabic: 'ضَ', latin: 'Dha' },
      ],
      [
        { arabic: 'سَ صَ', latin: 'Sa Sha' },
        { arabic: 'دَ ضَ', latin: 'Da Dha' },
        { arabic: 'شَ ضَ صَ', latin: 'Sya Dha Sha' },
      ],
      [
        { arabic: 'صَ حَ بَ', latin: 'Sha Ha Ba' },
        { arabic: 'ضَ رَ بَ', latin: 'Dha Ra Ba' },
        { arabic: 'سَ جَ دَ', latin: 'Sa Ja Da' },
      ],
      [
        { arabic: 'صَ دَ رَ', latin: 'Sha Da Ra' },
        { arabic: 'ضَ حَ كَ', latin: 'Dha Ha Ka' },
        { arabic: 'شَ صَ ضَ', latin: 'Sya Sha Dha' },
      ],
      [
        { arabic: 'حَ صَ دَ', latin: 'Ha Sha Da' },
        { arabic: 'خَ ضَ بَ', latin: 'Kha Dha Ba' },
        { arabic: 'صَ بَ رَ', latin: 'Sha Ba Ra' },
      ],
      [
        { arabic: 'سَ شَ صَ ضَ', latin: 'Sa Sya Sha Dha' },
        { arabic: 'دَ ضَ رَ صَ', latin: 'Da Dha Ra Sha' },
        { arabic: 'زَ صَ ذَ ضَ', latin: 'Za Sha Dza Dha' },
      ],
    ]
  ),
  buildPage(
    10,
    '1A',
    'Tingkat 1A: Huruf Tunggal Awal (اَ - ضَ)',
    'Evaluasi Tingkat 1A (اَ hingga ضَ)',
    'Uji kemampuan membaca 15 huruf pertama secara lancar dan tepat makhraj.',
    'Pastikan semua huruf dibaca pendek satu harakat tanpa ragu-ragu.',
    [
      [
        { arabic: 'اَ بَ تَ ثَ', latin: 'A Ba Ta Tsa' },
        { arabic: 'جَ حَ خَ دَ', latin: 'Ja Ha Kha Da' },
      ],
      [
        { arabic: 'ذَ رَ زَ سَ', latin: 'Dza Ra Za Sa' },
        { arabic: 'شَ صَ ضَ', latin: 'Sya Sha Dha' },
      ],
      [
        { arabic: 'ضَ رَ سَ', latin: 'Dha Ra Sa' },
        { arabic: 'صَ دَ ذَ', latin: 'Sha Da Dza' },
        { arabic: 'شَ حَ خَ', latin: 'Sya Ha Kha' },
      ],
      [
        { arabic: 'ثَ سَ شَ صَ', latin: 'Tsa Sa Sya Sha' },
        { arabic: 'دَ ذَ ضَ زَ', latin: 'Da Dza Dha Za' },
      ],
      [
        { arabic: 'حَ خَ جَ', latin: 'Ha Kha Ja' },
        { arabic: 'رَ زَ سَ', latin: 'Ra Za Sa' },
        { arabic: 'تَ ثَ دَ', latin: 'Ta Tsa Da' },
      ],
      [
        { arabic: 'صَ بَ رَ خَ', latin: 'Sha Ba Ra Kha' },
        { arabic: 'ضَ جَ حَ زَ', latin: 'Dha Ja Ha Za' },
      ],
    ],
    true
  ),
  buildPage(
    11,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan Huruf طَ dan ظَ',
    'Tha (tanpa titik) dan Zha tebal (bertitik satu). Keduanya bersuara tebal.',
    'Tha adalah versi tebal dari Ta; Zha (ظ) adalah versi tebal dari Dzal (ذ).',
    [
      [
        { arabic: 'طَ', latin: 'Tha' },
        { arabic: 'ظَ', latin: 'Zha' },
        { arabic: 'طَ', latin: 'Tha' },
        { arabic: 'ظَ', latin: 'Zha' },
      ],
      [
        { arabic: 'تَ طَ', latin: 'Ta Tha' },
        { arabic: 'ذَ ظَ', latin: 'Dza Zha' },
        { arabic: 'صَ ضَ طَ ظَ', latin: 'Sha Dha Tha Zha' },
      ],
      [
        { arabic: 'طَ بَ خَ', latin: 'Tha Ba Kha' },
        { arabic: 'ظَ هَ رَ', latin: 'Zha Ha Ra' },
        { arabic: 'حَ طَ بَ', latin: 'Ha Tha Ba' },
      ],
      [
        { arabic: 'طَ رَ حَ', latin: 'Tha Ra Ha' },
        { arabic: 'ظَ لَ مَ', latin: 'Zha La Ma' },
        { arabic: 'بَ طَ شَ', latin: 'Ba Tha Sya' },
      ],
      [
        { arabic: 'ضَ طَ ظَ', latin: 'Dha Tha Zha' },
        { arabic: 'تَ طَ دَ ضَ', latin: 'Ta Tha Da Dha' },
        { arabic: 'ذَ زَ ظَ صَ', latin: 'Dza Za Zha Sha' },
      ],
      [
        { arabic: 'طَ صَ ضَ ظَ', latin: 'Tha Sha Dha Zha' },
        { arabic: 'خَ طَ بَ دَ', latin: 'Kha Tha Ba Da' },
      ],
    ]
  ),
  buildPage(
    12,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan Huruf عَ dan غَ',
    'Ain tanpa titik; Ghain bertitik satu di atas.',
    'Ain dari tengah tenggorokan ditekan lembut; Ghain dari ujung tenggorokan berbunyi tebal.',
    [
      [
        { arabic: 'عَ', latin: '‘A' },
        { arabic: 'غَ', latin: 'Gha' },
        { arabic: 'عَ', latin: '‘A' },
        { arabic: 'غَ', latin: 'Gha' },
      ],
      [
        { arabic: 'اَ عَ', latin: 'A ‘A' },
        { arabic: 'خَ غَ', latin: 'Kha Gha' },
        { arabic: 'عَ غَ حَ خَ', latin: '‘A Gha Ha Kha' },
      ],
      [
        { arabic: 'عَ بَ دَ', latin: '‘A Ba Da' },
        { arabic: 'غَ سَ قَ', latin: 'Gha Sa Qa' },
        { arabic: 'رَ جَ عَ', latin: 'Ra Ja ‘A' },
      ],
      [
        { arabic: 'بَ لَ غَ', latin: 'Ba La Gha' },
        { arabic: 'سَ مَ عَ', latin: 'Sa Ma ‘A' },
        { arabic: 'غَ ضَ بَ', latin: 'Gha Dha Ba' },
      ],
      [
        { arabic: 'عَ طَ شَ', latin: '‘A Tha Sya' },
        { arabic: 'طَ بَ عَ', latin: 'Tha Ba ‘A' },
        { arabic: 'شَ غَ لَ', latin: 'Sya Gha La' },
      ],
      [
        { arabic: 'اَ عَ غَ حَ', latin: 'A ‘A Gha Ha' },
        { arabic: 'خَ غَ عَ طَ', latin: 'Kha Gha ‘A Tha' },
      ],
    ]
  ),
  buildPage(
    13,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Latihan Pembeda Huruf Tenggorokan & Tebal',
    'Bandingkan bunyi huruf yang mirip agar pendengaran dan lisan terlatih tajam.',
    'Fokus pada perbedaan اَ vs عَ, حَ vs خَ, serta سَ vs صَ.',
    [
      [
        { arabic: 'اَ عَ اَ', latin: 'A ‘A A' },
        { arabic: 'حَ خَ غَ', latin: 'Ha Kha Gha' },
        { arabic: 'طَ تَ دَ', latin: 'Tha Ta Da' },
      ],
      [
        { arabic: 'سَ صَ شَ', latin: 'Sa Sha Sya' },
        { arabic: 'ذَ زَ ظَ', latin: 'Dza Za Zha' },
        { arabic: 'عَ حَ اَ', latin: '‘A Ha A' },
      ],
      [
        { arabic: 'طَ عَ صَ', latin: 'Tha ‘A Sha' },
        { arabic: 'غَ ضَ خَ', latin: 'Gha Dha Kha' },
        { arabic: 'ظَ ذَ ضَ', latin: 'Zha Dza Dha' },
      ],
      [
        { arabic: 'خَ حَ عَ', latin: 'Kha Ha ‘A' },
        { arabic: 'صَ سَ ثَ', latin: 'Sha Sa Tsa' },
        { arabic: 'ضَ دَ طَ', latin: 'Dha Da Tha' },
      ],
      [
        { arabic: 'غَ خَ عَ', latin: 'Gha Kha ‘A' },
        { arabic: 'زَ ظَ ذَ', latin: 'Za Zha Dza' },
        { arabic: 'تَ طَ ثَ', latin: 'Ta Tha Tsa' },
      ],
      [
        { arabic: 'عَ سَ غَ صَ', latin: '‘A Sa Gha Sha' },
        { arabic: 'حَ طَ خَ ظَ', latin: 'Ha Tha Kha Zha' },
      ],
    ]
  ),
  buildPage(
    14,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan Huruf فَ dan قَ',
    'Fa bertitik satu di atas; Qaf bertitik dua di atas dengan mangkuk lebih dalam.',
    'Fa: ujung gigi seri atas menyentuh bibir bawah bagian dalam. Qaf: pangkal lidah bertemu langit-langit lunak.',
    [
      [
        { arabic: 'فَ', latin: 'Fa' },
        { arabic: 'قَ', latin: 'Qa' },
        { arabic: 'فَ', latin: 'Fa' },
        { arabic: 'قَ', latin: 'Qa' },
      ],
      [
        { arabic: 'فَ قَ فَ', latin: 'Fa Qa Fa' },
        { arabic: 'قَ غَ خَ', latin: 'Qa Gha Kha' },
        { arabic: 'فَ تَ حَ', latin: 'Fa Ta Ha' },
      ],
      [
        { arabic: 'قَ رَ اَ', latin: 'Qa Ra A' },
        { arabic: 'فَ صَ لَ', latin: 'Fa Sha La' },
        { arabic: 'صَ دَ قَ', latin: 'Sha Da Qa' },
      ],
      [
        { arabic: 'فَ عَ لَ', latin: 'Fa ‘A La' },
        { arabic: 'قَ طَ عَ', latin: 'Qa Tha ‘A' },
        { arabic: 'غَ فَ رَ', latin: 'Gha Fa Ra' },
      ],
      [
        { arabic: 'سَ بَ قَ', latin: 'Sa Ba Qa' },
        { arabic: 'رَ فَ عَ', latin: 'Ra Fa ‘A' },
        { arabic: 'قَ بَ ضَ', latin: 'Qa Ba Dha' },
      ],
      [
        { arabic: 'عَ غَ فَ قَ', latin: '‘A Gha Fa Qa' },
        { arabic: 'قَ فَ ظَ طَ', latin: 'Qa Fa Zha Tha' },
      ],
    ]
  ),
  buildPage(
    15,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan Huruf كَ dan لَ',
    'Kaf memiliki tanda hamzah kecil di dalam; Lam berbentuk seperti kait tanpa titik.',
    'Kaf diucapkan ringan di pangkal lidah depan Qaf; Lam dari tepi ujung lidah ke gusi atas.',
    [
      [
        { arabic: 'كَ', latin: 'Ka' },
        { arabic: 'لَ', latin: 'La' },
        { arabic: 'كَ', latin: 'Ka' },
        { arabic: 'لَ', latin: 'La' },
      ],
      [
        { arabic: 'قَ كَ', latin: 'Qa Ka' },
        { arabic: 'كَ تَ بَ', latin: 'Ka Ta Ba' },
        { arabic: 'لَ عَ بَ', latin: 'La ‘A Ba' },
      ],
      [
        { arabic: 'خَ لَ قَ', latin: 'Kha La Qa' },
        { arabic: 'فَ عَ لَ', latin: 'Fa ‘A La' },
        { arabic: 'سَ اَ لَ', latin: 'Sa A La' },
      ],
      [
        { arabic: 'شَ كَ رَ', latin: 'Sya Ka Ra' },
        { arabic: 'غَ لَ بَ', latin: 'Gha La Ba' },
        { arabic: 'تَ رَ كَ', latin: 'Ta Ra Ka' },
      ],
      [
        { arabic: 'جَ لَ سَ', latin: 'Ja La Sa' },
        { arabic: 'دَ خَ لَ', latin: 'Da Kha La' },
        { arabic: 'صَ لَ حَ', latin: 'Sha La Ha' },
      ],
      [
        { arabic: 'فَ قَ كَ لَ', latin: 'Fa Qa Ka La' },
        { arabic: 'كَ لَ قَ فَ', latin: 'Ka La Qa Fa' },
      ],
    ]
  ),
  buildPage(
    16,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan Huruf مَ dan نَ',
    'Mim berkepala bulat dengan ekor ke bawah; Nun seperti mangkuk bertitik satu di atas.',
    'Mim dari dua bibir terkatup; Nun dari ujung lidah dengan gusi atas disertai dengung ringan.',
    [
      [
        { arabic: 'مَ', latin: 'Ma' },
        { arabic: 'نَ', latin: 'Na' },
        { arabic: 'مَ', latin: 'Ma' },
        { arabic: 'نَ', latin: 'Na' },
      ],
      [
        { arabic: 'كَ لَ مَ', latin: 'Ka La Ma' },
        { arabic: 'مَ نَ عَ', latin: 'Ma Na ‘A' },
        { arabic: 'نَ صَ رَ', latin: 'Na Sha Ra' },
      ],
      [
        { arabic: 'عَ لَ مَ', latin: '‘A La Ma' },
        { arabic: 'حَ سَ نَ', latin: 'Ha Sa Na' },
        { arabic: 'قَ لَ مَ', latin: 'Qa La Ma' },
      ],
      [
        { arabic: 'مَ لَ كَ', latin: 'Ma La Ka' },
        { arabic: 'نَ زَ لَ', latin: 'Na Za La' },
        { arabic: 'حَ مَ دَ', latin: 'Ha Ma Da' },
      ],
      [
        { arabic: 'جَ مَ عَ', latin: 'Ja Ma ‘A' },
        { arabic: 'نَ فَعَ', latin: 'Na Fa ‘A' },
        { arabic: 'ظَ لَ مَ', latin: 'Zha La Ma' },
      ],
      [
        { arabic: 'كَ لَ مَ نَ', latin: 'Ka La Ma Na' },
        { arabic: 'نَ مَ لَ كَ', latin: 'Na Ma La Ka' },
      ],
    ]
  ),
  buildPage(
    17,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pembeda قَ / كَ dan Huruf Mirip',
    'Latih kejelasan makhraj Qaf (tebal) vs Kaf (tipis) serta Nun vs Ta.',
    'Jangan samakan Qaf dengan Kaf; Qaf mantap dari pangkal lidah bagian belakang.',
    [
      [
        { arabic: 'قَ كَ قَ', latin: 'Qa Ka Qa' },
        { arabic: 'نَ بَ تَ', latin: 'Na Ba Ta' },
        { arabic: 'مَ لَ كَ', latin: 'Ma La Ka' },
      ],
      [
        { arabic: 'كَ لَ قَ', latin: 'Ka La Qa' },
        { arabic: 'قَ دَ رَ', latin: 'Qa Da Ra' },
        { arabic: 'شَ كَ رَ', latin: 'Sya Ka Ra' },
      ],
      [
        { arabic: 'فَ قَ دَ', latin: 'Fa Qa Da' },
        { arabic: 'نَ ظَ رَ', latin: 'Na Zha Ra' },
        { arabic: 'كَ رَ مَ', latin: 'Ka Ra Ma' },
      ],
      [
        { arabic: 'قَ رَ بَ', latin: 'Qa Ra Ba' },
        { arabic: 'كَ سَ بَ', latin: 'Ka Sa Ba' },
        { arabic: 'نَ قَ صَ', latin: 'Na Qa Sha' },
      ],
      [
        { arabic: 'سَ كَ نَ', latin: 'Sa Ka Na' },
        { arabic: 'قَ نَ طَ', latin: 'Qa Na Tha' },
        { arabic: 'فَ كَ رَ', latin: 'Fa Ka Ra' },
      ],
      [
        { arabic: 'قَ كَ نَ تَ', latin: 'Qa Ka Na Ta' },
        { arabic: 'فَ قَ كَ مَ', latin: 'Fa Qa Ka Ma' },
      ],
    ]
  ),
  buildPage(
    18,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan Huruf وَ dan هَ',
    'Waw berkepala bulat dengan ekor melengkung; Ha besar bersuara lembut dari dada.',
    'Waw dengan memonyongkan kedua bibir; Ha dari pangkal tenggorokan (berbeda dengan حَ yang di tengah tenggorokan).',
    [
      [
        { arabic: 'وَ', latin: 'Wa' },
        { arabic: 'هَ', latin: 'Ha' },
        { arabic: 'وَ', latin: 'Wa' },
        { arabic: 'هَ', latin: 'Ha' },
      ],
      [
        { arabic: 'حَ هَ', latin: 'Ha (tajam) Ha (lembut)' },
        { arabic: 'وَ جَ دَ', latin: 'Wa Ja Da' },
        { arabic: 'ذَ هَ بَ', latin: 'Dza Ha Ba' },
      ],
      [
        { arabic: 'وَ ضَ عَ', latin: 'Wa Dha ‘A' },
        { arabic: 'هَ دَ مَ', latin: 'Ha Da Ma' },
        { arabic: 'وَ عَ دَ', latin: 'Wa ‘A Da' },
      ],
      [
        { arabic: 'وَ هَ بَ', latin: 'Wa Ha Ba' },
        { arabic: 'ظَ هَ رَ', latin: 'Zha Ha Ra' },
        { arabic: 'وَ قَ فَ', latin: 'Wa Qa Fa' },
      ],
      [
        { arabic: 'فَ هَ مَ', latin: 'Fa Ha Ma' },
        { arabic: 'وَ لَ دَ', latin: 'Wa La Da' },
        { arabic: 'شَ هَ دَ', latin: 'Sya Ha Da' },
      ],
      [
        { arabic: 'مَ نَ وَ هَ', latin: 'Ma Na Wa Ha' },
        { arabic: 'حَ هَ خَ غَ', latin: 'Ha Ha Kha Gha' },
      ],
    ]
  ),
  buildPage(
    19,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Pengenalan ءَ, يَ, dan ةَ (Ta Marbuthah)',
    'Hamzah dibaca tegas seperti Alif Fathah; Ya bertitik dua di bawah; Ta Marbuthah berbunyi Ta bila berharakat.',
    'Hamzah dari pangkal tenggorokan; Ya dari tengah lidah.',
    [
      [
        { arabic: 'ءَ', latin: 'A' },
        { arabic: 'يَ', latin: 'Ya' },
        { arabic: 'ةَ', latin: 'Ta' },
        { arabic: 'يَ', latin: 'Ya' },
      ],
      [
        { arabic: 'يَ دَ', latin: 'Ya Da' },
        { arabic: 'ءَ مَ رَ', latin: 'A Ma Ra' },
        { arabic: 'حَ يَ ةَ', latin: 'Ha Ya Ta' },
      ],
      [
        { arabic: 'بَ يَ نَ', latin: 'Ba Ya Na' },
        { arabic: 'يَ سَ رَ', latin: 'Ya Sa Ra' },
        { arabic: 'ءَ ذَ نَ', latin: 'A Dza Na' },
      ],
      [
        { arabic: 'سَ ءَ لَ', latin: 'Sa A La' },
        { arabic: 'يَ قَ ظَ', latin: 'Ya Qa Zha' },
        { arabic: 'رَ ءَ فَ', latin: 'Ra A Fa' },
      ],
      [
        { arabic: 'يَ دَ عَ', latin: 'Ya Da ‘A' },
        { arabic: 'نَ بَ ةَ', latin: 'Na Ba Ta' },
        { arabic: 'ءَ خَ ذَ', latin: 'A Kha Dza' },
      ],
      [
        { arabic: 'وَ هَ ءَ يَ', latin: 'Wa Ha A Ya' },
        { arabic: 'تَ ةَ بَ يَ', latin: 'Ta Ta Ba Ya' },
      ],
    ]
  ),
  buildPage(
    20,
    '1B',
    'Tingkat 1B: Huruf Lanjutan & Tenggorokan (طَ - يَ)',
    'Evaluasi Tingkat 1B (طَ hingga يَ)',
    'Uji penguasaan seluruh huruf bagian kedua sebelum masuk ke rangkaian kata.',
    'Pastikan Ha (هَ) dan Ha (حَ), serta Ain (عَ) dan Hamzah (ءَ) terdengar jelas perbedaannya.',
    [
      [
        { arabic: 'طَ ظَ عَ غَ', latin: 'Tha Zha ‘A Gha' },
        { arabic: 'فَ قَ كَ لَ', latin: 'Fa Qa Ka La' },
      ],
      [
        { arabic: 'مَ نَ وَ هَ', latin: 'Ma Na Wa Ha' },
        { arabic: 'ءَ يَ ةَ', latin: 'A Ya Ta' },
      ],
      [
        { arabic: 'عَ مَ لَ', latin: '‘A Ma La' },
        { arabic: 'غَ فَ رَ', latin: 'Gha Fa Ra' },
        { arabic: 'وَ هَ بَ', latin: 'Wa Ha Ba' },
      ],
      [
        { arabic: 'قَ طَ عَ', latin: 'Qa Tha ‘A' },
        { arabic: 'ظَ هَ رَ', latin: 'Zha Ha Ra' },
        { arabic: 'كَ لَ مَ', latin: 'Ka La Ma' },
      ],
      [
        { arabic: 'يَ ذَ هَ', latin: 'Ya Dza Ha' },
        { arabic: 'ءَ مَ نَ', latin: 'A Ma Na' },
        { arabic: 'فَ هَ مَ', latin: 'Fa Ha Ma' },
      ],
      [
        { arabic: 'طَ عَ قَ كَ', latin: 'Tha ‘A Qa Ka' },
        { arabic: 'غَ ظَ وَ يَ', latin: 'Gha Zha Wa Ya' },
      ],
    ],
    true
  ),
  buildPage(
    21,
    '1C',
    'Tingkat 1C: Rangkaian Kata Fathah Terpisah',
    'Rangkaian 2 Huruf Fathah (Bagian 1)',
    'Gabungkan dua huruf berharakat Fathah dalam satu tarikan suara pendek.',
    'Jangan berhenti di tengah kata; alirkan dua bunyi secara berkesinambungan.',
    [
      [
        { arabic: 'اَ بَ', latin: 'A Ba' },
        { arabic: 'بَ تَ', latin: 'Ba Ta' },
        { arabic: 'جَ رَ', latin: 'Ja Ra' },
        { arabic: 'دَ مَ', latin: 'Da Ma' },
      ],
      [
        { arabic: 'يَ دَ', latin: 'Ya Da' },
        { arabic: 'فَ مَ', latin: 'Fa Ma' },
        { arabic: 'لَ كَ', latin: 'La Ka' },
        { arabic: 'مَ عَ', latin: 'Ma ‘A' },
      ],
      [
        { arabic: 'قَ دَ', latin: 'Qa Da' },
        { arabic: 'رَ بَ', latin: 'Ra Ba' },
        { arabic: 'شَ رَ', latin: 'Sya Ra' },
        { arabic: 'حَ قَ', latin: 'Ha Qa' },
      ],
      [
        { arabic: 'لَ نَ', latin: 'La Na' },
        { arabic: 'عَ نَ', latin: '‘A Na' },
        { arabic: 'بَ لَ', latin: 'Ba La' },
        { arabic: 'قَ لَ', latin: 'Qa La' },
      ],
      [
        { arabic: 'وَ دَ', latin: 'Wa Da' },
        { arabic: 'مَ نَ', latin: 'Ma Na' },
        { arabic: 'حَ مَ', latin: 'Ha Ma' },
        { arabic: 'سَ رَ', latin: 'Sa Ra' },
      ],
      [
        { arabic: 'رَ ضَ', latin: 'Ra Dha' },
        { arabic: 'ذَ لَ', latin: 'Dza La' },
        { arabic: 'زَ دَ', latin: 'Za Da' },
        { arabic: 'طَ بَ', latin: 'Tha Ba' },
      ],
    ]
  ),
  buildPage(
    22,
    '1C',
    'Tingkat 1C: Rangkaian Kata Fathah Terpisah',
    'Rangkaian 2 Huruf Fathah (Bagian 2)',
    'Latih kecepatan pengenalan mata terhadap variasi dua huruf acak.',
    'Pertahankan ketepatan makhraj meski tempo membaca sedikit lebih cepat.',
    [
      [
        { arabic: 'صَ فَ', latin: 'Sha Fa' },
        { arabic: 'ضَ عَ', latin: 'Dha ‘A' },
        { arabic: 'طَ عَ', latin: 'Tha ‘A' },
        { arabic: 'ظَ نَ', latin: 'Zha Na' },
      ],
      [
        { arabic: 'غَ ضَ', latin: 'Gha Dha' },
        { arabic: 'خَ شَ', latin: 'Kha Sya' },
        { arabic: 'زَ عَ', latin: 'Za ‘A' },
        { arabic: 'ذَ قَ', latin: 'Dza Qa' },
      ],
      [
        { arabic: 'هَ وَ', latin: 'Ha Wa' },
        { arabic: 'كَ يَ', latin: 'Ka Ya' },
        { arabic: 'ثَ مَ', latin: 'Tsa Ma' },
        { arabic: 'نَ حَ', latin: 'Na Ha' },
      ],
      [
        { arabic: 'عَ صَ', latin: '‘A Sha' },
        { arabic: 'قَ طَ', latin: 'Qa Tha' },
        { arabic: 'غَ ظَ', latin: 'Gha Zha' },
        { arabic: 'حَ ضَ', latin: 'Ha Dha' },
      ],
      [
        { arabic: 'شَ كَ', latin: 'Sya Ka' },
        { arabic: 'سَ خَ', latin: 'Sa Kha' },
        { arabic: 'تَ ظَ', latin: 'Ta Zha' },
        { arabic: 'فَ ذَ', latin: 'Fa Dza' },
      ],
      [
        { arabic: 'ءَ بَ', latin: 'A Ba' },
        { arabic: 'جَ ضَ', latin: 'Ja Dha' },
        { arabic: 'رَ غَ', latin: 'Ra Gha' },
        { arabic: 'طَ قَ', latin: 'Tha Qa' },
      ],
    ]
  ),
  buildPage(
    23,
    '1C',
    'Tingkat 1C: Rangkaian Kata Fathah Terpisah',
    'Latihan Ritme Pendek & Tegas',
    'Setiap huruf berharakat Fathah berdurasi sama (1 ketukan). Hindari suara mengayun.',
    'Putuskan suara dengan rapi pada huruf terakhir.',
    [
      [
        { arabic: 'كَ تَ بَ', latin: 'Ka Ta Ba' },
        { arabic: 'قَ رَ اَ', latin: 'Qa Ra A' },
        { arabic: 'جَ لَ سَ', latin: 'Ja La Sa' },
      ],
      [
        { arabic: 'ذَ هَ بَ', latin: 'Dza Ha Ba' },
        { arabic: 'خَ رَ جَ', latin: 'Kha Ra Ja' },
        { arabic: 'دَ خَ لَ', latin: 'Da Kha La' },
      ],
      [
        { arabic: 'رَ جَ عَ', latin: 'Ra Ja ‘A' },
        { arabic: 'فَ تَ حَ', latin: 'Fa Ta Ha' },
        { arabic: 'نَ صَ رَ', latin: 'Na Sha Ra' },
      ],
      [
        { arabic: 'سَ كَ نَ', latin: 'Sa Ka Na' },
        { arabic: 'بَ عَ ثَ', latin: 'Ba ‘A Tsa' },
        { arabic: 'حَ ضَ رَ', latin: 'Ha Dha Ra' },
      ],
      [
        { arabic: 'مَ سَ كَ', latin: 'Ma Sa Ka' },
        { arabic: 'قَ عَ دَ', latin: 'Qa ‘A Da' },
        { arabic: 'وَ قَ فَ', latin: 'Wa Qa Fa' },
      ],
      [
        { arabic: 'صَ نَ عَ', latin: 'Sha Na ‘A' },
        { arabic: 'خَ تَ مَ', latin: 'Kha Ta Ma' },
        { arabic: 'لَ بَ ثَ', latin: 'La Ba Tsa' },
      ],
    ]
  ),
  buildPage(
    24,
    '1C',
    'Tingkat 1C: Rangkaian Kata Fathah Terpisah',
    'Rangkaian 3 Huruf Fathah Lengkap',
    'Bacalah satu kelompok tiga huruf sebagai satu kesatuan kata.',
    'Perhatikan perubahan bentuk huruf tebal dan tipis dalam satu kata.',
    [
      [
        { arabic: 'خَ لَ قَ', latin: 'Kha La Qa' },
        { arabic: 'صَ دَ قَ', latin: 'Sha Da Qa' },
        { arabic: 'غَ فَ رَ', latin: 'Gha Fa Ra' },
      ],
      [
        { arabic: 'عَ بَ دَ', latin: '‘A Ba Da' },
        { arabic: 'سَ جَ دَ', latin: 'Sa Ja Da' },
        { arabic: 'شَ كَ رَ', latin: 'Sya Ka Ra' },
      ],
      [
        { arabic: 'رَ زَ قَ', latin: 'Ra Za Qa' },
        { arabic: 'وَ هَ بَ', latin: 'Wa Ha Ba' },
        { arabic: 'عَ لَ مَ', latin: '‘A La Ma' },
      ],
      [
        { arabic: 'فَ عَ لَ', latin: 'Fa ‘A La' },
        { arabic: 'جَ عَ لَ', latin: 'Ja ‘A La' },
        { arabic: 'حَ كَ مَ', latin: 'Ha Ka Ma' },
      ],
      [
        { arabic: 'بَ رَ زَ', latin: 'Ba Ra Za' },
        { arabic: 'نَ زَ لَ', latin: 'Na Za La' },
        { arabic: 'كَ سَ بَ', latin: 'Ka Sa Ba' },
      ],
      [
        { arabic: 'قَ بَ لَ', latin: 'Qa Ba La' },
        { arabic: 'شَ رَ عَ', latin: 'Sya Ra ‘A' },
        { arabic: 'طَ بَ عَ', latin: 'Tha Ba ‘A' },
      ],
    ]
  ),
  buildPage(
    25,
    '1C',
    'Tingkat 1C: Rangkaian Kata Fathah Terpisah',
    'Rangkaian Kata dengan Huruf Mirip Bunyi',
    'Latih ketelitian agar tidak terpeleset pada huruf-huruf yang berdekatan makhrajnya.',
    'Bedakan jelas: سَ/صَ, تَ/طَ, دَ/ضَ, ذَ/زَ/ظَ.',
    [
      [
        { arabic: 'صَ بَ رَ', latin: 'Sha Ba Ra' },
        { arabic: 'سَ اَ لَ', latin: 'Sa A La' },
        { arabic: 'ضَ رَ بَ', latin: 'Dha Ra Ba' },
      ],
      [
        { arabic: 'طَ لَ بَ', latin: 'Tha La Ba' },
        { arabic: 'تَ رَ كَ', latin: 'Ta Ra Ka' },
        { arabic: 'ظَ لَ مَ', latin: 'Zha La Ma' },
      ],
      [
        { arabic: 'ذَ كَ رَ', latin: 'Dza Ka Ra' },
        { arabic: 'زَ رَ عَ', latin: 'Za Ra ‘A' },
        { arabic: 'ثَ بَ تَ', latin: 'Tsa Ba Ta' },
      ],
      [
        { arabic: 'صَ رَ فَ', latin: 'Sha Ra Fa' },
        { arabic: 'سَ رَ قَ', latin: 'Sa Ra Qa' },
        { arabic: 'شَ رَ حَ', latin: 'Sya Ra Ha' },
      ],
      [
        { arabic: 'طَ رَ دَ', latin: 'Tha Ra Da' },
        { arabic: 'تَ بَ عَ', latin: 'Ta Ba ‘A' },
        { arabic: 'ضَ جَ عَ', latin: 'Dha Ja ‘A' },
      ],
      [
        { arabic: 'ظَ فَرَ', latin: 'Zha Fa Ra' },
        { arabic: 'زَ عَ مَ', latin: 'Za ‘A Ma' },
        { arabic: 'ذَ بَ حَ', latin: 'Dza Ba Ha' },
      ],
    ]
  ),
  buildPage(
    26,
    '1C',
    'Tingkat 1C: Rangkaian Kata Fathah Terpisah',
    'Rangkaian 3 Huruf Tenggorokan & Bibir',
    'Fokus pada artikulasi tenggorokan (ح خ ع غ هـ ء) dan bibir (ب م و ف).',
    'Pastikan huruf حَ dan هَ tidak tertukar.',
    [
      [
        { arabic: 'حَ مَ دَ', latin: 'Ha Ma Da' },
        { arabic: 'هَ دَ يَ', latin: 'Ha Da Ya' },
        { arabic: 'عَ هَ دَ', latin: '‘A Ha Da' },
      ],
      [
        { arabic: 'فَ هَ مَ', latin: 'Fa Ha Ma' },
        { arabic: 'وَ حَ دَ', latin: 'Wa Ha Da' },
        { arabic: 'غَ مَ رَ', latin: 'Gha Ma Ra' },
      ],
      [
        { arabic: 'بَ لَ غَ', latin: 'Ba La Gha' },
        { arabic: 'مَ دَ حَ', latin: 'Ma Da Ha' },
        { arabic: 'ءَ مَ نَ', latin: 'A Ma Na' },
      ],
      [
        { arabic: 'خَ شَ عَ', latin: 'Kha Sya ‘A' },
        { arabic: 'عَ مَ رَ', latin: '‘A Ma Ra' },
        { arabic: 'هَ لَ كَ', latin: 'Ha La Ka' },
      ],
      [
        { arabic: 'فَ تَ نَ', latin: 'Fa Ta Na' },
        { arabic: 'وَ عَ ظَ', latin: 'Wa ‘A Zha' },
        { arabic: 'مَ نَ حَ', latin: 'Ma Na Ha' },
      ],
      [
        { arabic: 'غَ شَ يَ', latin: 'Gha Sya Ya' },
        { arabic: 'حَ فَ ظَ', latin: 'Ha Fa Zha' },
        { arabic: 'ءَ خَ ذَ', latin: 'A Kha Dza' },
      ],
    ]
  ),
  buildPage(
    27,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Mengenal Perubahan Bentuk Huruf Awal Sambung',
    'Lihat bagaimana huruf tunggal berubah saat disambung di awal kata.',
    'Perhatikan letak titik huruf tetap sama meski bentuk badannya memendek.',
    [
      [
        { arabic: 'بَ تَ ← بَتَ', latin: 'Ba Ta' },
        { arabic: 'تَ ثَ ← تَثَ', latin: 'Ta Tsa' },
        { arabic: 'نَ بَ ← نَبَ', latin: 'Na Ba' },
      ],
      [
        { arabic: 'جَ حَ ← جَحَ', latin: 'Ja Ha' },
        { arabic: 'سَ شَ ← سَشَ', latin: 'Sa Sya' },
        { arabic: 'صَ ضَ ← صَضَ', latin: 'Sha Dha' },
      ],
      [
        { arabic: 'فَ قَ ← فَقَ', latin: 'Fa Qa' },
        { arabic: 'كَ لَ ← كَلَ', latin: 'Ka La' },
        { arabic: 'مَ نَ ← مَنَ', latin: 'Ma Na' },
      ],
      [
        { arabic: 'عَ غَ ← عَغَ', latin: '‘A Gha' },
        { arabic: 'هَ مَ ← هَمَ', latin: 'Ha Ma' },
        { arabic: 'يَ دَ ← يَدَ', latin: 'Ya Da' },
      ],
      [
        { arabic: 'طَ بَ ← طَبَ', latin: 'Tha Ba' },
        { arabic: 'خَ تَ ← خَتَ', latin: 'Kha Ta' },
        { arabic: 'قَ لَ ← قَلَ', latin: 'Qa La' },
      ],
      [
        { arabic: 'شَ رَ ← شَرَ', latin: 'Sya Ra' },
        { arabic: 'ضَ عَ ← ضَعَ', latin: 'Dha ‘A' },
        { arabic: 'غَ فَ ← غَفَ', latin: 'Gha Fa' },
      ],
    ]
  ),
  buildPage(
    28,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Latihan Awal Kata Bersambung Sederhana',
    'Bacalah kata bersambung 2 hingga 3 huruf berikut dengan tetap pendek dan tegas.',
    'Ingat: semua masih berharakat Fathah pendek.',
    [
      [
        { arabic: 'كَتَبَ', latin: 'Ka Ta Ba' },
        { arabic: 'فَتَحَ', latin: 'Fa Ta Ha' },
        { arabic: 'نَصَرَ', latin: 'Na Sha Ra' },
        { arabic: 'خَلَقَ', latin: 'Kha La Qa' },
      ],
      [
        { arabic: 'جَعَلَ', latin: 'Ja ‘A La' },
        { arabic: 'جَلَسَ', latin: 'Ja La Sa' },
        { arabic: 'سَجَدَ', latin: 'Sa Ja Da' },
        { arabic: 'شَكَرَ', latin: 'Sya Ka Ra' },
      ],
      [
        { arabic: 'صَدَقَ', latin: 'Sha Da Qa' },
        { arabic: 'غَفَرَ', latin: 'Gha Fa Ra' },
        { arabic: 'بَلَغَ', latin: 'Ba La Gha' },
        { arabic: 'طَلَبَ', latin: 'Tha La Ba' },
      ],
      [
        { arabic: 'رَفَعَ', latin: 'Ra Fa ‘A' },
        { arabic: 'عَبَدَ', latin: '‘A Ba Da' },
        { arabic: 'حَفَظَ', latin: 'Ha Fa Zha' },
        { arabic: 'ظَلَمَ', latin: 'Zha La Ma' },
      ],
      [
        { arabic: 'سَمَعَ', latin: 'Sa Ma ‘A' },
        { arabic: 'ضَرَبَ', latin: 'Dha Ra Ba' },
        { arabic: 'قَتَلَ', latin: 'Qa Ta La' },
        { arabic: 'ذَهَبَ', latin: 'Dza Ha Ba' },
      ],
      [
        { arabic: 'كَسَبَ', latin: 'Ka Sa Ba' },
        { arabic: 'فَعَلَ', latin: 'Fa ‘A La' },
        { arabic: 'نَفَعَ', latin: 'Na Fa ‘A' },
        { arabic: 'حَمَدَ', latin: 'Ha Ma Da' },
      ],
    ]
  ),
  buildPage(
    29,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Pemantapan 28 Huruf Hijaiyah Lengkap',
    'Ulangi seluruh huruf hijaiyah dari Alif hingga Ya secara berurutan dan acak.',
    'Pastikan semua makhraj huruf terdengar tepat tanpa tertukar.',
    [
      [
        { arabic: 'اَ بَ تَ ثَ جَ حَ خَ', latin: 'A Ba Ta Tsa Ja Ha Kha' },
        { arabic: 'دَ ذَ رَ زَ سَ شَ صَ', latin: 'Da Dza Ra Za Sa Sya Sha' },
      ],
      [
        { arabic: 'ضَ طَ ظَ عَ غَ فَ قَ', latin: 'Dha Tha Zha ‘A Gha Fa Qa' },
        { arabic: 'كَ لَ مَ نَ وَ هَ ءَ يَ', latin: 'Ka La Ma Na Wa Ha A Ya' },
      ],
      [
        { arabic: 'قَرَاَ', latin: 'Qa Ra A' },
        { arabic: 'ذَهَبَ', latin: 'Dza Ha Ba' },
        { arabic: 'صَبَرَ', latin: 'Sha Ba Ra' },
      ],
      [
        { arabic: 'يَ هَ وَ نَ مَ لَ كَ', latin: 'Ya Ha Wa Na Ma La Ka' },
        { arabic: 'قَ فَ غَ عَ ظَ طَ ضَ', latin: 'Qa Fa Gha ‘A Zha Tha Dha' },
      ],
      [
        { arabic: 'صَ شَ سَ زَ رَ ذَ دَ', latin: 'Sha Sya Sa Za Ra Dza Da' },
        { arabic: 'خَ حَ جَ ثَ تَ بَ اَ', latin: 'Kha Ha Ja Tsa Ta Ba A' },
      ],
      [
        { arabic: 'حَصَدَ', latin: 'Ha Sha Da' },
        { arabic: 'وَجَدَ', latin: 'Wa Ja Da' },
        { arabic: 'نَظَرَ', latin: 'Na Zha Ra' },
      ],
    ]
  ),
  buildPage(
    30,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Evaluasi Paruh Tingkat 1D (EBTA Awal Jilid 1)',
    'Uji kemampuan membaca huruf sambung dan terpisah dengan suara pendek, tegas, dan makhraj benar.',
    'Lanjutkan ke halaman 31–38 untuk memperbanyak latihan membaca kata Fathah.',
    [
      [
        { arabic: 'خَشَعَ', latin: 'Kha Sya ‘A' },
        { arabic: 'صَلَحَ', latin: 'Sha La Ha' },
        { arabic: 'ظَهَرَ', latin: 'Zha Ha Ra' },
        { arabic: 'غَلَبَ', latin: 'Gha La Ba' },
      ],
      [
        { arabic: 'فَقَدَ', latin: 'Fa Qa Da' },
        { arabic: 'شَرَحَ', latin: 'Sya Ra Ha' },
        { arabic: 'ذَكَرَ', latin: 'Dza Ka Ra' },
        { arabic: 'نَظَرَ', latin: 'Na Zha Ra' },
      ],
      [
        { arabic: 'ضَرَبَ وَ قَتَلَ', latin: 'Dha Ra Ba Wa Qa Ta La' },
        { arabic: 'حَمَدَ وَ شَكَرَ', latin: 'Ha Ma Da Wa Sya Ka Ra' },
      ],
      [
        { arabic: 'سَبَقَ', latin: 'Sa Ba Qa' },
        { arabic: 'طَبَعَ', latin: 'Tha Ba ‘A' },
        { arabic: 'عَقَلَ', latin: '‘A Qa La' },
        { arabic: 'قَبَضَ', latin: 'Qa Ba Dha' },
      ],
      [
        { arabic: 'جَمَعَ', latin: 'Ja Ma ‘A' },
        { arabic: 'نَبَتَ', latin: 'Na Ba Ta' },
        { arabic: 'خَتَمَ', latin: 'Kha Ta Ma' },
        { arabic: 'بَسَطَ', latin: 'Ba Sa Tha' },
      ],
      [
        { arabic: 'دَخَلَ وَ خَرَجَ', latin: 'Da Kha La Wa Kha Ra Ja' },
        { arabic: 'فَتَحَ وَ نَصَرَ', latin: 'Fa Ta Ha Wa Na Sha Ra' },
      ],
    ],
    true
  ),
  buildPage(
    31,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Latihan Kata Bersambung Huruf Tidak Menyambung (ا د ذ ر ز و)',
    'Kenali kata bersambung yang di dalamnya ada huruf terputus di tengah (ا د ذ ر ز و).',
    'Meski putus di tengah, bacalah kata tetap sebagai satu kesatuan tanpa jeda panjang.',
    [
      [
        { arabic: 'دَرَسَ', latin: 'Da Ra Sa' },
        { arabic: 'ذَرَاَ', latin: 'Dza Ra A' },
        { arabic: 'رَزَقَ', latin: 'Ra Za Qa' },
        { arabic: 'زَرَعَ', latin: 'Za Ra ‘A' },
      ],
      [
        { arabic: 'وَرَدَ', latin: 'Wa Ra Da' },
        { arabic: 'وَزَنَ', latin: 'Wa Za Na' },
        { arabic: 'وَلَدَ', latin: 'Wa La Da' },
        { arabic: 'بَرَدَ', latin: 'Ba Ra Da' },
      ],
      [
        { arabic: 'نَذَرَ', latin: 'Na Dza Ra' },
        { arabic: 'عَذَرَ', latin: '‘A Dza Ra' },
        { arabic: 'بَذَلَ', latin: 'Ba Dza La' },
        { arabic: 'حَزَنَ', latin: 'Ha Za Na' },
      ],
      [
        { arabic: 'صَدَرَ', latin: 'Sha Da Ra' },
        { arabic: 'قَدَرَ', latin: 'Qa Da Ra' },
        { arabic: 'غَدَرَ', latin: 'Gha Da Ra' },
        { arabic: 'بَدَاَ', latin: 'Ba Da A' },
      ],
      [
        { arabic: 'زَهَدَ', latin: 'Za Ha Da' },
        { arabic: 'رَدَعَ', latin: 'Ra Da ‘A' },
        { arabic: 'وَهَنَ', latin: 'Wa Ha Na' },
        { arabic: 'جَزَمَ', latin: 'Ja Za Ma' },
      ],
      [
        { arabic: 'وَعَدَ وَ صَدَقَ', latin: 'Wa ‘A Da Wa Sha Da Qa' },
        { arabic: 'ذَكَرَ وَ شَكَرَ', latin: 'Dza Ka Ra Wa Sya Ka Ra' },
      ],
    ]
  ),
  buildPage(
    32,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Latihan Bentuk Huruf Tengah & Akhir Kata Fathah',
    'Perkuat kemampuan membaca huruf tengah yang berubah bentuk (ع ـعـ, هـ ـهـ, ك ـكـ).',
    'Jaga bunyi ع tetap bersih dari tenggorokan dan هـ lembut dari dada.',
    [
      [
        { arabic: 'قَعَدَ', latin: 'Qa ‘A Da' },
        { arabic: 'سَعَدَ', latin: 'Sa ‘A Da' },
        { arabic: 'بَعَثَ', latin: 'Ba ‘A Tsa' },
        { arabic: 'طَعَنَ', latin: 'Tha ‘A Na' },
      ],
      [
        { arabic: 'شَغَلَ', latin: 'Sya Gha La' },
        { arabic: 'رَغَبَ', latin: 'Ra Gha Ba' },
        { arabic: 'نَغَصَ', latin: 'Na Gha Sha' },
        { arabic: 'بَلَغَ', latin: 'Ba La Gha' },
      ],
      [
        { arabic: 'ذَهَبَ', latin: 'Dza Ha Ba' },
        { arabic: 'نَهَرَ', latin: 'Na Ha Ra' },
        { arabic: 'ظَهَرَ', latin: 'Zha Ha Ra' },
        { arabic: 'جَهَرَ', latin: 'Ja Ha Ra' },
      ],
      [
        { arabic: 'سَكَنَ', latin: 'Sa Ka Na' },
        { arabic: 'مَكَرَ', latin: 'Ma Ka Ra' },
        { arabic: 'شَكَرَ', latin: 'Sya Ka Ra' },
        { arabic: 'حَكَمَ', latin: 'Ha Ka Ma' },
      ],
      [
        { arabic: 'مَلَكَ', latin: 'Ma La Ka' },
        { arabic: 'هَلَكَ', latin: 'Ha La Ka' },
        { arabic: 'سَلَكَ', latin: 'Sa La Ka' },
        { arabic: 'تَرَكَ', latin: 'Ta Ra Ka' },
      ],
      [
        { arabic: 'مَنَعَ وَ دَفَعَ', latin: 'Ma Na ‘A Wa Da Fa ‘A' },
        { arabic: 'فَقَهَ وَ حَكَمَ', latin: 'Fa Qa Ha Wa Ha Ka Ma' },
      ],
    ]
  ),
  buildPage(
    33,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Latihan Kata Fathah dengan Huruf Tebal (Isti’la)',
    'Latih kelancaran membaca kata yang menggabungkan huruf tebal (خ ص ض غ ط ق ظ) dan tipis.',
    'Pertahankan ketebalan huruf Isti’la tanpa memengaruhi huruf tipis di sebelahnya.',
    [
      [
        { arabic: 'خَلَصَ', latin: 'Kha La Sha' },
        { arabic: 'صَغَرَ', latin: 'Sha Gha Ra' },
        { arabic: 'ضَعَفَ', latin: 'Dha ‘A Fa' },
        { arabic: 'طَفَقَ', latin: 'Tha Fa Qa' },
      ],
      [
        { arabic: 'قَطَعَ', latin: 'Qa Tha ‘A' },
        { arabic: 'ظَفَرَ', latin: 'Zha Fa Ra' },
        { arabic: 'غَضَبَ', latin: 'Gha Dha Ba' },
        { arabic: 'خَطَبَ', latin: 'Kha Tha Ba' },
      ],
      [
        { arabic: 'صَدَقَ', latin: 'Sha Da Qa' },
        { arabic: 'قَبَضَ', latin: 'Qa Ba Dha' },
        { arabic: 'بَسَطَ', latin: 'Ba Sa Tha' },
        { arabic: 'نَقَضَ', latin: 'Na Qa Dha' },
      ],
      [
        { arabic: 'حَصَلَ', latin: 'Ha Sha La' },
        { arabic: 'فَصَلَ', latin: 'Fa Sha La' },
        { arabic: 'قَصَدَ', latin: 'Qa Sha Da' },
        { arabic: 'وَعَظَ', latin: 'Wa ‘A Zha' },
      ],
      [
        { arabic: 'طَرَحَ', latin: 'Tha Ra Ha' },
        { arabic: 'خَضَعَ', latin: 'Kha Dha ‘A' },
        { arabic: 'غَلَظَ', latin: 'Gha La Zha' },
        { arabic: 'صَعَدَ', latin: 'Sha ‘A Da' },
      ],
      [
        { arabic: 'طَلَبَ وَ صَبَرَ', latin: 'Tha La Ba Wa Sha Ba Ra' },
        { arabic: 'قَرَاَ وَ حَفَظَ', latin: 'Qa Ra A Wa Ha Fa Zha' },
      ],
    ]
  ),
  buildPage(
    34,
    '1D',
    'Tingkat 1D: Transisi Sambung & Latihan Kata Fathah Intensif',
    'Latihan Membaca Kalimat Pendek Fathah 2–3 Kata',
    'Latih mata dan lisan mengalirkan beberapa kata bersambung dalam satu baris secara lancar.',
    'Jangan memanjangkan huruf akhir pada setiap kata.',
    [
      [
        { arabic: 'كَتَبَ قَلَمَ', latin: 'Ka Ta Ba Qa La Ma' },
        { arabic: 'جَلَسَ وَ قَرَاَ', latin: 'Ja La Sa Wa Qa Ra A' },
      ],
      [
        { arabic: 'ذَهَبَ وَ رَجَعَ', latin: 'Dza Ha Ba Wa Ra Ja ‘A' },
        { arabic: 'فَتَحَ وَ دَخَلَ', latin: 'Fa Ta Ha Wa Da Kha La' },
      ],
      [
        { arabic: 'عَبَدَ رَبَّهُ', latin: '‘A Ba Da Rab-ba-hu', note: 'Fokus awal kata' },
        { arabic: 'خَلَقَ فَسَوَّى', latin: 'Kha La Qa Fa Saw-waa' },
      ],
      [
        { arabic: 'نَظَرَ فَعَرَفَ', latin: 'Na Zha Ra Fa ‘A Ra Fa' },
        { arabic: 'سَمَعَ فَفَهَمَ', latin: 'Sa Ma ‘A Fa Fa Ha Ma' },
      ],
      [
        { arabic: 'عَمَلَ فَصَلَحَ', latin: '‘A Ma La Fa Sha La Ha' },
        { arabic: 'حَفَظَ فَشَكَرَ', latin: 'Ha Fa Zha Fa Sya Ka Ra' },
      ],
      [
        { arabic: 'نَصَرَ اللّٰهَ وَ صَدَقَ', latin: 'Na Sha Ra — Wa Sha Da Qa' },
        { arabic: 'خَرَجَ فَوَجَدَ وَ رَزَقَ', latin: 'Kha Ra Ja Fa Wa Ja Da Wa Ra Za Qa' },
      ],
    ]
  ),
  buildPage(
    35,
    '1E',
    'Tingkat 1E: Pemantapan Intensif & Pra-Ujian Jilid 1',
    'Latihan Kecepatan Pengenalan Huruf Acak Bersambung',
    'Bacalah baris demi baris kata 3–4 huruf Fathah tanpa terputus atau mengulang.',
    'Pastikan kecepatan bacaan seimbang dengan kejelasan makhraj.',
    [
      [
        { arabic: 'وَجَعَلَ', latin: 'Wa Ja ‘A La' },
        { arabic: 'فَخَلَقَ', latin: 'Fa Kha La Qa' },
        { arabic: 'وَرَفَعَ', latin: 'Wa Ra Fa ‘A' },
        { arabic: 'فَنَظَرَ', latin: 'Fa Na Zha Ra' },
      ],
      [
        { arabic: 'وَكَتَبَ', latin: 'Wa Ka Ta Ba' },
        { arabic: 'فَسَجَدَ', latin: 'Fa Sa Ja Da' },
        { arabic: 'وَعَبَدَ', latin: 'Wa ‘A Ba Da' },
        { arabic: 'فَحَمَدَ', latin: 'Fa Ha Ma Da' },
      ],
      [
        { arabic: 'وَغَفَرَ', latin: 'Wa Gha Fa Ra' },
        { arabic: 'فَشَكَرَ', latin: 'Fa Sya Ka Ra' },
        { arabic: 'وَبَلَغَ', latin: 'Wa Ba La Gha' },
        { arabic: 'فَصَبَرَ', latin: 'Fa Sha Ba Ra' },
      ],
      [
        { arabic: 'وَحَفَظَ', latin: 'Wa Ha Fa Zha' },
        { arabic: 'فَسَلَمَ', latin: 'Fa Sa La Ma' },
        { arabic: 'وَذَكَرَ', latin: 'Wa Dza Ka Ra' },
        { arabic: 'فَرَزَقَ', latin: 'Fa Ra Za Qa' },
      ],
      [
        { arabic: 'وَقَبَلَ', latin: 'Wa Qa Ba La' },
        { arabic: 'فَسَكَنَ', latin: 'Fa Sa Ka Na' },
        { arabic: 'وَطَلَبَ', latin: 'Wa Tha La Ba' },
        { arabic: 'فَوَجَدَ', latin: 'Fa Wa Ja Da' },
      ],
      [
        { arabic: 'وَنَزَلَ', latin: 'Wa Na Za La' },
        { arabic: 'فَخَرَجَ', latin: 'Fa Kha Ra Ja' },
        { arabic: 'وَدَخَلَ', latin: 'Wa Da Kha La' },
        { arabic: 'فَرَجَعَ', latin: 'Fa Ra Ja ‘A' },
      ],
    ]
  ),
  buildPage(
    36,
    '1E',
    'Tingkat 1E: Pemantapan Intensif & Pra-Ujian Jilid 1',
    'Latihan Pembeda Makhraj Mirip dalam Kata Lengkap',
    'Bandingkan dua kata yang mirip bunyi agar lisan semakin terlatih sebelum ujian.',
    'Perhatikan baik-baik perbedaan antara س/ص, ح/هـ/خ, ق/ك, د/ض, ذ/ز/ظ.',
    [
      [
        { arabic: 'سَبَقَ ≠ صَبَرَ', latin: 'Sa Ba Qa ≠ Sha Ba Ra' },
        { arabic: 'حَسَنَ ≠ هَدَمَ', latin: 'Ha Sa Na ≠ Ha Da Ma' },
      ],
      [
        { arabic: 'قَدَرَ ≠ كَتَبَ', latin: 'Qa Da Ra ≠ Ka Ta Ba' },
        { arabic: 'دَخَلَ ≠ ضَرَبَ', latin: 'Da Kha La ≠ Dha Ra Ba' },
      ],
      [
        { arabic: 'ذَهَبَ ≠ زَرَعَ ≠ ظَهَرَ', latin: 'Dza Ha Ba ≠ Za Ra ‘A ≠ Zha Ha Ra' },
        { arabic: 'تَرَكَ ≠ طَلَبَ', latin: 'Ta Ra Ka ≠ Tha La Ba' },
      ],
      [
        { arabic: 'أَمَرَ ≠ عَمَلَ', latin: 'A Ma Ra ≠ ‘A Ma La' },
        { arabic: 'خَلَقَ ≠ غَلَبَ', latin: 'Kha La Qa ≠ Gha La Ba' },
      ],
      [
        { arabic: 'ثَبَتَ ≠ سَكَتَ ≠ شَكَرَ', latin: 'Tsa Ba Ta ≠ Sa Ka Ta ≠ Sya Ka Ra' },
        { arabic: 'فَصَلَ ≠ نَصَرَ', latin: 'Fa Sha La ≠ Na Sha Ra' },
      ],
      [
        { arabic: 'رَحَمَ ≠ جَمَعَ ≠ سَمَعَ', latin: 'Ra Ha Ma ≠ Ja Ma ‘A ≠ Sa Ma ‘A' },
        { arabic: 'وَعَدَ ≠ عَبَدَ', latin: 'Wa ‘A Da ≠ ‘A Ba Da' },
      ],
    ]
  ),
  buildPage(
    37,
    '1E',
    'Tingkat 1E: Pemantapan Intensif & Pra-Ujian Jilid 1',
    'Latihan Membaca Rangkaian Panjang Fathah Lancar',
    'Latihan daya tahan membaca deretan kata Fathah secara langsung dan bertenaga.',
    'Baca setiap huruf berketukan sama tanpa terputus-putus.',
    [
      [
        { arabic: 'خَلَقَ فَقَدَرَ فَيَسَرَ', latin: 'Kha La Qa Fa Qa Da Ra Fa Ya Sa Ra' },
      ],
      [
        { arabic: 'قَرَاَ وَ كَتَبَ وَ حَفَظَ', latin: 'Qa Ra A Wa Ka Ta Ba Wa Ha Fa Zha' },
      ],
      [
        { arabic: 'ذَكَرَ رَبَّ وَ شَكَرَ نَعَمَ', latin: 'Dza Ka Ra Rab-ba Wa Sya Ka Ra Na ‘A Ma' },
      ],
      [
        { arabic: 'دَخَلَ جَمَعَ فَطَلَبَ وَ صَبَرَ', latin: 'Da Kha La Ja Ma ‘A Fa Tha La Ba Wa Sha Ba Ra' },
      ],
      [
        { arabic: 'نَظَرَ فَعَرَفَ فَسَجَدَ وَ حَمَدَ', latin: 'Na Zha Ra Fa ‘A Ra Fa Fa Sa Ja Da Wa Ha Ma Da' },
      ],
      [
        { arabic: 'بَسَطَ وَ رَزَقَ وَ غَفَرَ وَ رَحَمَ', latin: 'Ba Sa Tha Wa Ra Za Qa Wa Gha Fa Ra Wa Ra Ha Ma' },
      ],
    ]
  ),
  buildPage(
    38,
    '1E',
    'Tingkat 1E: Pemantapan Intensif & Pra-Ujian Jilid 1',
    'Simulasi Pra-Ujian Akhir (EBTA Jilid 1)',
    'Uji kesiapan penuh sebelum mengikuti 2 halaman Ujian Naik Level (Hal 39–40).',
    'Jika seluruh baris ini lancar tanpa salah makhraj, lanjutkan ke Ujian Naik Level.',
    [
      [
        { arabic: 'جَشَصَ', latin: 'Ja Sya Sha' },
        { arabic: 'ضَطَظَ', latin: 'Dha Tha Zha' },
        { arabic: 'عَغَفَ', latin: '‘A Gha Fa' },
        { arabic: 'قَكَلَ', latin: 'Qa Ka La' },
      ],
      [
        { arabic: 'مَنَوَ', latin: 'Ma Na Wa' },
        { arabic: 'هَءَيَ', latin: 'Ha A Ya' },
        { arabic: 'ثَذَزَ', latin: 'Tsa Dza Za' },
        { arabic: 'حَخَغَ', latin: 'Ha Kha Gha' },
      ],
      [
        { arabic: 'صَدَقَ وَعَدَ', latin: 'Sha Da Qa Wa ‘A Da' },
        { arabic: 'فَتَحَ فَدَخَلَ', latin: 'Fa Ta Ha Fa Da Kha La' },
      ],
      [
        { arabic: 'بَلَغَ رَسَلَ', latin: 'Ba La Gha Ra Sa La' },
        { arabic: 'طَلَبَ عَمَلَ', latin: 'Tha La Ba ‘A Ma La' },
      ],
      [
        { arabic: 'ظَهَرَ حَقَ وَ بَطَلَ', latin: 'Zha Ha Ra Ha Qa Wa Ba Tha La' },
        { arabic: 'أَمَرَ فَعَدَلَ وَ صَلَحَ', latin: 'A Ma Ra Fa ‘A Da La Wa Sha La Ha' },
      ],
      [
        { arabic: 'خَشَعَ قَلَبَ وَ ذَكَرَ', latin: 'Kha Sya ‘A Qa La Ba Wa Dza Ka Ra' },
        { arabic: 'غَفَرَ ذَنَبَ وَ رَحَمَ', latin: 'Gha Fa Ra Dza Na Ba Wa Ra Ha Ma' },
      ],
    ],
    true
  ),
  buildPage(
    39,
    '1U',
    'Ujian Naik Level: Jilid 1 → Jilid 2',
    'Ujian Naik Level Bagian 1: Ketepatan Makhraj 28 Huruf',
    'Bacalah seluruh pasangan huruf dan kelompok pembanding di bawah ini dengan suara pendek, tegas, dan makhraj yang jelas berbeda.',
    'Bagian 1 dari 2 halaman Ujian Naik Level. Pastikan tidak tertukar antara ح/هـ/خ, ث/س/ش/ص, ت/ط, د/ض, ذ/ز/ظ, dan ق/ك.',
    [
      [
        { arabic: 'اَ — عَ', latin: 'A — ‘A', note: 'Alif vs Ain' },
        { arabic: 'حَ — هَ — خَ', latin: 'Ha — Ha — Kha', note: 'Tengah vs Pangkal vs Atas' },
        { arabic: 'قَ — كَ', latin: 'Qa — Ka', note: 'Pangkal lidah dalam vs depan' },
      ],
      [
        { arabic: 'تَ — طَ', latin: 'Ta — Tha', note: 'Tipis vs Tebal' },
        { arabic: 'دَ — ضَ', latin: 'Da — Dha', note: 'Ujung vs Sisi lidah' },
        { arabic: 'ثَ — سَ — شَ — صَ', latin: 'Tsa — Sa — Sya — Sha', note: '4 desis berbeda' },
      ],
      [
        { arabic: 'ذَ — زَ — ظَ', latin: 'Dza — Za — Zha', note: 'Lembut vs Desis vs Tebal' },
        { arabic: 'غَ — خَ — فَ — وَ', latin: 'Gha — Kha — Fa — Wa', note: 'Tenggorokan & bibir' },
      ],
      [
        { arabic: 'عَ — حَ — هَ — ءَ', latin: '‘A — Ha — Ha — A', note: 'Empat huruf tenggorokan' },
        { arabic: 'بَ — مَ — فَ — وَ', latin: 'Ba — Ma — Fa — Wa', note: 'Empat huruf bibir' },
      ],
      [
        { arabic: 'صَ — ضَ — طَ — ظَ', latin: 'Sha — Dha — Tha — Zha', note: 'Huruf tebal (Ithbaq)' },
        { arabic: 'جَ — شَ — يَ', latin: 'Ja — Sya — Ya', note: 'Tengah lidah' },
      ],
      [
        { arabic: 'اَ بَ تَ ثَ جَ حَ خَ دَ ذَ رَ زَ سَ شَ صَ', latin: 'A Ba Ta Tsa Ja Ha Kha Da Dza Ra Za Sa Sya Sha' },
        { arabic: 'ضَ طَ ظَ عَ غَ فَ قَ كَ لَ مَ نَ وَ هَ ءَ يَ', latin: 'Dha Tha Zha ‘A Gha Fa Qa Ka La Ma Na Wa Ha A Ya' },
      ],
    ],
    true,
    true,
    1
  ),
  buildPage(
    40,
    '1U',
    'Ujian Naik Level: Jilid 1 → Jilid 2',
    'Ujian Naik Level Bagian 2: Kelancaran Rangkaian Kata Fathah',
    'Ujian akhir penentu naik ke Jilid 2: baca langsung seluruh rangkaian kata Fathah tanpa mengeja atau memanjangkan harakat.',
    'Rekam bacaan Anda lalu kirim ke Guru/Pengampu untuk mendapatkan keputusan Lulus naik ke Jilid 2.',
    [
      [
        { arabic: 'عَبَدَ رَبَّ', latin: '‘A Ba Da — Ra Ba', note: 'Mantap 1 ketukan' },
        { arabic: 'صَدَقَ وَعَدَ', latin: 'Sha Da Qa — Wa ‘A Da' },
        { arabic: 'نَظَرَ فَعَرَفَ', latin: 'Na Zha Ra Fa ‘A Ra Fa' },
      ],
      [
        { arabic: 'خَلَقَ ذَرَاَ', latin: 'Kha La Qa — Dza Ra A' },
        { arabic: 'غَفَرَ رَحَمَ', latin: 'Gha Fa Ra — Ra Ha Ma' },
        { arabic: 'شَكَرَ صَبَرَ', latin: 'Sya Ka Ra — Sha Ba Ra' },
      ],
      [
        { arabic: 'فَتَحَ دَخَلَ', latin: 'Fa Ta Ha — Da Kha La' },
        { arabic: 'خَرَجَ رَجَعَ', latin: 'Kha Ra Ja — Ra Ja ‘A' },
        { arabic: 'بَسَطَ رَزَقَ', latin: 'Ba Sa Tha — Ra Za Qa' },
      ],
      [
        { arabic: 'ظَهَرَ حَقَ', latin: 'Zha Ha Ra — Ha Qa' },
        { arabic: 'ضَرَبَ طَلَبَ', latin: 'Dha Ra Ba — Tha La Ba' },
        { arabic: 'سَمَعَ فَهِمَ', latin: 'Sa Ma ‘A — Fa Hi Ma' },
      ],
      [
        { arabic: 'قَرَاَ كَتَبَ وَ حَفَظَ', latin: 'Qa Ra A Ka Ta Ba Wa Ha Fa Zha' },
        { arabic: 'جَمَعَ فَطَلَبَ وَ نَصَرَ', latin: 'Ja Ma ‘A Fa Tha La Ba Wa Na Sha Ra' },
      ],
      [
        { arabic: 'وَجَعَلَ فَسَلَمَ وَ حَمَدَ', latin: 'Wa Ja ‘A La Fa Sa La Ma Wa Ha Ma Da' },
        { arabic: 'فَخَلَقَ فَقَدَرَ وَ هَدَى', latin: 'Fa Kha La Qa Fa Qa Da Ra Wa Ha Da Ya' },
      ],
    ],
    true,
    true,
    2
  ),
];
