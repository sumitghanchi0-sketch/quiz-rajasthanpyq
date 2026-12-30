import type { ExamPaper, Question } from '../types/exam';

const QUESTIONS_1_TO_40: Question[] = [
  {
    id: '9kk-q1',
    subject: 'Environment & Science',
    questionText:
      'घास → टिड्डा → मेंढक → साँप → मोर → जगुआर से संबंधित खाद्य श्रृंखला में, सबसे अधिक जैव-आवर्धन वाले जीव का चयन करें।\n<i>In a food chain involving Grass → Grasshopper → Frog → Snake → Peacock → Jaguar, choose the organism with most severe biomagnification.</i>',
    options: ['घास / Grass', 'टिड्डा / Grasshopper', 'जगुआर / Jaguar', 'मोर / Peacock'],
    correctIndex: 2,
  },
  {
    id: '9kk-q2',
    subject: 'Agriculture & Science',
    questionText:
      'अनाज की फसलों में कौन सी कृषि संबंधी विशेषता वांछनीय है ताकि वे मिट्टी से कम पोषक तत्वों का उपभोग करें ?\n<i>Which agronomic trait is desirable in cereal crops so that they consume fewer nutrients from the soil ?</i>',
    options: [
      'लंबाई / Tallness',
      'प्रचुर शाखा-प्रशाखा / Profuse branching',
      'बौनापन / Dwarfness',
      'पत्ती की बड़ी सतह / Large leaf surface',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q3',
    subject: 'Agriculture & Science',
    questionText:
      'सनहेम्प या ग्वार जैसे पौधों को फसलों के बीज बोने से पहले उगाया जाता है और मिट्टी में जोतकर मिला दिया जाता है, इसका मुख्य लाभ क्या है ?\n<i>Plants like sun hemp or guar are grown and ploughed into the soil prior to sowing crop seeds for what primary benefit ?</i>',
    options: [
      'अनाज भंडारण के दौरान जैव-कीटनाशकों के रूप में काम करने के लिए / To serve as bio-pesticides during grain storage',
      'हरी खाद में परिवर्तित होने के लिए जो मिट्टी को नाइट्रोजन और फास्फोरस से समृद्ध बनाती है / To convert into green manure that enriches the soil in nitrogen and phosphorus',
      'ब्रॉयलर के लिए उच्च प्रोटीन वाला चारा प्रदान करने के लिए / To provide high-protein fodder for broilers',
      'फसल के खेत में पानी की लवणता बढ़ाने के लिए / To increase the water salinity of the crop field',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q4',
    subject: 'General Science',
    questionText:
      'एंटीबायोटिक पेनिसिलिन जीवाणु संक्रमण के खिलाफ कैसे काम करता है ?\n<i>How does the antibiotic penicillin work against bacterial infections ?</i>',
    options: [
      'यह मेजबान कोशिकाओं की आनुवंशिक सामग्री को नष्ट करता है। / It destroys the genetic material of host cells.',
      'यह जैव रासायनिक प्रक्रियाओं को रोकता है जो जीवाणु कोशिका भित्ति का निर्माण करती हैं। / It blocks the biochemical processes that build bacterial cell walls.',
      'यह वायरस को मेजबान कोशिका तंत्र का अपहरण करने से रोकता है। / It stops viruses from hijacking host cell machinery.',
      'यह जीवाणुओं को ऑक्सीजन का उपयोग करने से रोकता है। / It prevents the bacteria from utilising oxygen.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q5',
    subject: 'General Science',
    questionText:
      'एक ही पादप प्रजाति की दो अलग-अलग किस्मों के बीच संकरण करने को किस प्रकार के संकरण के रूप में जाना जाता है ?\n<i>Crossing between two different varieties of the same plant species is known as which type of hybridization ?</i>',
    options: [
      'अंतरा-किस्मीय संकरण / Intervarietal hybridization',
      'अंतराप्रजातीय संकरण / Interspecific hybridization',
      'अंतराजातीय संकरण / Intergeneric hybridization',
      'अंतरा-प्रजातीय उत्परिवर्तन / Intraspecific mutation',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q6',
    subject: 'General Science',
    questionText:
      'निम्नलिखित में से कोशिका के किस अंगक में डीएनए नहीं होता है ?\n<i>Which of the following organelles in the cell do not possess DNA ?</i>',
    options: [
      'केंद्रक / Nucleus',
      'हरितलवक / Chloroplast',
      'माइटोकॉन्ड्रिया / Mitochondria',
      'लाइसोसोम / Lysosomes',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q7',
    subject: 'Agriculture & Science',
    questionText:
      'निम्नलिखित में से कौन सी अवांछित खरपतवार प्रजाति पोषक तत्वों, स्थान और प्रकाश के लिए उपजाई गई फसलों के साथ प्रतिस्पर्धा करती है ?\n<i>Which of the following unwanted weed species compete with cultivated crops for nutrients, space, and light ?</i>',
    options: [
      'बरसीम / Berseem',
      'गोखरू (ज़ैंथियम) / Xanthium (Gokhroo)',
      'सूडान घास / Sudan grass',
      'नीम / Neem',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q8',
    subject: 'General Science',
    questionText:
      'मानव पुरुषों में, लिंग गुणसूत्रों का युग्म XY होता है। मेंडल के पृथक्करण के नियम के अनुसार, युग्मक (शुक्राणु) के निर्माण के दौरान इन गुणसूत्रों का क्या होता है ?\n<i>In human males, the pair of sex chromosomes is XY. According to the Mendel\'s Law of Segregation, what happens to these chromosomes during the formation of gametes (sperms) ?</i>',
    options: [
      'प्रत्येक शुक्राणु कोशिका X और Y दोनों गुणसूत्र प्राप्त करती है। / Every sperm cell receives both the X and the Y chromosomes.',
      'आधी शुक्राणु कोशिकाओं को एक X गुणसूत्र प्राप्त होता है, और दूसरी आधी को एक Y गुणसूत्र प्राप्त होता है। / Half of the sperm cells receive an X chromosome, and the other half receive a Y chromosome.',
      'सभी शुक्राणु कोशिकाओं को केवल Y गुणसूत्र प्राप्त होता है, क्योंकि वे एक पुरुष द्वारा उत्पादित होते हैं। / All sperm cells receive only the Y chromosome, because they are produced by a male.',
      'X और Y गुणसूत्र एक साथ मिलकर शुक्राणु में एक एकल, मिश्रित लिंग गुणसूत्र बनाते हैं। / The X and Y chromosomes blend together to form a single, mixed sex chromosome in the sperm.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q9',
    subject: 'General English',
    questionText:
      'In official public sector correspondence, what does the specific notation "C.c. to:" added below the signature block indicate ?',
    options: [
      'It outlines the personal contact credentials of the primary writer.',
      'It denotes a list of secondary recipients to whom identical copies of the letter are forwarded for information or action.',
      'It provides the encrypted code used for electronic classification tracking.',
      'The designated marginal section is explicitly reserved for the application, verification, and permanent affixation of official financial accounting stamps.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q10',
    subject: 'General English',
    questionText:
      '________ the two system administrators and ________ the external IT consultants was able to locate the server configuration error.\nFill in the blanks with the most appropriate determiner phrases.',
    options: [
      'Neither of & none of',
      'Each of & every',
      'Nor of & either',
      'Every of & each of',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q11',
    subject: 'General English',
    questionText:
      '“The auditors have verified the annual transactions.”\nThe most appropriate passive voice form of the given sentence is :',
    options: [
      'The annual transactions are verified by the auditors.',
      'The annual transactions had been verified by the auditors.',
      'The annual transactions have been verified by the auditors.',
      'The annual transactions were verified by the auditors.',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q12',
    subject: 'General English',
    questionText:
      'The delegation discovered that the committee members __________ the draft treaty before the meeting started.\nThe most appropriate form of the verb to complete the sentence is :',
    options: ['already signed', 'have already signed', 'were already signing', 'had already signed'],
    correctIndex: 3,
  },
  {
    id: '9kk-q13',
    subject: 'General English',
    questionText:
      'The judicial panel noted that the evidence provided by the witness was entirely <u>superficial</u>.\nThe exact antonym of the underlined word in the sentence above is :',
    options: ['Shallow', 'Artificial', 'Apparent', 'Deep'],
    correctIndex: 3,
  },
  {
    id: '9kk-q14',
    subject: 'General English',
    questionText: "What are the correct synonyms of the word 'Prudent' ?",
    options: [
      'Reckless & Injudicious',
      'Wise & Judicious',
      'Hesitant & Amorous',
      'Severe & Flamboyant',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q15',
    subject: 'General English',
    questionText:
      "The standard Hindi technical translation used in government administration for the English term 'Gazetted Officer' is :",
    options: ['प्रशासनिक अधिकारी', 'राजकोषीय अधिकारी', 'राजपत्रित अधिकारी', 'पीठासीन अधिकारी'],
    correctIndex: 2,
  },
  {
    id: '9kk-q16',
    subject: 'General English',
    questionText:
      'The orientation program will commence _____ 10:00 AM sharp _____ Monday.\nFill in the blanks with the correct prepositions.',
    options: ['in & at', 'on & for', 'at & on', 'on & with'],
    correctIndex: 2,
  },
  {
    id: '9kk-q17',
    subject: 'General English',
    questionText:
      'The supervisor said to the clerk, “Did you dispatch the official mail ?”\nThe most appropriate indirect speech form of the given sentence is :',
    options: [
      'The supervisor asked the clerk if he had dispatched the official mail.',
      'The supervisor asked the clerk that did he dispatch the official mail.',
      'The supervisor asked the clerk whether he has dispatched the official mail.',
      'The supervisor inquired the clerk why he dispatched the official mail.',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q18',
    subject: 'General English',
    questionText:
      '"स्टेशन पहुँचने से पहले ही गाड़ी छूट चुकी थी।"\nThe most accurate English translation of the given Hindi sentence is :',
    options: [
      'The train was leaving when I had reached the station.',
      'The train had left before I reached the station.',
      'The train has left before I would reach the station.',
      'The train left before I reached the station.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q19',
    subject: 'General Hindi',
    questionText: '‘अंतर्धान’ शब्द में कौन सी संधि है, और इसका <b>सही संधि विच्छेद</b> क्या होगा ?',
    options: [
      'व्यंजन संधि, अंतर् + धान',
      'विसर्ग संधि, अः + धान',
      'स्वर संधि, अन + धान',
      'विसर्ग संधि, अंतः + धान',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q20',
    subject: 'General Hindi',
    questionText: '‘अनुकरणीय’ शब्द में प्रयुक्त उपसर्ग एवं प्रत्यय कौन से हैं ?',
    options: [
      'अनु उपसर्ग, अनीय प्रत्यय',
      'अनु उपसर्ग, ईय प्रत्यय',
      'अन उपसर्ग, ईय प्रत्यय',
      'अन् उपसर्ग, अनीय प्रत्यय',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q21',
    subject: 'General Hindi',
    questionText: 'निम्नलिखित में से कौन सी विशेषता सरकारी पत्रों की <b>नहीं</b> है ?',
    options: ['वैयक्तिकता', 'निर्वैयक्तिकता', 'तथ्यनिष्ठता', 'औपचारिकता'],
    correctIndex: 0,
  },
  {
    id: '9kk-q22',
    subject: 'General Hindi',
    questionText: 'किसी बात को बढ़ा-चढ़ाकर कहना, क्या कहलाता है ?',
    options: ['मृदुभाषिता', 'मितव्ययता', 'वक्रोक्ति', 'अतिशयोक्ति'],
    correctIndex: 3,
  },
  {
    id: '9kk-q23',
    subject: 'General Hindi',
    questionText: 'निम्नलिखित में से कौन सा वाक्य अशुद्ध है ?',
    options: [
      'मेरे माता-पिता बाजार गए हैं।',
      'वहाँ गाय का शुद्ध दूध और घी मिलता है।',
      'मुझे एक संतरा चाहिए।',
      'एक रुपयों की थाली ले आइए।',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q24',
    subject: 'General Hindi',
    questionText: 'नीचे दिए गए शब्दों को उनके विलोम शब्दों से सुमेलित कीजिए –',
    matchTable: {
      leftHeader: 'सूची-I (शब्द)',
      rightHeader: 'सूची-II (विलोम)',
      rows: [
        { left: '(a) मूक', right: '(i) दनुज' },
        { left: '(b) यश', right: '(ii) योगी' },
        { left: '(c) मनुज', right: '(iii) वाचाल' },
        { left: '(d) भोगी', right: '(iv) अपयश' },
      ],
    },
    options: [
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
      '(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q25',
    subject: 'General Hindi',
    questionText: '‘हाथोंहाथ’ शब्द में कौन सा समास है ?',
    options: ['कर्मधारय समास', 'तत्पुरुष समास', 'अव्ययीभाव समास', 'द्विगु समास'],
    correctIndex: 2,
  },
  {
    id: '9kk-q26',
    subject: 'General Hindi',
    questionText: '‘वह चतुराई से जीत गया।’ - वाक्य में आए ‘चतुराई’ शब्द में कौन सी संज्ञा है ?',
    options: ['द्रव्यवाचक संज्ञा', 'व्यक्तिवाचक संज्ञा', 'भाववाचक संज्ञा', 'क्रियात्मक संज्ञा'],
    correctIndex: 2,
  },
  {
    id: '9kk-q27',
    subject: 'General Hindi',
    questionText: '‘आशा पर तुषारापात होना’ मुहावरे का अर्थ है -',
    options: ['उम्मीद बंधना', 'आशाओं को पंख लगना', 'आशा पूरी न होना', 'आशा पूरी होना'],
    correctIndex: 2,
  },
  {
    id: '9kk-q28',
    subject: 'General Hindi',
    questionText: "अंग्रेजी शब्द 'Guarantee' के पर्याय के रूप में कौन से हिंदी शब्द का प्रयोग किया जाता है ?",
    options: ['निवेश', 'प्रत्याभूति', 'साझेदारी', 'लाभ'],
    correctIndex: 1,
  },
  {
    id: '9kk-q29',
    subject: 'General Science',
    questionText:
      'एक लेंस की क्षमता − 2.5 D है। इसकी फोकस दूरी है :\n<i>A lens has power of − 2.5 D. Its focal length is :</i>',
    options: ['− 40 सेमी / − 40 cm', '+ 40 सेमी / + 40 cm', '+ 25 सेमी / + 25 cm', '− 25 सेमी / − 25 cm'],
    correctIndex: 0,
  },
  {
    id: '9kk-q30',
    subject: 'Rajasthan Geography',
    questionText:
      'निम्नलिखित में से कौन सी राजस्थान की सबसे ऊँची चोटी है ?\n<i>Which of the following is the highest peak of Rajasthan ?</i>',
    options: [
      'अचलगढ़ चोटी / Achalgarh Peak',
      'दिलवाड़ा चोटी / Dilwara Peak',
      'सेर चोटी / Ser Peak',
      'गुरु शिखर चोटी / Guru Shikhar Peak',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q31',
    subject: 'Reasoning',
    questionText:
      'पाँच लड़कियाँ U, V, W, X और Y एक कतार में खड़ी हैं। U और W के बीच दो लड़कियाँ हैं। Y और U के बीच एक लड़की है। V, U के बगल में नहीं है। X और Y के बीच कितनी लड़कियाँ हैं ?\n<i>Five girls U, V, W, X and Y are standing in a row. There are two girls between U and W. There is one girl between Y and U. V is not adjacent to U. How many girls are there between X and Y ?</i>',
    options: ['0', '1', '2', '3'],
    correctIndex: 0,
  },
  {
    id: '9kk-q32',
    subject: 'Rajasthan History',
    questionText:
      'राजस्थान संघ के गठन के संबंध में निम्नलिखित में से कौन से कथन <b>सही</b> हैं ?\n(a) राज्य विभाग ने 3 मार्च 1948 को राजस्थान संघ के गठन का प्रस्ताव रखा।\n(b) मेवाड़ के महाराणा ने प्रस्तावित राजस्थान संघ में शामिल होने से इनकार कर दिया।\n(c) राजस्थान संघ 25 मार्च 1948 को मेवाड़ के बिना अस्तित्व में आया।\n(d) बांसवाड़ा के महारावल चंद्रवीर सिंह ने बिना किसी हिचकिचाहट के विलय पत्र पर हस्ताक्षर कर दिए।\n<i>Which of the following statements regarding the formation of the Rajasthan Union are correct ?</i>',
    options: [
      'केवल (a), (b) और (d) / (a), (b) and (d) only',
      'केवल (a), (b) और (c) / (a), (b) and (c) only',
      'केवल (b), (c) और (d) / (b), (c) and (d) only',
      '(a), (b), (c) और (d) / (a), (b), (c) and (d)',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q33',
    subject: 'Reasoning',
    questionText:
      'बिंदु अपनी बहन से 543 दिन बड़ी है। यदि उसकी बहन का जन्म 30 मई को हुआ था, जो कि बुधवार था, तो बिंदु का जन्म सप्ताह के किस दिन हुआ था ?\n<i>Bindu is 543 days older than her sister. If her sister was born on 30th May, which was a Wednesday, then on which day of the week was Bindu born ?</i>',
    options: ['गुरुवार / Thursday', 'शुक्रवार / Friday', 'शनिवार / Saturday', 'रविवार / Sunday'],
    correctIndex: 2,
  },
  {
    id: '9kk-q34',
    subject: 'Rajasthan Economy',
    questionText:
      'राजस्थान के आर्थिक विकास के संदर्भ में संक्षिप्त नाम SASCI का पूर्ण रूप क्या है ?\n<i>What is the full form of acronym SASCI in the context of economic development of Rajasthan ?</i>',
    options: [
      'स्पेशल असिस्टन्स् टू स्टेट्स फॉर कॅपीटल इन्वेस्टमेन्ट / Special Assistance to States for Capital Investment.',
      'स्टेट कॅपीटल असिस्टन्स् इन सिस्टेमॅटिक इन्वेस्टमेन्ट / State Capital Assistance in Systematic Investment.',
      'राजस्थान स्टेट स्पेशल अरेंजमेन्ट फॉर कॅपीटल इम्प्रूव्हमेंट ऑफ इकानॉमी / Rajasthan State Special Arrangement for Capital Improvement of Economy.',
      'सीनक्रोनाईज़्ड अरेंजमेन्ट फॉर स्पेशल कमर्शियल इन्वेस्टमेन्ट / Synchronized Arrangement for Special Commercial Investment.',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q35',
    subject: 'Rajasthan Polity & Current Affairs',
    questionText:
      'राजस्थान सार्वजनिक परीक्षा (भर्ती में अनुचित साधनों की रोकथाम के उपाय) अधिनियम, 2022 और संशोधन अधिनियम, 2023 का मुख्य उद्देश्य क्या है ?\n<i>What is the primary objective of Rajasthan public examination (measures for prevention of unfair means in recruitment) Act, 2022 and Amendment Act, 2023 ?</i>',
    options: [
      'राज्य में अवैध कोचिंग के प्रसार को रोकना। / To check proliferation of illegal coaching in the state.',
      'पेपर लीक को रोकना और सरकारी परीक्षाओं में अनुचित साधनों का उपयोग करने वालों को दंडित करना। / To prevent paper leaks and punish people who use unfair means in government exams.',
      'पेपर लीक के कारणों का पता लगाना और रोकथाम के उपाय करना। / To determine causes of paper leaks and take preventive measures.',
      'युवाओं से जुड़े अपराधों को रोकना और छात्रों के बीच सोशल मीडिया के प्रसार पर नियंत्रण रखना। / To check youth related crimes and check proliferation of social media amongst students.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q36',
    subject: 'General Science',
    questionText:
      'कांच के प्रिज्म द्वारा सफेद प्रकाश के विक्षेपण में, कौन सा रंग सबसे अधिक विचलित होता है ?\n<i>In the dispersion of white light by a glass prism, which colour deviates the most ?</i>',
    options: ['बैंगनी / Violet', 'पीला / Yellow', 'हरा / Green', 'लाल / Red'],
    correctIndex: 0,
  },
  {
    id: '9kk-q37',
    subject: 'Rajasthan Economy',
    questionText:
      'ग्रामीण राजस्थान में मौसमी और प्रच्छन्न बेरोजगारी का प्राथमिक कारण क्या है ?\n<i>What is the primary cause of seasonal and disguised unemployment in rural Rajasthan ?</i>',
    options: [
      'ग्रामीण क्षेत्रों में शैक्षणिक संस्थानों की कमी / Lack of Educational Institutions in rural areas',
      'मानसून पर उच्च रूप से निर्भर कृषि और बार-बार सूखा पड़ना / High dependence on monsoon-reliant agriculture and recurring droughts',
      'आई.टी. क्षेत्र में तीव्र वृद्धि / Rapid Growth in the IT Sector',
      'सख्त सरकारी श्रम कानून और कृषि कानून / Strict government labor laws and farm laws',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q38',
    subject: 'Rajasthan Art & Culture',
    questionText:
      'किराडू मंदिर जिसे राजस्थान का खजुराहो भी कहा जाता है, समर्पित है :\n<i>Kiradu Temple also known as Khajuraho of Rajasthan is dedicated to :</i>',
    options: [
      'भगवान शिव / Lord Shiva',
      'भगवान राम / Lord Ram',
      'गोगाजी महाराज / Gogaji Maharaj',
      'पाबूजी महाराज / Pabuji Maharaj',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q39',
    subject: 'Reasoning',
    questionText:
      'एक घन के विपरीत फलकों को लाल, नीले और पीले रंग से रंगा गया है। इस घन को 216 छोटे एक समान घनों में काटा जाता है। ऐसे कितने छोटे घन होंगे जिनकी सतहों पर केवल लाल और पीला रंग होगा ?\n<i>A cube is painted Red, Blue and Yellow on opposite faces. This cube is cut into 216 small identical cubes. How many small cubes will have only Red and Yellow on their faces ?</i>',
    options: ['36', '27', '24', '16'],
    correctIndex: 3,
  },
  {
    id: '9kk-q40',
    subject: 'Rajasthan Geography',
    questionText:
      'निम्नलिखित में से कौन-सा वर्गीकरण क्रम राजस्थान के कृषि कैलेंडर के अनुसार रबी और खरीफ फसल समूहों का <b>सही</b> मिलान करता है ?\n<i>Which classification sequence correctly matches Rabi and Kharif crop groups specific to the agrarian calendar of Rajasthan ?</i>',
    options: [
      'रबी: बाजरा, मक्का; खरीफ: गेहूँ, सरसों / Rabi: bajra, maize; Kharif: wheat, mustard',
      'रबी: गेहूँ, जौ, सरसों; खरीफ: बाजरा, मक्का, कपास / Rabi: wheat, barley, mustard; Kharif: bajra, maize, cotton',
      'रबी: चावल, कपास; खरीफ: चना, रबी, जौ / Rabi: rice, cotton; Kharif: gram, rabi, barley',
      'रबी: ज्वार, बाजरा; खरीफ: गेहूँ, जैद / Rabi: jowar, bajra; Kharif: wheat, zaid',
    ],
    correctIndex: 1,
  },
];

const QUESTIONS_41_TO_80: Question[] = [
  {
    id: '9kk-q41',
    subject: 'Computer',
    questionText:
      'निम्नलिखित में से कौन सा इनपुट उपकरण समानांतर रेखाओं की एक श्रृंखला के रूप में कूटबद्ध उत्पाद जानकारी को पढ़ने के लिए सबसे उपयुक्त है ?\n<i>Which of the following input devices is most suitable for reading product information encoded as a series of parallel lines ?</i>',
    options: [
      'स्कैनर / Scanner',
      'बारकोड रीडर / Barcode Reader',
      'लाइट पेन / Light Pen',
      'कीबोर्ड / Keyboard',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q42',
    subject: 'Rajasthan Geography',
    questionText:
      'निम्नलिखित में से राजस्थान की कौन-सी नदी बंगाल की खाड़ी अपवाह तंत्र का हिस्सा है ?\n<i>Which of the following rivers of Rajasthan is a part of Bay of Bengal drainage system ?</i>',
    options: [
      'जोजरी नदी / Jojari River',
      'जवाई नदी / Jawai River',
      'पार्वती नदी / Parbati River',
      'मेंढा नदी / Mendha River',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q43',
    subject: 'Computer',
    questionText:
      "कंप्यूटिंग में 'गारबेज इन, गारबेज आउट' (GIGO) शब्द का क्या अर्थ है ?\n<i>What does the term Garbage In, Garbage Out (GIGO) mean in computing ?</i>",
    options: [
      'कंप्यूटर स्वचालित रूप से गलत इनपुट को सही करता है। / A computer automatically corrects incorrect input.',
      'कंप्यूटर सभी अमान्य डेटा को अस्वीकार कर देता है। / Computers reject all invalid data.',
      'प्रोसेसिंग के बाद डेटा स्थायी रूप से हटा दिया जाता है। / Data is permanently deleted after processing.',
      'गलत इनपुट के परिणामस्वरूप गलत आउटपुट मिलता है। / Incorrect input results in incorrect output.',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q44',
    subject: 'Computer',
    questionText:
      'माइक्रोसॉफ्ट एक्सेल वर्कशीट में वर्तमान दिनांक डालने के लिए आमतौर पर किस कीबोर्ड शॉर्टकट का उपयोग किया जाता है ?\n<i>Which keyboard shortcut is commonly used to insert the current date into a Microsoft Excel worksheet ?</i>',
    options: ['Ctrl + D', 'Ctrl + ;', 'Ctrl + Shift + ;', 'Alt + ;'],
    correctIndex: 1,
  },
  {
    id: '9kk-q45',
    subject: 'Mathematics',
    questionText:
      'यदि किसी वृत्त की त्रिज्या को 10 प्रतिशत कम कर दिया जाए, तो उसका क्षेत्रफल कितना कम हो जाएगा ?\n<i>If the radius of a circle is diminished by 10%, then its area is diminished by :</i>',
    options: ['19 प्रतिशत / 19%', '9 प्रतिशत / 9%', '15 प्रतिशत / 15%', '5 प्रतिशत / 5%'],
    correctIndex: 0,
  },
  {
    id: '9kk-q46',
    subject: 'Mathematics',
    questionText:
      'एक घनाभ की लंबाई 80 सेमी, चौड़ाई 40 सेमी और ऊँचाई 20 सेमी है। घनाभ का कुल पृष्ठीय क्षेत्रफल क्या है ?\n<i>A cuboid has a length of 80 cm, a breadth of 40 cm and a height of 20 cm. What is the total surface area of the cuboid ?</i>',
    options: [
      '11200 वर्ग सेमी / 11200 sq.cm',
      '13000 वर्ग सेमी / 13000 sq.cm',
      '13400 वर्ग सेमी / 13400 sq.cm',
      '12000 वर्ग सेमी / 12000 sq.cm',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q47',
    subject: 'Indian Polity',
    questionText:
      'संविधान के किस अनुच्छेद के तहत उच्च न्यायालय के पास मौलिक अधिकारों और अन्य कानूनी अधिकारों को लागू करने के लिए रिट जारी करने की शक्ति है ?\n<i>Under which Article of the Constitution does the High Court have the power to issue writs for the enforcement of Fundamental Rights and other legal rights ?</i>',
    options: [
      'अनुच्छेद 136 / Article 136',
      'अनुच्छेद 32 / Article 32',
      'अनुच्छेद 226 / Article 226',
      'अनुच्छेद 368 / Article 368',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q48',
    subject: 'Computer & IT',
    questionText:
      'निम्नलिखित में से कौन सा उपग्रह आधारित सूचना प्रौद्योगिकी का अनुप्रयोग <b>नहीं</b> है ?\n<i>Which of the following is NOT an application of satellite-based Information Technology ?</i>',
    options: [
      'मौसम का पूर्वानुमान / Weather forecasting',
      'इंटरनेट संचार / Internet communication',
      'नेविगेशन/दिशा-निर्देशन / Navigation',
      'माइक्रोप्रोसेसर का निर्माण / Manufacturing microprocessors',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q49',
    subject: 'Rajasthan History & Defence',
    questionText:
      'ब्रिगेडियर रघुवीर सिंह राजावत को 1965 के युद्ध में निम्नलिखित युद्ध/क्षेत्र में महावीर चक्र से सम्मानित किया गया था :\n<i>Brigadier Raghuveer Singh Rajawat was awarded Mahaveer Chakra in 1965 war in the following battle/sector :</i>',
    options: [
      'खेमकरण/असल उत्तर सेक्टर / Khemkaran/Asal Uttar Sector',
      'छंब-जौरियन सेक्टर / Chhamb-Jaurian Sector',
      'बाड़मेर-गडरा सेक्टर / Barmer-Gadra Sector',
      'कारगिल सेक्टर / Kargil Sector',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q50',
    subject: 'Indian Geography',
    questionText:
      'निम्नलिखित में से कौन सा कथन <b>सही</b> है ?\n<i>Which of the following statements is correct ?</i>',
    options: [
      'तराई क्षेत्र नदियों द्वारा जमा किए गए बड़े आकार के पत्थरों से बना है। / Tarai region is composed of large size boulders deposited by rivers.',
      'भांगर की विशेषता नदियों द्वारा हाल ही में किए गए जलोढ़ निक्षेपण से है। / Bhangar is characterized by deposition of recent alluvium by rivers.',
      'भाबर क्षेत्र तलहटी में पाया जाता है जहाँ अधिकांश नदियाँ भूमिगत बहती हैं। / Bhabar area is found in the foothills where most rivers flow underground.',
      'खादर पुराने निक्षेपों से बना एक ऊँचा भू-भाग है। / Khadar is a highland composed of old sediments.',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q51',
    subject: 'Rajasthan Geography',
    questionText:
      'अरावली पहाड़ियों के संबंध में निम्नलिखित में से कौन सा कथन सही <b>नहीं</b> है ?\n<i>Which of the following statements about Aravalli Hills is NOT correct ?</i>',
    options: [
      'इनका विस्तार दिल्ली से पालनपुर तक है। / They are extended from Delhi to Palanpur.',
      'ये पहाड़ियाँ खनिजों से समृद्ध हैं। / These hills are rich in minerals.',
      'इनमें कुछ ऐतिहासिक किले स्थित हैं। / They house some of historic forts.',
      'ये हिमालय के बाहरी भाग का विस्तार हैं। / They are the extension of outer part of Himalayas.',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q52',
    subject: 'Current Affairs & Science',
    questionText:
      'केंद्रीय अनुसंधान संस्थान (CRI), कसौली में शुरू किया गया स्वदेशी रूप से विकसित Td टीका, भारत के सार्वभौमिक टीकाकरण कार्यक्रम (UIP) के तहत किस पूर्व टीके का स्थान लेता है, और यह किन दो बीमारियों के युग्म के खिलाफ दोहरा सुरक्षा प्रदान करता है ?\n<i>The indigenously developed Td vaccine launched at the Central Research Institute (CRI), Kasauli, replaces which earlier vaccine under India’s Universal Immunization Programme (UIP), and against which pair of diseases does it provide dual protection ?</i>',
    options: [
      'DPT टीके का स्थान लेता है; डिप्थीरिया और परटुसिस से सुरक्षा करता है / Replaces DPT vaccine; protects against Diphtheria and Pertussis',
      'TT (टिटेनस टॉक्सॉइड) टीके का स्थान लेता है; टिटेनस और एडल्ट डिप्थीरिया से सुरक्षा करता है / Replaces TT (Tetanus Toxoid) vaccine; protects against Tetanus and Adult Diphtheria',
      'BCG टीके का स्थान लेता है; तपेदिक और टिटेनस से सुरक्षा करता है / Replaces BCG vaccine; protects against Tuberculosis and Tetanus',
      'पेन्टावेलेंट टीके का स्थान लेता है; इन्फ्लुएंजा और डिप्थीरिया से सुरक्षा करता है / Replaces Pentavalent vaccine; protects against Influenza and Diphtheria',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q53',
    subject: 'Rajasthan Art & Culture',
    questionText:
      "किस प्रसिद्ध राजस्थानी लेखक और लोकसाहित्यकार, जिन्हें प्यार से “बिज्जी” के नाम से जाना जाता है, ने 'बातां री फुलवाड़ी' नामक लोक कथाओं का बहु-खंड संग्रह लिखा ?\n<i>Which renowned Rajasthani writer and folklorist, affectionately known as “Bijji”, authored the multi-volume collection of folk tales titled ‘Bataan Ri Phulwari’ ?</i>",
    options: [
      'विजयदान देथा / Vijaydan Detha',
      'कन्हैयालाल सेठिया / Kanhaiyalal Sethia',
      'कोमल कोठारी / Komal Kothari',
      'सूर्यमल मिश्रा / Suryamal Misra',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q54',
    subject: 'Indian Polity',
    questionText:
      'निम्नलिखित में से कौन से भारत में नागरिक कर्तव्यों के उदाहरण हैं जिन्हें अनुच्छेद 51A (भाग IV-A) के तहत मौलिक कर्तव्यों के रूप में स्पष्ट रूप से सूचीबद्ध <b>नहीं</b> किया गया है ?\n(a) यातायात नियमों और सड़क सुरक्षा नियमों का पालन करना\n(b) आम और राज्य चुनावों में मतदान करना\n(c) आयकर और स्थानीय नागरिक कर का भुगतान करना\n(d) जंगल, झीलों, नदियों और वन्यजीवों की रक्षा करना\n<i>Which of the civic obligations listed below are NOT explicitly enumerated as Fundamental Duties under Article 51A (Part IV-A) of the Constitution of India ?</i>',
    options: [
      'केवल (a), (c) और (d) / (a), (c) and (d) only',
      'केवल (a), (b) और (d) / (a), (b) and (d) only',
      'केवल (a), (b) और (c) / (a), (b) and (c) only',
      '(a), (b), (c) और (d) / (a), (b), (c) and (d)',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q55',
    subject: 'Current Affairs',
    questionText:
      'जनजातीय भाषाओं और संग्रहालयों पर राष्ट्रीय सम्मेलन (2026), जो स्वदेशी बोलियों के संरक्षण और विरासत के डिजिटल मानचित्रण पर केंद्रित था, किस स्थान पर आयोजित किया गया था और किस प्राथमिक नोडल मंत्रालय द्वारा आयोजित किया गया था ?\n<i>The National Conclave on Tribal Languages & Museums (2026), focused on the preservation of indigenous dialects and digital mapping of heritage, was held at which location and organised by which primary nodal ministry ?</i>',
    options: [
      '15-17 जुलाई, 2026; स्थान: रांची, झारखंड; आयोजक नोडल मंत्रालय: जनजातीय कार्य मंत्रालय / July 15–17, 2026; Venue: Ranchi, Jharkhand; Ministry of Tribal Affairs',
      '10-12 जून, 2026; स्थान: मैसूरु, कर्नाटक; आयोजक नोडल मंत्रालय: शिक्षा मंत्रालय / June 10–12, 2026; Venue: Mysuru, Karnataka; Ministry of Education',
      '24-26 अगस्त, 2026; स्थान: मैसूरु, कर्नाटक; आयोजक नोडल मंत्रालय: जनजातीय कार्य मंत्रालय / August 24–26, 2026; Venue: Mysuru, Karnataka; Ministry of Tribal Affairs',
      '24-26 अगस्त, 2026; स्थान: भुवनेश्वर, ओडिशा; आयोजक नोडल मंत्रालय: शिक्षा मंत्रालय / August 24–26, 2026; Venue: Bhubaneshwar, Odisha; Ministry of Education',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q56',
    subject: 'Rajasthan Geography',
    questionText:
      "राजस्थान में कौन-सा कृषि-जलवायु क्षेत्र अधिकतम भौगोलिक क्षेत्र को कवर करता है, जो राज्य के कृषि उत्पादन के स्वरूप को प्रत्यक्ष रूप से प्रभावित करता है ?\n<i>Which agro-climate zone in Rajasthan covers the maximum geographic area, directly influencing the state's agriculture production patterns ?</i>",
    options: [
      'अति शुष्क आंशिक सिंचित क्षेत्र (IC) / Hyper Arid Partial Irrigated Zone (IC)',
      'शुष्क पश्चिमी मैदान (IA) / Arid Western Plain (IA)',
      'अंतर्देशीय जल निकासी का संक्रमणाधीन मैदान (IIA) / Transitional Plain of Inland Drainage (IIA)',
      'बाढ़ प्रवण पूर्वी मैदान (IIIb) / Flood Prone Eastern Plain (IIIb)',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q57',
    subject: 'Indian Polity',
    questionText:
      'निम्नलिखित में से कौन सा भारतीय संविधान के निर्माण पर प्रमुख प्रभावों का सबसे अच्छा वर्णन करता है ?\n<i>Which of the following best describes the major influences on the making of the Indian Constitution ?</i>',
    options: [
      'ब्रिटिश कानूनी परंपराएँ और बाद में कांग्रेस-युग सुधार / British legal traditions and later Congress-era reforms',
      'अमेरिकी, सोवियत और फ्रांसीसी संवैधानिक मॉडल / American, Soviet and French constitutional models',
      'स्वतंत्रता संग्राम, विरासत और विदेशी संविधान / Freedom struggle, heritage and foreign constitutions',
      'भारत सरकार अधिनियम, 1935, और रियासतों के कानून / Government of India Act, 1935, and princely state laws',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q58',
    subject: 'General Awareness',
    questionText:
      'सोशल मीडिया की लत से बचने के लिए एक प्रभावी व्यक्तिगत उपाय है :\n<i>An effective personal measure to prevent social media addiction is :</i>',
    options: [
      'सामाजिक गतिविधियों से दूरी बनाना / Isolation from social activities',
      'स्क्रीन-समय सीमाएँ नियत करना / Setting screen-time limits',
      'कठोर और तत्काल उपाय निर्धारित करना / Setting drastic and immediate measures',
      'सूचनाओं को तुरंत म्यूट करना / Mute notification instantly',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q59',
    subject: 'Indian History',
    questionText:
      'किस बौद्ध ग्रंथ में 16 जनपदों की सूची दी गई है ?\n<i>Which Buddhist text gives a list of 16 Janapadas ?</i>',
    options: [
      'धम्मपद / Dhammapada',
      'सुत्त निपात / Sutta Nipata',
      'अंगुत्तरा निकाय / Anguttara Nikaya',
      'दीघ निकाय / Digha Nikaya',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q60',
    subject: 'Indian Polity',
    questionText:
      'निम्नलिखित में से किस वीटो शक्ति का प्रयोग भारत के राष्ट्रपति द्वारा किया जा सकता है ?\n<i>Which among the following veto powers can be exercised by the President of India ?</i>',
    options: [
      'पॉकेट वीटो / Pocket Veto',
      'क्वालिफाइड वीटो/विशेषित वीटो / Qualified Veto',
      'लाइन-आइटम वीटो / Line-item Veto',
      'ओवरराइडिंग वीटो / Overriding Veto',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q61',
    subject: 'Rajasthan History & Culture',
    questionText:
      'राजस्थान में, आहाड़ संग्रहालय __________ में स्थित है, जो अपने __________ के लिए प्रसिद्ध है।\n<i>In Rajasthan, Ahar Museum is located in __________ which is famous for its __________.</i>',
    options: [
      'उदयपुर, मिट्टी के बर्तनों के दुर्लभ संग्रह / Udaipur, Rare Collection of Earthen Pottery',
      'जैसलमेर, स्वर्ण बलुआ पत्थर वास्तुकला / Jaisalmer, Golden Sandstone Architecture',
      'हनुमानगढ़, मिट्टी के बर्तनों के दुर्लभ संग्रह / Hanumangarh, Rare Collection of Earthen Pottery',
      'कोटा, स्वर्ण बलुआ पत्थर वास्तुकला / Kota, Golden Sandstone Architecture',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q62',
    subject: 'Mathematics',
    questionText:
      'एक मोटर कार 17.5 घंटों में यात्रा पूरी करती है, यात्रा के पहले आधे भाग को वह 30 किमी/घंटा की गति से और दूसरे आधे भाग को 40 किमी/घंटा की गति से तय करती है। यात्रा की कुल दूरी ज्ञात कीजिए।\n<i>A motor car does a journey in 17.5 hours, covering the first half at 30 km/hr and the second half at 40 km/hr. Find the distance of the journey.</i>',
    options: ['120 किमी / 120 km', '540 किमी / 540 km', '600 किमी / 600 km', '684 किमी / 684 km'],
    correctIndex: 2,
  },
  {
    id: '9kk-q63',
    subject: 'Reasoning',
    questionText:
      'यदि किसी निश्चित कोड भाषा में, CRICKET को IRCCTEK और SKATING को AKSTGNI से कोडित किया जाता है, तो उस भाषा में ARCHERY को कैसे कोडित किया जाता है ?\n<i>If in a certain code language, CRICKET is coded as IRCCTEK and SKATING is coded as AKSTGNI, then how is ARCHERY coded in that language ?</i>',
    options: ['YREHCRA', 'CRAHYRE', 'RAHCYRE', 'HERYARC'],
    correctIndex: 1,
  },
  {
    id: '9kk-q64',
    subject: 'Computer',
    questionText:
      'माइक्रोसॉफ्ट वर्ड में कौन सा कीबोर्ड शॉर्टकट फ़ॉन्ट डायलॉग बॉक्स खोलता है ?\n<i>Which keyboard shortcut opens the Font dialog box in Microsoft Word ?</i>',
    options: ['Ctrl + F', 'Ctrl + D', 'Ctrl + E', 'Alt + D'],
    correctIndex: 1,
  },
  {
    id: '9kk-q65',
    subject: 'General Science',
    questionText:
      'नीचे दो कथन दिए गए हैं :\n<b>कथन I :</b> तांबा हवा में नम कार्बन डाइऑक्साइड के साथ प्रतिक्रिया करता है, जिससे धीरे-धीरे अपनी चमकदार भूरे रंग की सतह खो देता है और उस पर हरे रंग की परत चढ़ जाती है।\n<b>कथन II :</b> बनने वाली यह हरे रंग की परत क्षारीय कॉपर कार्बोनेट है।\n<i>Given below are two statements — choose the correct answer:</i>',
    options: [
      'कथन I और कथन II दोनों ही सही हैं। / Both Statement I and Statement II are correct.',
      'कथन I और कथन II दोनों ही सही नहीं हैं। / Both Statement I and Statement II are incorrect.',
      'कथन I सही है लेकिन कथन II सही नहीं है। / Statement I is correct but Statement II is incorrect.',
      'कथन I सही नहीं है लेकिन कथन II सही है। / Statement I is incorrect but Statement II is correct.',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q66',
    subject: 'Current Affairs & Polity',
    questionText:
      'निम्नलिखित में से कौन-सा कथन पुराने मनरेगा (MGNREGA) और हाल ही में लागू किए गए VB-G-RAM-G ढाँचे के बीच <b>सही</b> अंतर बताता है ?\n<i>Which of the following statements correctly differentiates between the old MGNREGA and the newly implemented VB-G-RAM-G framework ?</i>',
    options: [
      'VB-G-RAM-G 100 दिनों की गारंटी देता है, जबकि मनरेगा 125 दिनों की गारंटी देता है। / VB-G-RAM-G guarantee 100 days, while MGNREGA guaranteed 125 days.',
      'VB-G-RAM-G के तहत राज्य मुख्य कृषि सीजन के दौरान 60 दिनों तक की कार्य रोक अवधि अधिसूचित कर सकते हैं। / Under VB-G-RAM-G states can notify a pause period of upto 60 days during peak agricultural seasons.',
      'VB-G-RAM-G केवल एक कौशल-आधारित कार्यक्रम है जिसमें अकुशल शारीरिक श्रम की कोई गारंटी नहीं है। / VB-G-RAM-G is a skill-only program with no unskilled manual labor guarantee.',
      'मनरेगा (MGNREGA) को राज्यों द्वारा पूरी तरह से लागू किया जाता था, जबकि VB-G-RAM-G का 100% वित्तपोषण केंद्र सरकार द्वारा किया जाता है। / The MGNREGA was implemented by states entirely, whereas VB-G-RAM-G is 100% centrally funded.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q67',
    subject: 'Rajasthan Geography',
    questionText:
      "‘धोक वृक्ष’ __________ से संबंधित है।\n<i>‘Dhok Tree’ belongs to __________.</i>",
    options: [
      'उष्णकटिबंधीय वर्षावन / Tropical Rainforest',
      'पर्वतीय वन / Montane Forest',
      'उष्णकटिबंधीय शुष्क पर्णपाती वन / Tropical Dry Deciduous Forest',
      'उष्णकटिबंधीय कांटेदार वन / Tropical Thorn Forest',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q68',
    subject: 'Mathematics (Data Interpretation)',
    questionText:
      'किसी कंपनी के विभागों P, Q, R और S में 2024 और 2025 में कंप्यूटरों की संख्या (R: 2024 में 1250, 2025 में 1350; P: 750/870; Q: 920/900; S: 1120/1150) है। इन वर्षों के दौरान विभाग R में कंप्यूटरों की संख्या में प्रतिशत वृद्धि कितनी है ?\n<i>Number of computers in departments P, Q, R and S in 2024 and 2025 (Department R: 1250 in 2024, 1350 in 2025). What is the percentage increase in the number of computers in department R during these years ?</i>',
    options: ['10%', '8%', '7%', '6%'],
    correctIndex: 1,
  },
  {
    id: '9kk-q69',
    subject: 'Mathematics',
    questionText:
      'दो समान त्रिभुजों के क्षेत्रफल का अनुपात किसके बराबर होता है ?\n<i>The ratio of the areas of two similar triangles is equal to :</i>',
    options: [
      'उनकी संबंधित भुजाओं के अनुपात का वर्ग / square of the ratio of their corresponding sides',
      'उनकी संबंधित भुजाओं के अनुपात का घन / cube of the ratio of their corresponding sides',
      'उनकी संबंधित भुजाओं के अनुपात का वर्गमूल / square root of the ratio of their corresponding sides',
      'उनकी संबंधित भुजाओं के अनुपात का दोगुना / twice the ratio of their corresponding sides',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q70',
    subject: 'Rajasthan History & Literature',
    questionText:
      'मारवाड़ रा परगना री विगत किसने लिखी थी ?\n<i>Who wrote Marwar Ra Pargana Ri Vigat ?</i>',
    options: [
      'चंद बरदाई / Chand Bardai',
      'नरपति नाल्ह / Narpati Nalha',
      'मुहणोत नैणसी / Muhnot Nainsi',
      'गिरधर आसिया / Girdhar Asiya',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q71',
    subject: 'Rajasthan History',
    questionText:
      "राणा कुंभा की कीर्तिस्तंभ प्रशस्ति में राणा हम्मीर को कौन सी उपाधि दी गई थी ?\n<i>Which title was conferred upon Rana Hammir in Rana Kumbha's Kirtistambha Prashasti ?</i>",
    options: [
      'हिन्दूपति / Hindupati',
      'विषमघाटी पंचानन / Vishamghati Panchanan',
      'महाराजाधिराज / Maharajadhiraja',
      'राजर्षि / Rajarshi',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q72',
    subject: 'General Science',
    questionText:
      'हवा के सापेक्ष कांच और पानी का अपवर्तक सूचकांक क्रमशः 3/2 और 4/3 है। यदि कांच में प्रकाश की गति 2×10⁸ m/s है, तो पानी में प्रकाश की गति होगी :\n<i>The refractive index of glass and water with respect to air are 3/2 and 4/3, respectively. If the speed of light in glass is 2×10⁸ m/s, the speed of light in water will be :</i>',
    options: ['1.78 × 10⁸ m/s', '2.25 × 10⁸ m/s', '2.52 × 10⁸ m/s', '3.0 × 10⁸ m/s'],
    correctIndex: 1,
  },
  {
    id: '9kk-q73',
    subject: 'Reasoning',
    questionText:
      'नीचे दी गई सीरीज़ को देखें : 4, 4, 6, 12, 30, 90\nऊपर दी गई सीरीज़ में इस्तेमाल किए गए लॉजिक का इस्तेमाल करके और 6 से शुरू होने वाली सीरीज़ में 5वीं संख्या क्या होगी ?\n<i>Observe the following series: 4, 4, 6, 12, 30, 90. What will be the 5th number in the series made with same logic used in above series and starting with 6 ?</i>',
    options: ['45', '75', '90', '135'],
    correctIndex: 0,
  },
  {
    id: '9kk-q74',
    subject: 'Rajasthan Art & Culture',
    questionText:
      'स्थानीय परंपराओं के अनुसार, मेहोजी मांगलिया ने किसकी रक्षा करते हुए अपने प्राणों का बलिदान दिया ?\n<i>According to local traditions, Mehoji Mangaliya sacrificed his life while protecting :</i>',
    options: [
      'किले और महल / Forts and palaces',
      'मवेशी और ग्रामीण / Cattle and villagers',
      'केवल मंदिर / Temples only',
      'व्यापारिक मार्ग / Trade routes',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q75',
    subject: 'Mathematics',
    questionText:
      '49 सेमी × 33 सेमी × 24 सेमी माप वाले घनाभ के आकार के लोहे के एक ठोस टुकड़े को पिघलाकर एक ठोस गोला (Sphere) बनाया जाता है। गोले की त्रिज्या है :\n<i>A solid piece of iron in the form of a cuboid of dimensions 49 cm × 33 cm × 24 cm is melted to form a solid sphere. The radius of the sphere is :</i>',
    options: ['21 सेमी / 21 cm', '23 सेमी / 23 cm', '25 सेमी / 25 cm', '19 सेमी / 19 cm'],
    correctIndex: 0,
  },
  {
    id: '9kk-q76',
    subject: 'General Science',
    questionText:
      'निम्नलिखित में से कौन सा उभयधर्मी ऑक्साइड का उदाहरण है ?\n<i>Which one of the following is an example of amphoteric oxide ?</i>',
    options: ['CaO', 'Al₂O₃', 'CuO', 'SO₂'],
    correctIndex: 1,
  },
  {
    id: '9kk-q77',
    subject: 'Current Affairs & Tech',
    questionText:
      "'VoicERA' AI स्टैक का मुख्य उद्देश्य क्या है जिसे इंडिया AI इम्पैक्ट समिट 2026 में भाषिणी राष्ट्रीय भाषा अवसंरचना पर लॉन्च किया गया था ?\n<i>What is the primary objective of the 'VoicERA' AI stack, which was launched on the BHASHINI National Language Infrastructure at the India AI Impact Summit 2026 ?</i>",
    options: [
      'गहरे अंतरिक्ष मिशन के लिए उपग्रह आधारित ध्वनि टेलीमेट्री प्रणाली विकसित करना। / To develop satellite-based voice telemetry systems for deep-space mission.',
      'बहुभाषी आवाज-सक्षम नागरिक सेवाओं और वास्तविक समय भाषण प्रणालियों के लिए एक मुक्त-स्रोत निष्पादन परत स्थापित करना। / To establish an open-source execution layer for multilingual voice-enabled citizen services and real-time speech systems.',
      'संसद की कार्यवाही के लिए गैर-अनुसूचित भारतीय भाषाओं में वास्तविक समय में भाषा प्रतिलेखन को स्वचालित करना। / To automate real-time language transcription for parliament proceedings in non-scheduled Indian languages.',
      'उन्नत उपकरणों में ध्वनि डेटा को संसाधित करने के लिए विशेष हार्डवेयर माइक्रोप्रोसेसरों का निर्माण करना। / To build specialized hardware microprocessors for processing voice data in edge devices.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q78',
    subject: 'Mathematics',
    questionText:
      'एक परीक्षा में A ने B से 10 प्रतिशत कम अंक प्राप्त किए, B ने C से 25 प्रतिशत अधिक अंक प्राप्त किए और C ने D से 20 प्रतिशत कम अंक प्राप्त किए। यदि A ने 500 में से 360 अंक प्राप्त किए, तो D द्वारा प्राप्त अंकों का प्रतिशत था :\n<i>In an examination, A got 10% marks less than B, B got 25% marks more than C and C got 20% less than D. If A got 360 marks out of 500, the percentage of marks obtained by D was :</i>',
    options: ['70', '75', '80', '85'],
    correctIndex: 2,
  },
  {
    id: '9kk-q79',
    subject: 'Indian Geography',
    questionText:
      'लोनार एक ___________ है, जो भारत के ___________ राज्य में स्थित है।\n<i>Lonar is a ___________ that lies in ____________ state of India.</i>',
    options: [
      'लैगून झील, महाराष्ट्र / Lagoon Lake, Maharashtra',
      'क्रेटर झील, हिमाचल प्रदेश / Crater Lake, Himachal Pradesh',
      'क्रेटर झील, महाराष्ट्र / Crater Lake, Maharashtra',
      'हिमनद झील, हिमाचल प्रदेश / Glacial Lake, Himachal Pradesh',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q80',
    subject: 'Indian Polity',
    questionText:
      'भारत में किस संवैधानिक संशोधन ने शहरी स्थानीय निकायों (नगरपालिकाओं) को संवैधानिक दर्जा प्रदान किया ?\n<i>Which Constitutional Amendment granted constitutional status to Urban Local Bodies (Municipalities) in India ?</i>',
    options: [
      '74वाँ संविधान संशोधन / 74th Constitutional Amendment',
      '52वाँ संविधान संशोधन / 52nd Constitutional Amendment',
      '73वाँ संविधान संशोधन / 73rd Constitutional Amendment',
      '86वाँ संविधान संशोधन / 86th Constitutional Amendment',
    ],
    correctIndex: 0,
  },
];

const QUESTIONS_81_TO_120: Question[] = [
  {
    id: '9kk-q81',
    subject: 'Environment & Geography',
    questionText:
      'निम्नलिखित में से कौन से जलवायु परिवर्तन के परिणाम हैं ?\n(a) सुनामी\n(b) बार-बार बाढ़ आना\n(c) समुद्र के स्तर में वृद्धि\n(d) जैव विविधता की हानि\n<i>Which of the following are the consequences of climate change ?</i>',
    options: [
      'केवल (a), (c) और (d) / (a), (c) and (d) only',
      'केवल (b), (c) और (d) / (b), (c) and (d) only',
      'केवल (a), (b) और (d) / (a), (b) and (d) only',
      '(a), (b), (c) और (d) / (a), (b), (c) and (d)',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q82',
    subject: 'Indian Geography',
    questionText:
      'निम्नलिखित में से कौन-सी नदियाँ प्रायद्वीपीय भारत की अपवाह प्रणाली का हिस्सा हैं ?\n<i>Which of the following rivers are the part of drainage system of Peninsular India ?</i>',
    options: [
      'गोदावरी और चंबल नदियाँ / Godavari and Chambal Rivers',
      'तुंगभद्रा और कोसी नदियाँ / Tungabhadra and Kosi Rivers',
      'कावेरी और लोहित नदियाँ / Kaveri and Lohit Rivers',
      'तुंगभद्रा और पेनगंगा नदियाँ / Tungabhadra and Penganga Rivers',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q83',
    subject: 'General Science',
    questionText:
      'निम्नलिखित में से कौन से कथन रासायनिक समीकरणों के बारे में <b>सही</b> हैं ?\n(a) रासायनिक समीकरण एक रासायनिक अभिक्रिया को दर्शाता है।\n(b) संतुलित रासायनिक समीकरण में, प्रत्येक तत्व के परमाणुओं की संख्या दोनों तरफ समान होती है।\n(c) एक कंकाली रासायनिक समीकरण हमेशा एक संतुलित रासायनिक समीकरण का प्रतिनिधित्व करता है।\n(d) रासायनिक सूत्रों के बजाय शब्द रासायनिक समीकरण को अधिक संक्षिप्त और उपयोगी बनाते हैं।\n<i>Which of the following statements are correct about chemical equations ?</i>',
    options: [
      '(a), (b), (c) और (d) / (a), (b), (c) and (d)',
      'केवल (a), (c) और (d) / (a), (c) and (d) only',
      'केवल (a), (b) और (d) / (a), (b) and (d) only',
      'केवल (a) और (b) / (a) and (b) only',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q84',
    subject: 'Indian Geography',
    questionText:
      'नीचे दो कथन दिए गए हैं :\n<b>कथन I :</b> भारत के पूर्वी तट पर पश्चिमी तट की तुलना में हर साल अधिक संख्या में चक्रवात आते हैं।\n<b>कथन II :</b> पश्चिमी घाट अपनी कम ऊँचाई के कारण भूस्खलन का अनुभव नहीं करते हैं।\n<i>Given below are two statements — choose the most appropriate answer:</i>',
    options: [
      'कथन I और कथन II दोनों ही सत्य हैं। / Both Statement I and Statement II are true.',
      'कथन I और कथन II दोनों ही गलत हैं। / Both Statement I and Statement II are false.',
      'कथन I सही है लेकिन कथन II गलत है। / Statement I is true but Statement II is false.',
      'कथन I गलत है लेकिन कथन II सत्य है। / Statement I is false but Statement II is true.',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q85',
    subject: 'Reasoning',
    questionText:
      'एक घड़ी पहले घंटे में एक मिनट तेज़ हो जाती है, दूसरे घंटे के आखिर में दो मिनट, तीसरे घंटे के आखिर में 4 मिनट, चौथे घंटे के आखिर में आठ मिनट, और इसी तरह आगे भी। किस घंटे के आखिर में यह एक घंटे से ज़्यादा तेज़ हो जाएगी ?\n<i>A clock goes fast by one minute during the first hour, by two minutes at the end of the second hour, by 4 minutes at the end of third hour, by eight minutes by the end of fourth hour, and so on. At the end of which hour, will it be fast by just over an hour ?</i>',
    options: ['पाँचवें / Fifth', 'छठवें / Sixth', 'सातवें / Seventh', 'आठवें / Eighth'],
    correctIndex: 2,
  },
  {
    id: '9kk-q86',
    subject: 'Rajasthan Geography',
    questionText:
      'कौन-सी सिंचाई परियोजना उत्तर-पश्चिमी राजस्थान की आर्थिक “जीवनरेखा” के रूप में सर्वविदित है, जिसने इसके कृषि परिदृश्य को बदल दिया है ?\n<i>Which irrigation project is universally known as the economic “lifeline” of northwestern Rajasthan, transforming its agricultural landscape ?</i>',
    options: [
      'चंबल परियोजना / Chambal Project',
      'इंदिरा गांधी नहर परियोजना / Indira Gandhi Canal Project',
      'माही परियोजना / Mahi Project',
      'बीसलपुर परियोजना / Bisalpur Project',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q87',
    subject: 'Mathematics',
    questionText:
      'तीन पुरुषों A, B और C का औसत वजन 84 किलोग्राम है। एक अन्य पुरुष D समूह में शामिल हो जाता है और औसत अब 80 किलोग्राम हो जाता है। यदि कोई अन्य पुरुष E, जिसका वजन D की तुलना में 3 किलोग्राम अधिक है, A की जगह लेता है, तो B, C, D और E का औसत वजन 79 किलोग्राम हो जाता है। A का वजन ज्ञात करें।\n<i>The average weight of 3 men A, B and C is 84 kg. Another man D joins the group and the average now becomes 80 kg. If another man E, whose weight is 3 kg more than that of D, replaces A, then average weight of B, C, D and E becomes 79 kg. Find the weight of A.</i>',
    options: ['70 किलोग्राम / 70 kg', '72 किलोग्राम / 72 kg', '75 किलोग्राम / 75 kg', '80 किलोग्राम / 80 kg'],
    correctIndex: 2,
  },
  {
    id: '9kk-q88',
    subject: 'Computer',
    questionText:
      'DRAM को समय-समय पर रिफ्रेश करने की आवश्यकता होती है क्योंकि :\n<i>DRAM requires periodic refreshing because :</i>',
    options: [
      'यह नॉन-वोलाटाइल (स्थायी) होता है। / It is non-volatile.',
      'समय के साथ स्टोर किया गया इलेक्ट्रिक चार्ज लीक हो जाता है। / The stored electrical charge leaks over time.',
      'यह चुंबकीय डिस्क पर डेटा संग्रहीत करता है। / It stores data on magnetic disks.',
      'यह फ़्लिप-फ़्लॉप का उपयोग करता है। / It uses flip-flops.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q89',
    subject: 'Current Affairs & Sports',
    questionText:
      'भारत ने ऐची-नागोया 2026 एशियाई खेलों में कुल कितने पदक जीतकर पदक तालिका में चौथा स्थान हासिल किया ?\n<i>How many total medals did India win at the Aichi-Nagoya 2026 Asian Games to secure 4th place in the overall standings ?</i>',
    options: ['70 पदक / 70 medals', '85 पदक / 85 medals', '106 पदक / 106 medals', '150 पदक / 150 medals'],
    correctIndex: 1,
  },
  {
    id: '9kk-q90',
    subject: 'Rajasthan Economy',
    questionText:
      'रीको (RIICO - राजस्थान राज्य औद्योगिक विकास और निवेश निगम) का मुख्य उद्देश्य क्या है ?\n<i>What is the primary objective of RIICO (Rajasthan State Industrial Development and Investment Corporation) ?</i>',
    options: [
      'कृषि मूल्यों, मंडियों और उद्योगों को विनियमित करना। / To regulate agricultural prices, mandies and industries.',
      'औद्योगिक बुनियादी ढांचे का विकास करना और निवेश को बढ़ावा देना। / To develop industrial infrastructure and promote investment.',
      'पारंपरिक हस्तशिल्प और निवेश को बढ़ावा देना और उनका विपणन करना। / To promote and market traditional handicrafts and investments.',
      'पंचायती राज के निवेशों में ग्रामीण विकास कार्यक्रमों की निगरानी करना। / To monitor investments in rural development programs of Panchayati Raj.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q91',
    subject: 'Indian Polity',
    questionText:
      'कौन सी चुनाव प्रणाली राजनीतिक दलों को प्राप्त मतों के प्रतिशत के अनुपात में सीटें आवंटित करती है ?\n<i>Which electoral system allocates seats to political parties in proportion to the percentage of votes they receive ?</i>',
    options: [
      'फर्स्ट-पास्ट-द-पोस्ट (एफपीटीपी) प्रणाली / First-Past-the-Post (FPTP) System',
      'आनुपातिक प्रतिनिधित्व (पीआर) प्रणाली / Proportional Representation (PR) System',
      'दो-पक्षीय प्रणाली / Two-Party System',
      'राष्ट्रपति प्रणाली / Presidential System',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q92',
    subject: 'Rajasthan Polity',
    questionText:
      'राजस्थान राज्य निर्वाचन आयोग को निम्नलिखित के लिए चुनाव कराने का दायित्व सौंपा गया है :\n<i>Rajasthan State Election Commission is mandated to hold elections for :</i>',
    options: [
      'पंचायती राज संस्थाएँ और नगरीय निकाय / Panchayati Raj Institutions and Municipal Bodies',
      'राजस्थान राज्य विधानसभा / Rajasthan State Assembly',
      'केवल पंचायती राज संस्थाएँ / Panchayati Raj Institutions only',
      'राज्य की आवश्यकताओं के अनुसार इनमें से कोई भी संस्था / Any of the Institutions as per State requirements',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q93',
    subject: 'Mathematics',
    questionText:
      'यदि 18 और 72 का महत्तम समापवर्तक (HCF) 18 है, तो 18 और 72 का लघुत्तम समापवर्त्य (LCM) ज्ञात कीजिए।\n<i>If HCF (18, 72) = 18, then find the LCM (18, 72) ?</i>',
    options: ['3²', '2³ × 3²', '2² × 3²', '3² × 2'],
    correctIndex: 1,
  },
  {
    id: '9kk-q94',
    subject: 'Current Affairs & Environment',
    questionText:
      'हाल ही में खोजी गई पादप प्रजातियों <i>ओस्बेकिया जुबेनगार्जियाना</i> के बारे में निम्नलिखित कथनों पर विचार करें :\n<b>कथन I :</b> इस पौधे की खोज असम के मानस राष्ट्रीय उद्यान के घास के मैदानों में की गई थी।\n<b>कथन II :</b> संगीत, संस्कृति और प्रकृति संरक्षण में जुबीन गर्ग के योगदान को सम्मान देने के लिए उनका नाम दिया गया था।\n<i>Consider the following statements regarding the recently discovered plant species Osbeckia zubeengargiana :</i>',
    options: [
      'कथन I और कथन II दोनों ही सत्य हैं। / Both Statement I and Statement II are true.',
      'कथन I और कथन II दोनों ही गलत हैं। / Both Statement I and Statement II are false.',
      'कथन I सही है लेकिन कथन II गलत है। / Statement I is true but Statement II is false.',
      'कथन I गलत है लेकिन कथन II सत्य है। / Statement I is false but Statement II is true.',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q95',
    subject: 'Rajasthan Geography',
    questionText:
      'नीचे दो कथन दिए गए हैं :\n<b>कथन I :</b> इंदिरा गांधी नहर विश्व की सबसे लंबी मानव निर्मित नहर है।\n<b>कथन II :</b> ऊँचे भूभाग के कारण, इंदिरा गांधी नहर के दाहिने किनारे से निकलने वाली लिफ्ट नहरों के माध्यम से कई कस्बों और शहरों में जल की आपूर्ति की जाती है।\n<i>Given below are two statements — choose the most appropriate answer:</i>',
    options: [
      'कथन I और कथन II दोनों ही सत्य हैं। / Both Statement I and Statement II are true.',
      'कथन I और कथन II दोनों ही गलत हैं। / Both Statement I and Statement II are false.',
      'कथन I सही है लेकिन कथन II गलत है। / Statement I is true but Statement II is false.',
      'कथन I गलत है लेकिन कथन II सत्य है। / Statement I is false but Statement II is true.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q96',
    subject: 'Rajasthan Geography',
    questionText:
      'निम्नलिखित में से कौन सी राजस्थान में बनास नदी पर निर्मित एक बहुउद्देशीय परियोजना है ?\n<i>Which of the following is a multipurpose project built in Rajasthan across Banas River ?</i>',
    options: [
      'बीसलपुर परियोजना / Bisalpur Project',
      'जाखम परियोजना / Jakham Project',
      'सिद्धमुख परियोजना / Sidhmukh Project',
      'जवाई परियोजना / Jawai Project',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q97',
    subject: 'Rajasthan Current Affairs',
    questionText:
      'प्रधानमंत्री नरेंद्र मोदी ने जयपुर मेट्रो रेल परियोजना के दूसरे चरण (ऑरेंज लाइन) की आधारशिला रखी। इनमें से कौन-सा विकल्प इस प्रस्तावित मेट्रो कॉरिडोर के मुख्य भौगोलिक संरेखण और दिशा का <b>सही</b> वर्णन करता है ?\n<i>Prime Minister Narendra Modi laid the foundation stone for Phase 2 (Orange Line) of the Jaipur Metro Rail Project. Which option correctly describes the core geographical alignment and direction of this proposed metro corridor ?</i>',
    options: [
      'उत्तर-दक्षिण कॉरिडोर जो दक्षिण में प्रहलादपुरा (सीतापुरा की तरफ) को उत्तर में टोडी मोड़ (सीकर रोड) से जोड़ता है। / A North–South corridor connecting Prahladpura (Sitapura side) in the South to Todi Mod (Sikar Road) in the North.',
      'अजमेर रोड के समानांतर चलने वाला एक ईस्ट-वेस्ट कॉरिडोर, जो पश्चिम में मानसरोवर को पूर्व में ट्रांसपोर्ट नगर से जोड़ता है। / An East–West corridor connecting Mansarovar in the West to Transport Nagar in the East, running parallel to Ajmer Road.',
      'जयपुर रिंग रोड के साथ-साथ एक गोलाकार/रिंग कॉरिडोर, जो शहर की मुख्य सीमाओं को घेरेगा। / A Circular/Ring corridor running along the Jaipur Ring Road to encircle the main city limits.',
      "एक उपनगरीय शाखा लाइन जो 'वॉल्ड सिटी' (बड़ी चौपड़) को सीधे दिल्ली-जयपुर नेशनल हाईवे से जोड़ती है। / A suburban spur line connecting the Walled City (Badi Chaupar) directly to the Delhi–Jaipur National Highway.",
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q98',
    subject: 'Rajasthan Art & Culture',
    questionText:
      'निम्नलिखित में से कौन सी राजस्थान की एक प्रसिद्ध सजावटी कला है ?\n<i>Which of the following is a famous decorative art of Rajasthan ?</i>',
    options: [
      'कालीघाट पेंटिंग / Kalighat Painting',
      'मीनाकारी / Minakari',
      'वारली पेंटिंग / Warli Painting',
      'पट्टाचित्र / Pattachitra',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q99',
    subject: 'Indian Geography',
    questionText:
      'पेरियार राष्ट्रीय उद्यान __________ में स्थित है और भारत का एक प्रसिद्ध __________ है।\n<i>Periyar National Park is situated in __________ and is a famous __________ of India.</i>',
    options: [
      'केरल, बाघ अभयारण्य / Kerala, Tiger Reserve',
      'महाराष्ट्र, हाथी अभयारण्य / Maharashtra, Elephant Reserve',
      'आंध्र प्रदेश, बाघ अभयारण्य / Andhra Pradesh, Tiger Reserve',
      'मेघालय, एक सींग वाले गैंडे का अभयारण्य / Meghalaya, One-Horned Rhino Reserve',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q100',
    subject: 'Rajasthan Economy & Current Affairs',
    questionText:
      'राजस्थान रोजगार नीति 2026 के अनुसार, राजस्थान में बेरोजगारी दर __________ दर्ज की गई, जो राष्ट्रीय औसत से __________ है।\n<i>According to Rajasthan Employment Policy 2026, Rajasthan reported an unemployment rate of __________ which is __________ than the national average.</i>',
    options: [
      '4.2%, अधिक / 4.2%, higher',
      '4.2%, कम / 4.2%, lower',
      '3.2%, अधिक / 3.2%, higher',
      '3.2%, कम / 3.2%, lower',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q101',
    subject: 'Rajasthan Economy',
    questionText:
      'निम्नलिखित में से किसे राजस्थान राज्य के बजट में “पूंजीगत व्यय” का एक घटक माना जाता है ?\n<i>Which of the following is considered a component of “Capital Expenditure” in the Rajasthan State Budget ?</i>',
    options: [
      'सरकारी कर्मचारियों का वेतन और पेंशन / Salaries and pensions of government employees',
      'राज्य ऋण पर ब्याज का भुगतान / Interest payments on state debt',
      'किसानों को दी जाने वाली सब्सिडी / Subsidies provided to farmers',
      'सड़कों और सिंचाई बांधों जैसे बुनियादी ढांचे का निर्माण / Creation of infrastructure like roads and irrigation dams',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q102',
    subject: 'Rajasthan Geography',
    questionText:
      'राजस्थान की निम्नलिखित में से कौन-सी मिट्टी चिका से प्रमुख रूप से युक्त है ?\n<i>Which of the following soils of Rajasthan is cheeka dominated ?</i>',
    options: [
      'जलोढ़ मिट्टी / Alluvial Soil',
      'काली मिट्टी / Black Soil',
      'मरुस्थलीय मिट्टी / Desert Soil',
      'लाल मिट्टी / Red Soil',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q103',
    subject: 'General Science & First Aid',
    questionText:
      'वयस्कों में CPR के दौरान, हाथों को छाती के बीच में, स्टर्नम (छाती की हड्डी) के निचले आधे हिस्से पर रखा जाता है, क्योंकि यह स्थिति :\n<i>During adult CPR, the hands are placed on the center of the chest, over the lower half of the sternum, because this position :</i>',
    options: [
      'देखभाल करने वाले के लिए सबसे आसान है / Is the easiest to reach by the caregiver',
      'पसलियों और अंगों की चोट के जोखिम को कम करते हुए हृदय को प्रभावी ढंग से दबाती है / Effectively compresses the heart while reducing the risk of injury to ribs and organs.',
      'सीधे पेट के ऊपर है और चोट के जोखिम को कम करती है / Is directly over the stomach and reduces risk of injury',
      'फेफड़ों पर दबाव से बचाती है और शरीर के लिए आसान है / Avoids pressure on the lungs and easy on the body',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q104',
    subject: 'Rajasthan History',
    questionText:
      'सीकर किसान आंदोलन के व्यापक प्रभाव के बारे में निम्नलिखित में से कौन सा कथन सही <b>नहीं</b> है ?\n<i>Which of the following statements regarding the wider impact of the Sikar Peasant Movement is NOT correct ?</i>',
    options: [
      'महात्मा गांधी ने हरिजन पत्रिका में एक लेख के माध्यम से किसानों के प्रति सहानुभूति व्यक्त की। / Mahatma Gandhi expressed sympathy for the peasants through an article in Harijan.',
      'इस आंदोलन को सिंगापुर, न्यूज़ीलैंड, ऑस्ट्रेलिया और इंग्लैंड जैसे देशों में अंतर्राष्ट्रीय प्रचार मिला। / The movement received international publicity in countries such as Singapore, New Zealand, Australia and England.',
      'इस मुद्दे को ब्रिटिश संसद में कई प्रश्नों के माध्यम से बार-बार उठाया गया था। / The issue was raised repeatedly in the British Parliament through several questions.',
      'आंदोलन कुडान गाँव तक ही सीमित रहा और शेखावाटी के अन्य हिस्सों में नहीं फैला। / The movement remained confined to Kudan village and did not spread to other parts of Shekhawati.',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q105',
    subject: 'Reasoning',
    questionText:
      'निम्नलिखित श्रेणी को सबसे उपयुक्त विकल्प का चयन करके पूर्ण कीजिए :\nZXU, YWT, WUR, TRO, <u> ? </u>.\n<i>Complete the following series with the most appropriate option :</i>',
    options: ['RPN', 'SPL', 'PNK', 'QOL'],
    correctIndex: 2,
  },
  {
    id: '9kk-q106',
    subject: 'Indian Polity',
    questionText:
      'सूची-I में सरकार के निम्नलिखित संगठनों को सूची-II में दिए गए उनके संवैधानिक प्राधिकरणों के प्राथमिक कार्यों के साथ मिलान करें।\n<i>Match the following Organs of Government in List-I with their Constitutional Authority primary functions in List-II.</i>',
    matchTable: {
      leftHeader: 'सूची-I (सरकार के संगठन / Organs)',
      rightHeader: 'सूची-II (प्राथमिक कार्य / Functions)',
      rows: [
        { left: '(a) विधानमंडल / Legislature', right: '(i) कानून लागू करना / Implements laws' },
        { left: '(b) कार्यपालिका / Executive', right: '(ii) कानून बनाना / Makes laws' },
        {
          left: '(c) न्यायपालिका / Judiciary',
          right: '(iii) संविधान की व्याख्या करना और विवादों का निपटारा करना / Interprets the Constitution and settles disputes',
        },
        { left: '(d) संविधान / Constitution', right: '(iv) देश का सर्वोच्च कानून / Supreme law of the country' },
      ],
    },
    options: [
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
      '(a)-(i), (b)-(ii), (c)-(iv), (d)-(iii)',
      '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q107',
    subject: 'Rajasthan Economy',
    questionText:
      'राजस्थान की अर्थव्यवस्था में कृषि क्षेत्र की प्राथमिक विशेषता क्या है ?\n<i>Which is the primary characteristic of the agricultural sector in the economy of Rajasthan ?</i>',
    options: [
      'मशीनीकृत व्यावसायिक खेती / Mechanized Commercial Farming',
      'दक्षिण-पश्चिम मानसून और जलवायु कृषि पर उच्च निर्भरता / High Dependency on Southwest Monsoon and Climate Agriculture',
      'सभी जिलों में प्रति एकड़ व्यापक नहर सिंचाई / Extensive per-acre canal irrigation across all districts.',
      'बागानी फसलों का प्रभुत्व / Dominance of Plantation Crops',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q108',
    subject: 'Rajasthan Current Affairs',
    questionText:
      "एग्रीस्टैक के हिस्से के रूप में राजस्थान में 2024 से 2025 तक लागू की गई किसान रजिस्ट्री योजना के तहत, डिजिटल पंजीकरण के दौरान एक किसान की पहचान मुख्य रूप से कैसे प्रमाणित की जाती है, और इसका उद्देश्य क्या है ?\n<i>Under the Farmer Registry scheme implemented in Rajasthan from 2024 to 2025 as part of AgriStack, how is a farmer's identity primarily authenticated during digital registration, and what is its purpose ?</i>",
    options: [
      'तहसीलदार कार्यालय में ऑफलाइन भौतिक दस्तावेज़ जमा करने के माध्यम से; पत्र वितरण के लिए एक किसान आई.डी. निर्धारित करना। / Through offline physical document submission at the Tehsildar office; To assign a Farmer ID for letters delivery',
      'बायोमेट्रिक या ओ.टी.पी. आधारित आधार ई.के.वाई.सी. (और जन आधार सत्यापन) के माध्यम से; सब्सिडी वितरण के लिए एक विशिष्ट किसान आई.डी. निर्धारित करना। / Through biometric or OTP-based Aadhaar eKYC (and Jan Aadhaar verification); To assign a unique Farmer ID for subsidy delivery',
      'पोर्टल पर अपलोड किए गए स्व-सत्यापित हलफनामे के माध्यम से; राशन कार्ड प्रदान करने के लिए। / Through a self-attested affidavit uploaded on the portal; To provide a ration card',
      'स्थानीय सरपंच द्वारा भौतिक सत्यापन के माध्यम से; एक विशिष्ट किसान पहचान पत्र प्रदान करना। / Through physical verification by the local Sarpanch; To assign a unique Farmer ID',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q109',
    subject: 'Mathematics',
    questionText:
      'रवि, विजय से दोगुना कुशल है। दोनों मिलकर किसी कार्य को 14 दिनों में पूरा करते हैं। विजय अकेले उसी कार्य को कितने दिनों में पूरा कर सकता है ?\n<i>Ravi is twice as efficient as Vijay. Together, they finish the work in 14 days. In how many days can Vijay alone do the same work ?</i>',
    options: ['16 दिन / 16 days', '21 दिन / 21 days', '32 दिन / 32 days', '42 दिन / 42 days'],
    correctIndex: 3,
  },
  {
    id: '9kk-q110',
    subject: 'Rajasthan Polity & History',
    questionText:
      'राजस्थान के अधिकांश जिलों के जाटों को किस वर्ष राज्य की अन्य पिछड़ा वर्ग (OBC) सूची में शामिल किया गया था, जो राज्य में जाति-आधारित राजनीतिक लामबंदी के लिहाज से एक महत्वपूर्ण विकास था ?\n<i>In which year were Jats from most districts of Rajasthan included in the State’s Other Backward Classes (OBC) list, marking a significant development in the state’s caste-based political mobilization ?</i>',
    options: ['1995', '1997', '1999', '2002'],
    correctIndex: 2,
  },
  {
    id: '9kk-q111',
    subject: 'Reasoning',
    questionText:
      'एक परिवार में, A, B का भाई है। C, A की बेटी है। D, B का पिता है। D का C से क्या संबंध है ?\n<i>In a family, A is the brother of B. C is the daughter of A. D is the father of B. How is D related to C ?</i>',
    options: ['चाचा/मामा / Uncle', 'दादा / Grandfather', 'पिता / Father', 'भाई / Brother'],
    correctIndex: 1,
  },
  {
    id: '9kk-q112',
    subject: 'Indian & Rajasthan Polity',
    questionText:
      'निम्नलिखित में से कौन सी नियुक्ति के संबंध में राज्यपाल की कार्यकारी शक्ति <b>नहीं</b> है ?\n<i>Which of the following is not an executive power of the Governor with respect to appointments ?</i>',
    options: [
      'राज्य के महाधिवक्ता / Advocate General of the State',
      'राज्य लोक सेवा आयोग के अध्यक्ष / Chairman of the State Public Service Commission',
      'राज्य के मुख्य सचिव / Chief Secretary of the State',
      'राज्य चुनाव आयुक्त / State Election Commissioner',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q113',
    subject: 'Rajasthan Geography',
    questionText:
      '2011 की जनगणना के अनुसार राजस्थान के निम्नलिखित जिलों को उनके जनसंख्या घनत्व के आरोही क्रम (बढ़ते क्रम) में व्यवस्थित कीजिए।\n(a) बीकानेर   (b) बाड़मेर   (c) जयपुर   (d) भीलवाड़ा\n<i>Arrange the following districts of Rajasthan in ascending order of their population density according to 2011 census.</i>',
    options: [
      '(c), (b), (d), (a)',
      '(a), (b), (c), (d)',
      '(b), (a), (d), (c)',
      '(a), (b), (d), (c)',
    ],
    correctIndex: 3,
  },
  {
    id: '9kk-q114',
    subject: 'General Science & Health',
    questionText:
      'निम्नलिखित में से कौन मांसपेशियों को लम्बा करता है और जोड़ों के आसपास गति की सीमा को बढ़ाता है ?\n<i>Which of the following, lengthens muscles and increases the range of motion around joints ?</i>',
    options: [
      'नियमित स्ट्रेचिंग व्यायाम / Regular stretching exercises',
      'बहुत भारी वजन उठाना / Lifting very heavy weights',
      'बार-बार छोटी दूरी की तेज़ दौड़ (sprints) लगाना / Repeated short sprints',
      'प्रोटीन का अधिक सेवन करना / Eating more protein',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q115',
    subject: 'General Science',
    questionText:
      'निम्नलिखित में से कौन सा कथन समजातीय श्रेणी के बारे में <b>सही</b> है ?\n<i>Which one of the following statements is correct about homologous series ?</i>',
    options: [
      'जैसे-जैसे किसी भी समजातीय श्रेणी में आणविक द्रव्यमान बढ़ता है, रासायनिक गुणों में क्रमिक परिवर्तन देखा जाता है। / As the molecular mass increases in any homologous series, a gradation in chemical properties is seen.',
      'समजातीय श्रेणी में बढ़ते आणविक द्रव्यमान के साथ गलनांक और क्वथनांक बढ़ जाते हैं। / The melting and boiling points increase with increasing molecular mass in homologous series.',
      'समजातीय श्रृंखला में बढ़ते आणविक द्रव्यमान के साथ गलनांक और क्वथनांक कम हो जाते हैं। / The melting and boiling points decrease with increasing molecular mass in homologous series.',
      'किसी विशेष विलायक में घुलनशीलता जैसे भौतिक गुण किसी भी समजातीय श्रेणी में समान रहते हैं। / The physical properties such as solubility in a particular solvent remain same in any homologous series.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q116',
    subject: 'General Science & First Aid',
    questionText:
      'एक कार्यकर्ता ऊँचाई से गिर जाता है और उसे रीढ़ की हड्डी में चोट लग सकती है, लेकिन वह होश में है और सांस ले रहा है। सबसे सुरक्षित तत्काल कार्रवाई है :\n<i>A worker falls from a height and may have a spinal injury but is conscious and breathing. The safest immediate action is to :</i>',
    options: [
      'एम्बुलेंस के आने तक व्यक्ति को सीधा रखें। / Position the person upright until the arrival of ambulance.',
      'व्यक्ति को तुरंत आरामदायक बिस्तर पर ले जाएँ। / Move the person to a comfortable bed immediately.',
      'उस व्यक्ति को स्थिर रखें और सिर व गर्दन को हिलने-डुलने न दें। / Keep the person still and immobilize the head and neck.',
      'जितनी जल्दी हो सके, एक असरदार दर्द-निवारक दवा दें। / Prescribe a potent painkiller as soon as possible.',
    ],
    correctIndex: 2,
  },
  {
    id: '9kk-q117',
    subject: 'General Awareness',
    questionText:
      "नशीली दवाओं के दुरुपयोग के संदर्भ में, ‘सहनशीलता’ का अर्थ है :\n<i>In the context of drug abuse, ‘tolerance’ means :</i>",
    options: [
      'शरीर दवा को पूरी तरह से अस्वीकार कर देता है। / The body rejects the drug completely.',
      'वही असर पाने के लिए ज़्यादा मात्रा की ज़रूरत होती है। / Increasing amounts are needed for the same effect.',
      'समय के साथ दवा कम नुकसानदायक हो जाती है। / The drug becomes less harmful over time.',
      'निकासी के लक्षण खत्म हो गए हैं। / Withdrawal symptoms have ended.',
    ],
    correctIndex: 1,
  },
  {
    id: '9kk-q118',
    subject: 'General Science',
    questionText:
      "एक चमकीले भूरे रंग का तत्व 'X' हवा में गर्म होने पर काला हो जाता है। तत्व और काले रंग का यौगिक इस प्रकार हैं :\n<i>A shiny brown coloured element ‘X’ on heating in air becomes black in colour. The element and the black colour compound are :</i>",
    options: [
      'कॉपर, कॉपर ऑक्साइड / Copper, copper oxide',
      'कॉपर, कॉपर सल्फेट / Copper, copper sulphate',
      'सोना, गोल्ड ऑक्साइड / Gold, gold oxide',
      'कॉपर, कॉपर नाइट्रेट / Copper, copper nitrate',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q119',
    subject: 'General Science',
    questionText:
      'निम्नलिखित में से कौन सा प्रतिस्थापन अभिक्रिया का एक उदाहरण है ?\n<i>Which one of the following is an example of substitution reaction ?</i>',
    options: [
      'CH₄ + Cl₂ → CH₃Cl + HCl (सूर्य के प्रकाश की उपस्थिति में / in the presence of sunlight)',
      'CH₄ + 2O₂ → CO₂ + 2H₂O',
      'C₂H₄ + H₂ → C₂H₆',
      'CH₃COOH + NaOH → CH₃COONa + H₂O',
    ],
    correctIndex: 0,
  },
  {
    id: '9kk-q120',
    subject: 'Rajasthan History',
    questionText:
      "कविराज श्यामल दास को 'केसर-ए-हिंद' की उपाधि किसने प्रदान की थी ?\n<i>Who conferred the title of 'Kesar-e-Hind' on Kaviraj Shyamal Das ?</i>",
    options: [
      'महाराणा शंभू सिंह / Maharana Shambhu Singh',
      'महाराणा सज्जन सिंह / Maharana Sajjan Singh',
      'ब्रिटिश भारत सरकार / The British Indian Government',
      'मुग़ल सम्राट / The Mughal Emperor',
    ],
    correctIndex: 2,
  },
];

export const CET_2026_9KK_PAPER: ExamPaper = {
  id: 'rssb-cet-12th-2026-9kk',
  title: 'RSSB CET Senior Secondary (12th) 2026 — Official Paper (9KK)',
  category: 'pyq',
  board: 'RSSB',
  examName: 'CET Senior Secondary (12th)',
  year: 2026,
  shiftOrDate: '03 Dec 2026 • Phase VI (9KK)',
  durationMinutes: 150,
  hasOptionE: true,
  marking: {
    positiveMarks: 2,
    negativeMarkingEnabled: true,
    negativeMarks: 0.66,
    deletedBonusEnabled: true,
  },
  source: 'sample',
  questions: [...QUESTIONS_1_TO_40, ...QUESTIONS_41_TO_80, ...QUESTIONS_81_TO_120],
};
