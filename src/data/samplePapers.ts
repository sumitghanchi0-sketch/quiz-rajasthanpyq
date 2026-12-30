import type { ExamPaper } from '../types/exam';
import { CET_2026_9KK_PAPER } from './cet2026_9kk';

export const SAMPLE_PAPERS: ExamPaper[] = [
  CET_2026_9KK_PAPER,
  {
    id: 'sample-rssb-cet-mock-1',
    title: 'RSSB CET Graduation Level — Full Mock Test 01',
    category: 'mock',
    board: 'RSSB',
    examName: 'CET Graduation Level',
    year: 2026,
    shiftOrDate: 'Practice Series • Paper I',
    durationMinutes: 30,
    hasOptionE: true,
    marking: {
      positiveMarks: 2,
      negativeMarkingEnabled: true,
      negativeMarks: 0.66,
      deletedBonusEnabled: true,
    },
    source: 'sample',
    questions: [
      {
        id: 'cet-m1-q1',
        subject: 'Rajasthan History & Culture',
        questionText:
          'निम्नलिखित में से <b>कालीबंगा सभ्यता</b> की खोज किसके द्वारा की गई थी?\n<i>Who among the following discovered the Kalibangan civilization?</i>',
        options: [
          'अमलानंद घोष / Amlanand Ghosh',
          'दयाराम साहनी / Dayaram Sahni',
          'आर.सी. अग्रवाल / R.C. Agarwal',
          'वी.एन. मिश्र / V.N. Mishra',
        ],
        correctIndex: 0,
        explanation:
          'कालीबंगा (हनुमानगढ़) की खोज 1952 में अमलानंद घोष ने की थी, तथा उत्खनन बी.बी. लाल व बी.के. थापर द्वारा किया गया।',
      },
      {
        id: 'cet-m1-q2',
        subject: 'Rajasthan Geography',
        questionText:
          '<u>सुमेलित कीजिए</u> (Match the following Rajasthan peaks with their districts):',
        matchTable: {
          leftHeader: 'सूची-I (पर्वत शिखर / Peak)',
          rightHeader: 'सूची-II (जिला / District)',
          rows: [
            { left: 'A. गुरु शिखर (Guru Shikhar)', right: '1. सिरोही (Sirohi)' },
            { left: 'B. जरगा (Jarga)', right: '2. उदयपुर (Udaipur)' },
            { left: 'C. रघुनाथगढ़ (Raghunathgarh)', right: '3. सीकर (Sikar)' },
            { left: 'D. तारागढ़ (Taragarh)', right: '4. अजमेर (Ajmer)' },
          ],
        },
        options: [
          'A-1, B-2, C-3, D-4',
          'A-2, B-1, C-4, D-3',
          'A-1, B-3, C-2, D-4',
          'A-4, B-2, C-3, D-1',
        ],
        correctIndex: 0,
        explanation:
          'गुरु शिखर (1722 मी.) सिरोही में, जरगा उदयपुर में, रघुनाथगढ़ (उत्तरी अरावली की सर्वोच्च चोटी) सीकर में तथा तारागढ़ अजमेर में स्थित है।',
      },
      {
        id: 'cet-m1-q3',
        subject: 'Rajasthan Polity',
        questionText:
          'राजस्थान में <b>पंचायती राज व्यवस्था</b> का उद्घाटन 2 अक्टूबर 1959 को किस जिले से हुआ था?\n<i>In which district was the Panchayati Raj system inaugurated in Rajasthan on 2 October 1959?</i>',
        options: [
          'जयपुर / Jaipur',
          'नागौर / Nagaur',
          'जोधपुर / Jodhpur',
          'बीकानेर / Bikaner',
        ],
        correctIndex: 1,
        explanation:
          'पंडित जवाहरलाल नेहरू द्वारा 2 अक्टूबर 1959 को नागौर के बगदरी गाँव से त्रि-स्तरीय पंचायती राज का शुभारंभ किया गया।',
      },
      {
        id: 'cet-m1-q4',
        subject: 'General Science',
        questionText:
          'राजस्थान का राज्य वृक्ष <b>खेजड़ी (Prosopis cineraria)</b> को राज्य वृक्ष कब घोषित किया गया?\n<i>When was Khejri declared the State Tree of Rajasthan?</i>',
        options: ['1981', '1983', '1985', '1978'],
        correctIndex: 1,
        explanation: '31 अक्टूबर 1983 को खेजड़ी को राजस्थान का राज्य वृक्ष घोषित किया गया।',
      },
      {
        id: 'cet-m1-q5',
        subject: 'Current Affairs (Deleted Demo)',
        questionText:
          '<b>[आधिकारिक कुंजी द्वारा विलोपित प्रश्न / Deleted Question Demo (*)]</b>\nनिम्नलिखित में से किस जिले का गठन 2023 से पूर्व किया गया था?',
        options: [
          'प्रतापगढ़ / Pratapgarh',
          'ब्यावर / Beawar',
          'डीग / Deeg',
          'सांचौर / Sanchore',
        ],
        correctIndex: -1,
        isDeleted: true,
        explanation:
          'यह प्रश्न आधिकारिक उत्तर कुंजी में (*) द्वारा विलोपित (Deleted) चिह्नित है। नियमानुसार सभी परीक्षार्थियों को बोनस अंक देय हैं।',
      },
    ],
  },
  {
    id: 'sample-rpsc-ras-mock-1',
    title: 'RPSC RAS Pre — General Knowledge & General Science Mock 01',
    category: 'mock',
    board: 'RPSC',
    examName: 'RAS Pre',
    year: 2026,
    shiftOrDate: 'GS Paper I • Bilingual',
    durationMinutes: 45,
    hasOptionE: true,
    marking: {
      positiveMarks: 2,
      negativeMarkingEnabled: true,
      negativeMarks: 0.66,
      deletedBonusEnabled: true,
    },
    source: 'sample',
    questions: [
      {
        id: 'ras-m1-q1',
        subject: 'Indian & Rajasthan Polity',
        questionText:
          'राजस्थान लोक सेवा आयोग (RPSC) के प्रथम अध्यक्ष कौन थे?\n<i>Who was the first Chairman of the Rajasthan Public Service Commission (RPSC)?</i>',
        options: [
          'एस.के. घोष / S.K. Ghosh',
          'एस.सी. त्रिपाठी / S.C. Tripathi',
          'डी.एस. तिवाड़ी / D.S. Tiwari',
          'एम.एम. वर्मा / M.M. Verma',
        ],
        correctIndex: 0,
        explanation:
          'RPSC की स्थापना 20 अगस्त 1949 को हुई थी और इसके प्रथम अध्यक्ष सर एस.के. घोष थे।',
      },
      {
        id: 'ras-m1-q2',
        subject: 'Rajasthan Art & Culture',
        questionText:
          '<u>सुमेलित कीजिए</u> — लोक देवता एवं उनके मुख्य पूजा स्थल (Match Folk Deities with their main shrines):',
        matchTable: {
          leftHeader: 'लोक देवता (Folk Deity)',
          rightHeader: 'मुख्य स्थल (Main Shrine)',
          rows: [
            { left: 'A. पाबूजी (Pabuji)', right: '1. कोलू गाँव, फलोदी' },
            { left: 'B. तेजाजी (Tejaji)', right: '2. खरनाल, नागौर' },
            { left: 'C. गोगाजी (Gogaji)', right: '3. ददरेवा, चूरू' },
            { left: 'D. रामदेवजी (Ramdevji)', right: '4. रुणेचा, जैसलमेर' },
          ],
        },
        options: [
          'A-1, B-2, C-3, D-4',
          'A-2, B-1, C-3, D-4',
          'A-1, B-3, C-2, D-4',
          'A-4, B-2, C-1, D-3',
        ],
        correctIndex: 0,
        explanation: 'पाबूजी (कोलू), तेजाजी (खरनाल), गोगाजी (ददरेवा) व रामदेवजी (रुणेचा/रामदेवरा)।',
      },
      {
        id: 'ras-m1-q3',
        subject: 'Rajasthan Economy',
        questionText:
          'राजस्थान में <b>रिफाइनरी एवं पेट्रोकेमिकल कॉम्प्लेक्स</b> किस स्थान पर स्थापित किया जा रहा है?\n<i>Where is the Rajasthan Refinery and Petrochemical Complex being established?</i>',
        options: [
          'पचपदरा (बालोतरा) / Pachpadra',
          'गुड़ामालानी (बाड़मेर) / Gudamalani',
          'सांचौर / Sanchore',
          'कोलायत (बीकानेर) / Kolayat',
        ],
        correctIndex: 0,
        explanation:
          'HPCL और राजस्थान सरकार का संयुक्त उपक्रम पचपदरा (बालोतरा) में स्थित है।',
      },
    ],
  },
  {
    id: 'sample-rssb-patwari-pyq-2021',
    title: 'RSSB Patwari 2021 — Official Shift 1 Paper',
    category: 'pyq',
    board: 'RSSB',
    examName: 'Patwari',
    year: 2021,
    shiftOrDate: '23 Oct 2021 • Shift I',
    durationMinutes: 60,
    hasOptionE: false,
    marking: {
      positiveMarks: 2,
      negativeMarkingEnabled: true,
      negativeMarks: 0.66,
      deletedBonusEnabled: true,
    },
    source: 'sample',
    questions: [
      {
        id: 'pat-2021-q1',
        subject: 'Rajasthan History',
        questionText:
          'अजमेर में <b>अढ़ाई दिन का झोंपड़ा</b> किसके द्वारा बनवाया गया था?\n<i>Who built the Adhai Din Ka Jhonpra in Ajmer?</i>',
        options: [
          'कुतुबुद्दीन ऐबक / Qutb-ud-din Aibak',
          'इल्तुतमिश / Iltutmish',
          'अलाउद्दीन खिलजी / Alauddin Khilji',
          'मोहम्मद गौरी / Muhammad Ghori',
        ],
        correctIndex: 0,
        explanation:
          'विग्रहराज चतुर्थ द्वारा निर्मित संस्कृत पाठशाला को तुड़वाकर कुतुबुद्दीन ऐबक ने अढ़ाई दिन का झोंपड़ा मस्जिद का निर्माण करवाया।',
      },
      {
        id: 'pat-2021-q2',
        subject: 'Rajasthan Geography',
        questionText:
          'राजस्थान की सबसे बड़ी खारे पानी की झील कौन-सी है?\n<i>Which is the largest saltwater lake in Rajasthan?</i>',
        options: [
          'डीडवाना / Didwana',
          'पचपदरा / Pachpadra',
          'सांभर / Sambhar',
          'लूणकरणसर / Lunkaransar',
        ],
        correctIndex: 2,
        explanation: 'सांभर झील (जयपुर-अजमेर-नागौर सीमा) भारत की सबसे बड़ी अंतःस्थलीय खारे पानी की झील है।',
      },
    ],
  },
  {
    id: 'sample-rpsc-ras-pyq-2023',
    title: 'RPSC RAS Pre 2023 — Official Question Paper',
    category: 'pyq',
    board: 'RPSC',
    examName: 'RAS Pre',
    year: 2023,
    shiftOrDate: '01 Oct 2023 • Morning',
    durationMinutes: 60,
    hasOptionE: true,
    marking: {
      positiveMarks: 1.33,
      negativeMarkingEnabled: true,
      negativeMarks: 0.44,
      deletedBonusEnabled: true,
    },
    source: 'sample',
    questions: [
      {
        id: 'ras-2023-q1',
        subject: 'Rajasthan Art & Culture',
        questionText:
          '<b>बिजोलिया किसान आंदोलन</b> के प्रणेता कौन थे?\n<i>Who was the pioneer of the Bijolia Peasant Movement?</i>',
        options: [
          'साधु सीताराम दास / Sadhu Sitaram Das',
          'विजय सिंह पथिक / Vijay Singh Pathik',
          'माणिक्यलाल वर्मा / Manikyalal Verma',
          'जमनालाल बजाज / Jamnalal Bajaj',
        ],
        correctIndex: 0,
        explanation:
          'बिजोलिया किसान आंदोलन (1897–1941) के प्रारंभिक प्रणेता साधु सीताराम दास थे; बाद में विजय सिंह पथिक ने नेतृत्व संभाला।',
      },
      {
        id: 'ras-2023-q2',
        subject: 'Rajasthan Geography',
        questionText:
          'निम्नलिखित में से कौन-सी नदी <b>लूणी नदी</b> की सहायक नदी <u>नहीं</u> है?\n<i>Which of the following is NOT a tributary of the Luni River?</i>',
        options: [
          'जोजरी / Jojari',
          'सूकड़ी / Sukri',
          'बांडी / Bandi',
          'बनास / Banas',
        ],
        correctIndex: 3,
        explanation: 'बनास नदी चंबल नदी की सहायक नदी है, जबकि जोजरी, सूकड़ी व बांडी लूणी की सहायक नदियाँ हैं।',
      },
    ],
  },
];
