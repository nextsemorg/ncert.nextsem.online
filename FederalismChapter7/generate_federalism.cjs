const fs = require('fs');
const path = require('path');

// Raw 100 questions on Chapter 7: Federalism (संघवाद)
// Index 0 in options_hi / options_en is always the correct option initially,
// which we will shuffle using Fisher-Yates and assign a randomized `correct` index.
const rawQuestions = [
  // 1-10: Introduction, Maps, Concept of Federalism, USSR, West Indies
  {
    id: 1,
    q_hi: "स्वतंत्रता के समय (1947) भारत में ब्रिटिश सरकार ने प्रांतों का गठन मुख्य रूप से किस आधार पर किया था?",
    q_en: "At the time of independence in 1947, on what primary basis had the British government organized provinces in India?",
    options_hi: ["प्रशासनिक सुविधा (Administrative convenience)", "भाषाई एकरूपता", "धार्मिक बहुलता", "सांस्कृतिक समानता"],
    options_en: ["Administrative convenience", "Linguistic homogeneity", "Religious majority", "Cultural commonality"],
    explanation_hi: "एनसीईआरटी अध्याय 7 के अनुसार, ब्रिटिश सरकार ने प्रांतों का गठन केवल प्रशासनिक सुविधा के लिए किया था।",
    explanation_en: "According to NCERT Chapter 7, the British government had organized provinces solely for administrative convenience."
  },
  {
    id: 2,
    q_hi: "स्वतंत्रता के बाद 'मैसूर' (Mysore) राज्य का नाम बदलकर क्या रखा गया?",
    q_en: "After independence, the erstwhile State of 'Mysore' was renamed as what?",
    options_hi: ["कर्नाटक (Karnataka)", "तमिलनाडु", "केरल", "आंध्र प्रदेश"],
    options_en: ["Karnataka", "Tamil Nadu", "Kerala", "Andhra Pradesh"],
    explanation_hi: "मैसूर राज्य का नाम बदलकर कर्नाटक किया गया था।",
    explanation_en: "The State of Mysore was renamed Karnataka according to the wishes of its people."
  },
  {
    id: 3,
    q_hi: "स्वतंत्रता के बाद 'मद्रास' (Madras) राज्य का नाम बदलकर क्या किया गया?",
    q_en: "After independence, the State of 'Madras' was renamed as what?",
    options_hi: ["तमिलनाडु (Tamil Nadu)", "कर्नाटक", "तेलंगाना", "ओडिशा"],
    options_en: ["Tamil Nadu", "Karnataka", "Telangana", "Odisha"],
    explanation_hi: "मद्रास राज्य का नाम परिवर्तित करके तमिलनाडु रखा गया।",
    explanation_en: "The State of Madras was renamed Tamil Nadu."
  },
  {
    id: 4,
    q_hi: "1989 के बाद सोवियत संघ (USSR) के टूटने का एक प्रमुख कारण क्या था?",
    q_en: "What was one of the prime reasons for the disintegration of the USSR after 1989?",
    options_hi: ["सत्ताओं का अत्यधिक केंद्रीकरण और रूस का अन्य संस्कृतियों पर प्रभुत्व", "कम्युनिस्ट पार्टी का अभाव", "अत्यधिक संघीय स्वायत्तता", "सैनिक बलों की कमी"],
    options_en: ["Excessive centralisation of power and domination of Russia over other cultures", "Absence of a communist party", "Excessive regional autonomy", "Shortage of armed forces"],
    explanation_hi: "सोवियत संघ के विखंडन का मुख्य कारण सत्ता का अत्यधिक केंद्रीकरण और उज्बेकिस्तान जैसे भाषाई व सांस्कृतिक क्षेत्रों पर रूस का एकतरफा प्रभुत्व था।",
    explanation_en: "The excessive centralisation of power and Russian domination over diverse cultural/linguistic regions caused the collapse."
  },
  {
    id: 5,
    q_hi: "निम्नलिखित में से किन देशों को संघीय ढांचा विफल होने के कारण देश के विभाजन का सामना करना पड़ा?",
    q_en: "Which of the following federations had to face division/breakup of the country?",
    options_hi: ["चेकोस्लोवाकिया, यूगोस्लाविया और पाकिस्तान", "स्विट्जरलैंड और बेल्जियम", "भारत और अमेरिका", "जर्मनी और ऑस्ट्रेलिया"],
    options_en: ["Czechoslovakia, Yugoslavia, and Pakistan", "Switzerland and Belgium", "India and the USA", "Germany and Australia"],
    explanation_hi: "चेकोस्लोवाकिया, यूगोस्लाविया और पाकिस्तान सभी महासंघ थे, जिन्हें अंततः विभाजन का सामना करना पड़ा।",
    explanation_en: "Czechoslovakia, Yugoslavia, and Pakistan were all federations that failed to stay united and fractured."
  },
  {
    id: 6,
    q_hi: "कनाडा में किन दो भाषाई क्षेत्रों के बीच विभाजन का गंभीर संकट खड़ा हुआ था?",
    q_en: "In Canada, a severe threat of breakup arose between which two linguistic regions?",
    options_hi: ["अंग्रेजी-भाषी और फ्रेंच-भाषी क्षेत्र", "स्पेनिश और जर्मन भाषी क्षेत्र", "इतालवी और डच भाषी क्षेत्र", "रूसी और चीनी भाषी क्षेत्र"],
    options_en: ["English-speaking and French-speaking regions", "Spanish-speaking and German-speaking regions", "Italian and Dutch speaking regions", "Russian and Chinese speaking regions"],
    explanation_hi: "कनाडा में अंग्रेजी-भाषी तथा फ्रेंच-भाषी (क्यूबेक) क्षेत्रों के बीच अलगाव का संकट खड़ा हो गया था।",
    explanation_en: "Canada came very close to breaking up along English-speaking and French-speaking (Quebec) cultural lines."
  },
  {
    id: 7,
    q_hi: "वेस्टइंडीज का महासंघ (Federation of West Indies) किस वर्ष अस्तित्व में आया था?",
    q_en: "In which year did the Federation of West Indies come into being?",
    options_hi: ["1958", "1962", "1973", "1947"],
    options_en: ["1958", "1962", "1973", "1947"],
    explanation_hi: "ब्रिटिश औपनिवेशिक शासन के बाद 1958 में वेस्टइंडीज महासंघ की स्थापना हुई थी।",
    explanation_en: "The Federation of West Indies was established under British aegis in 1958."
  },
  {
    id: 8,
    q_hi: "वेस्टइंडीज का महासंघ औपचारिक रूप से किस वर्ष विघटित (dissolved) हो गया?",
    q_en: "In which year was the Federation of West Indies formally dissolved?",
    options_hi: ["1962", "1958", "1973", "1989"],
    options_en: ["1962", "1958", "1973", "1989"],
    explanation_hi: "कमजोर केंद्र, स्वतंत्र अर्थव्यवस्थाओं और इकाइयों की राजनीतिक प्रतिद्वंद्विता के कारण 1962 में यह महासंघ टूट गया।",
    explanation_en: "A weak center and fierce political competition between autonomous island units led to its dissolution in 1962."
  },
  {
    id: 9,
    q_hi: "1973 में किस संधि के द्वारा कैरेबियाई द्वीपों ने 'कैरेबियन कम्युनिटी' (CARICOM) की स्थापना की?",
    q_en: "Through which treaty in 1973 did Caribbean islands establish the Caribbean Community (CARICOM)?",
    options_hi: ["चिगुआरामास की संधि (Treaty of Chiguaramas)", "मॉन्ट्रियल संधि", "रियो घोषणा", "वर्साय की संधि"],
    options_en: ["Treaty of Chiguaramas", "Montreal Treaty", "Rio Declaration", "Treaty of Versailles"],
    explanation_hi: "1973 में चिगुआरामास की संधि (Treaty of Chiguaramas) द्वारा कैरेबियन कम्युनिटी स्थापित हुई।",
    explanation_en: "In 1973, by the Treaty of Chiguaramas, the independent island nations formed the Caribbean Community."
  },
  {
    id: 10,
    q_hi: "कैरेबियन कम्युनिटी की अनोखी संघीय विशेषता क्या है?",
    q_en: "What unique supra-national governance feature does the Caribbean Community possess?",
    options_hi: ["साझा विधायिका, सर्वोच्च न्यायालय, मुद्रा और सदस्य देशों के शासनाध्यक्षों की साझा कार्यपालिका", "एक ही राष्ट्रपति और एकात्मक संसद", "पूर्ण सैन्य तानाशाही", "सदस्य देशों के बीच सीमाओं का पूर्ण उन्मूलन"],
    options_en: ["Common legislature, supreme court, common currency, and joint executive of heads of govt", "Single president with a unitary parliament", "Total military junta", "Complete eradication of domestic borders"],
    explanation_hi: "कैरेबियाई द्वीप न तो पूरी तरह एक देश बनकर रह सकते हैं और न ही पूरी तरह अलग रह सकते हैं; उनकी साझा संस्थाएं हैं।",
    explanation_en: "They instituted joint authorities—common legislature, supreme court, common currency, and shared executive."
  },

  // 11-20: Nature of Federalism, Identities, Nigerian Case
  {
    id: 11,
    q_hi: "संघवाद (Federalism) मूल रूप से किन दो स्तरों की सरकारों को समायोजित करने की संस्थागत व्यवस्था है?",
    q_en: "Essentially, federalism is an institutional mechanism designed to accommodate which two levels of polities?",
    options_hi: ["राष्ट्रीय स्तर और क्षेत्रीय/प्रांतीय स्तर", "वैश्विक स्तर और स्थानीय पंचायत", "सेना और न्यायपालिका", "कॉर्पोरेट और ट्रेड यूनियन"],
    options_en: ["National level and regional/state level", "Global level and local panchayats", "Military and judiciary", "Corporates and trade unions"],
    explanation_hi: "संघवाद दो स्तरों की राजनीतिक व्यवस्थाओं—एक राष्ट्रीय स्तर और दूसरी क्षेत्रीय/प्रांतीय स्तर—को संयोजित करता है।",
    explanation_en: "Federalism accommodates two sets of polities—one at national level and the other at regional level."
  },
  {
    id: 12,
    q_hi: "भारतीय संघवाद में नागरिकों की नागरिकता की क्या व्यवस्था है?",
    q_en: "What system of citizenship exists for citizens in the Indian federation?",
    options_hi: ["एकल नागरिकता (Single Citizenship)", "दोहरी नागरिकता (राज्य और राष्ट्र दोनों की)", "तिहरी नागरिकता", "राज्य स्तर पर कोई नागरिकता नहीं"],
    options_en: ["Single citizenship", "Dual citizenship (both state and national)", "Triple citizenship", "No citizenship status at state level"],
    explanation_hi: "अमेरिका जैसे कुछ देशों में दोहरी नागरिकता है, जबकि भारत में केवल एकल नागरिकता (Single Citizenship) का प्रावधान है।",
    explanation_en: "Unlike the US which has dual citizenship, India provides strictly for a single uniform citizenship."
  },
  {
    id: 13,
    q_hi: "संघीय व्यवस्था में लोगों की दोहरी पहचान (two sets of identities) से क्या तात्पर्य है?",
    q_en: "In a federal system, what is meant by citizens having two sets of identities and loyalties?",
    options_hi: ["लोग अपने क्षेत्र (जैसे गुजराती/झारखंडी) से भी जुड़े होते हैं और राष्ट्र (भारतीय) से भी", "धार्मिक और व्यावसायिक पहचान", "जातीय और भाषाई पहचान", "घरेलू और अंतरराष्ट्रीय पहचान"],
    options_en: ["Citizens belong to their region (e.g. Gujarati/Jharkhandi) as well as to the nation (Indian)", "Religious and professional identity", "Caste and linguistic identity", "Domestic and international identity"],
    explanation_hi: "संघवाद में नागरिक अपने क्षेत्र व राज्य से भी निष्ठा रखते हैं और समग्र राष्ट्र के प्रति भी समर्पित होते हैं।",
    explanation_en: "Citizens retain loyalties to both their regional cultural entity and the overarching nation-state."
  },
  {
    id: 14,
    q_hi: "एक संघीय व्यवस्था में केंद्र और राज्यों के बीच अधिकारों के विवादों का निपटारा कौन करता है?",
    q_en: "In a federal polity, who resolves legal disputes over division of power between Centre and States?",
    options_hi: ["स्वतंत्र न्यायपालिका (Independent Judiciary)", "राष्ट्रपति", "प्रधानमंत्री कार्यालय", "सेना प्रमुख"],
    options_en: ["Independent Judiciary", "The President", "Prime Minister's Office", "Chief of Armed Forces"],
    explanation_hi: "संविधान के अंतर्गत शक्तियों के विभाजन पर विवादों को हल करने का अधिकार केवल स्वतंत्र न्यायपालिका के पास है।",
    explanation_en: "An independent judiciary has the constitutional power to resolve jurisdictional conflicts over powers."
  },
  {
    id: 15,
    q_hi: "1914 तक नाइजीरिया पर ब्रिटिश शासन के तहत प्रशासनिक स्थिति क्या थी?",
    q_en: "Until 1914, what was the administrative status of Nigeria under British colonial rule?",
    options_hi: ["उत्तरी नाइजीरिया और दक्षिणी नाइजीरिया दो अलग-अलग ब्रिटिश उपनिवेश थे", "नाइजीरिया एक एकीकृत गणराज्य था", "नाइजीरिया फ्रांसीसी कॉलोनी था", "नाइजीरिया संयुक्त राष्ट्र ट्रस्टीशिप था"],
    options_en: ["Northern and Southern Nigeria were two separate British colonies", "Nigeria was a unified republic", "Nigeria was a French colony", "Nigeria was a UN trusteeship"],
    explanation_hi: "1914 तक उत्तरी और दक्षिणी नाइजीरिया दो स्वतंत्र अलग-अलग ब्रिटिश उपनिवेश थे।",
    explanation_en: "Till 1914, Northern and Southern Nigeria were administered as two distinct British colonies."
  },
  {
    id: 16,
    q_hi: "1950 के किस सम्मेलन में नाइजीरियाई नेताओं ने एक संघीय संविधान बनाने का निर्णय लिया?",
    q_en: "At which 1950 constitutional conference did Nigerian leaders decide to adopt a federal constitution?",
    options_hi: ["इबादान सम्मेलन (Ibadan Constitutional Conference)", "लागोस सम्मेलन", "अबूजा सम्मेलन", "लंदन गोलमेज सम्मेलन"],
    options_en: ["Ibadan Constitutional Conference", "Lagos Conference", "Abuja Conference", "London Round Table Conference"],
    explanation_hi: "1950 के इबादान संवैधानिक सम्मेलन (Ibadan Conference) में नाइजीरियाई नेताओं ने संघीय संविधान का फैसला लिया।",
    explanation_en: "At the 1950 Ibadan Constitutional Conference, Nigerian leaders decided to form a federal framework."
  },
  {
    id: 17,
    q_hi: "नाइजीरिया के तीन प्रमुख जातीय समूह—योरूबा, इबो और हौसा-फुलानी—क्रमशः किन क्षेत्रों पर नियंत्रण रखते थे?",
    q_en: "Which regions of Nigeria were controlled by its three dominant ethnic groups—Yoruba, Ibo, and Hausa-Fulani?",
    options_hi: ["पश्चिम, पूर्व और उत्तर (West, East, and North respectively)", "उत्तर, दक्षिण और मध्य", "केवल तटीय शहर", "पूर्व, पश्चिम और दक्षिण"],
    options_en: ["West, East, and North respectively", "North, South, and Central", "Only coastal cities", "East, West, and South"],
    explanation_hi: "योरूबा पश्चिम पर, इबो पूर्व पर और हौसा-फुलानी उत्तर क्षेत्र पर नियंत्रण रखते थे।",
    explanation_en: "Yoruba controlled the West, Ibo the East, and Hausa-Fulani dominated the North."
  },
  {
    id: 18,
    q_hi: "1979 के नाइजीरियाई संविधान में पुलिस व्यवस्था के संबंध में क्या प्रावधान किया गया?",
    q_en: "In the military-supervised 1979 Nigerian constitution, what rule was imposed regarding policing?",
    options_hi: ["किसी भी राज्य को अपनी नागरिक पुलिस रखने की अनुमति नहीं दी गई", "प्रत्येक राज्य को सेना रखने का अधिकार मिला", "पुलिस को पूरी तरह समाप्त कर दिया गया", "केवल स्थानीय जनजातियों को पुलिसिंग सौंपी गई"],
    options_en: ["No state was allowed to have any civil police of its own", "Every state was granted its own army", "Police forces were completely abolished", "Only local tribes handled policing"],
    explanation_hi: "1979 के सैन्य-निर्देशित संविधान में किसी भी प्रांत/राज्य को अपनी सिविल पुलिस रखने की अनुमति नहीं थी।",
    explanation_en: "In the 1979 military constitution, no state was permitted to maintain any separate civil police force."
  },
  {
    id: 19,
    q_hi: "नाइजीरिया में 1999 में लोकतंत्र की पुनर्स्थापना के बाद संघीय तनाव का मुख्य आर्थिक कारण क्या रहा है?",
    q_en: "Following the restoration of democracy in Nigeria in 1999, what has been the primary economic source of federal conflict?",
    options_hi: ["तेल संसाधनों (oil resources) से होने वाले राजस्व पर नियंत्रण का विवाद", "कृषि भूमि का राष्ट्रीयकरण", "विदेशी पर्यटकों पर कर", "सूचना प्रौद्योगिकी का केंद्रीकरण"],
    options_en: ["Conflict over who controls revenues from oil resources", "Nationalization of farmland", "Taxes on foreign tourists", "Centralization of IT sector"],
    explanation_hi: "स्थानीय जातीय समुदाय अपने क्षेत्रों के तेल संसाधनों पर केंद्र सरकार के एकाधिकार का कड़ा विरोध करते हैं।",
    explanation_en: "Local ethnic communities resist federal central control over wealth generated from petroleum reserves."
  },
  {
    id: 20,
    q_hi: "नाइजीरिया का उदाहरण संघवाद के संदर्भ में किस प्रमुख खतरे को प्रदर्शित करता है?",
    q_en: "What fundamental risk does the Nigerian federation illustrate regarding federal governance?",
    options_hi: ["धार्मिक, जातीय और आर्थिक मतभेदों का एक साथ परस्पर उलझ जाना (overlap of cleavages)", "अत्यधिक शिक्षा", "कम्युनिस्ट क्रांति", "न्यायपालिका की अत्यधिक शक्ति"],
    options_en: ["Harmful overlap of religious, ethnic, and economic cleavages among constituent units", "Excessive literacy", "Communist revolution", "Hyperactive judiciary"],
    explanation_hi: "नाइजीरिया दर्शाता है कि यदि इकाइयों में आपसी विश्वास न हो और धार्मिक, जातीय व आर्थिक अंतर आपस में मिल जाएं, तो संघीय ढांचा भी एकता नहीं ला पाता।",
    explanation_en: "Nigeria demonstrates that without mutual trust, overlapping ethnic, religious, and economic fissures destabilize federal unity."
  },

  // 21-30: Indian Constitution, Article 1, Division of Powers, Three Lists
  {
    id: 21,
    q_hi: "भारतीय संविधान के अनुच्छेद 1 में भारत को किस रूप में परिभाषित किया गया है?",
    q_en: "How does Article 1 of the Indian Constitution describe India?",
    options_hi: ["राज्यों का संघ (Union of States)", "राज्यों का महासंघ (Federation of States)", "एकात्मक गणराज्य (Unitary Republic)", "स्वतंत्र राज्यों का परिसंघ (Confederation)"],
    options_en: ["Union of States", "Federation of States", "Unitary Republic", "Confederation of Independent States"],
    explanation_hi: "अनुच्छेद 1(1) के अनुसार: 'इंडिया, जो कि भारत है, राज्यों का संघ (Union of States) होगा।' संविधान में 'फेडरेशन' शब्द का उल्लेख नहीं है।",
    explanation_en: "Article 1(1) reads: 'India, that is Bharat, shall be a Union of States.' The word 'federation' is not used."
  },
  {
    id: 22,
    q_hi: "संविधान की किस अनुसूची (Schedule) में राज्यों और उनके क्षेत्रों का विवरण दिया गया है?",
    q_en: "In which Schedule of the Indian Constitution are the States and territories specified?",
    options_hi: ["पहली अनुसूची (First Schedule)", "सातवीं अनुसूची", "दसवीं अनुसूची", "तीसरी अनुसूची"],
    options_en: ["First Schedule", "Seventh Schedule", "Tenth Schedule", "Third Schedule"],
    explanation_hi: "अनुच्छेद 1(2) के अनुसार राज्य और उनके क्षेत्र पहली अनुसूची में विनिर्दिष्ट होंगे।",
    explanation_en: "Article 1(2) states that States and Union territories are specified in the First Schedule."
  },
  {
    id: 23,
    q_hi: "संविधान की किस अनुसूची में केंद्र और राज्यों के बीच शक्तियों का तीन सूचियों (संघ, राज्य, समवर्ती) में विभाजन किया गया है?",
    q_en: "Which Schedule of the Indian Constitution contains the three-fold distribution of legislative powers (Union, State, Concurrent Lists)?",
    options_hi: ["सातवीं अनुसूची (Seventh Schedule)", "पहली अनुसूची", "ग्यारहवीं अनुसूची", "आठवीं अनुसूची"],
    options_en: ["Seventh Schedule", "First Schedule", "Eleventh Schedule", "Eighth Schedule"],
    explanation_hi: "सातवीं अनुसूची में संघ सूची, राज्य सूची और समवर्ती सूची के माध्यम से शक्तियों का स्पष्ट विभाजन किया गया है।",
    explanation_en: "The Seventh Schedule delineates the Union List, State List, and Concurrent List."
  },
  {
    id: 24,
    q_hi: "निम्नलिखित में से कौन सा विषय केवल 'संघ सूची' (Union List) के अंतर्गत आता है?",
    q_en: "Which of the following subjects falls exclusively under the 'Union List'?",
    options_hi: ["प्रतिरक्षा, परमाणु ऊर्जा, विदेश मामले और बैंकिंग", "कृषि और भूमि", "पुलिस और जेल", "शराब और स्थानीय स्वशासन"],
    options_en: ["Defence, atomic energy, foreign affairs, and banking", "Agriculture and land", "Police and prisons", "Liquor and local self-government"],
    explanation_hi: "प्रतिरक्षा, परमाणु ऊर्जा, विदेश नीति, युद्ध-संधि, रेलवे, बैंकिंग व मुद्रा संघ सूची के विषय हैं जिन पर केवल संसद कानून बनाती है।",
    explanation_en: "Defence, atomic energy, foreign affairs, currency, and banking are exclusive Union subjects."
  },
  {
    id: 25,
    q_hi: "निम्नलिखित में से कौन से विषय 'राज्य सूची' (State List) में शामिल हैं?",
    q_en: "Which of the following subjects are included in the 'State List'?",
    options_hi: ["कृषि, पुलिस, जेल, स्थानीय शासन और लोक स्वास्थ्य", "डाक-तार और वायुमार्ग", "मुद्रा और विदेशी व्यापार", "परमाणु ऊर्जा और रक्षा"],
    options_en: ["Agriculture, police, prison, local government, and public health", "Post & telegraph, and airways", "Currency and foreign trade", "Atomic energy and defence"],
    explanation_hi: "कृषि, पुलिस, कारागार, स्थानीय शासन, जन स्वास्थ्य, भूमि और शराब राज्य सूची के विषय हैं।",
    explanation_en: "Agriculture, police, prison, local government, land, and public health belong to the State List."
  },
  {
    id: 26,
    q_hi: "निम्नलिखित में से कौन सा विषय 'समवर्ती सूची' (Concurrent List) के अंतर्गत आता है?",
    q_en: "Which of the following subjects falls under the 'Concurrent List'?",
    options_hi: ["शिक्षा, वन, ट्रेड यूनियन, मिलावट, गोद लेना व उत्तराधिकार", "केवल रेलवे और बंदरगाह", "केवल मुद्रा और सिक्के", "केवल पुलिस और जेल"],
    options_en: ["Education, forests, trade unions, adulteration, adoption and succession", "Only railways and ports", "Only coinage and currency", "Only police and prisons"],
    explanation_hi: "शिक्षा, वन, ट्रेड यूनियन, खाद्य पदार्थों में मिलावट, संपत्ति का हस्तांतरण और उत्तराधिकार समवर्ती सूची के विषय हैं।",
    explanation_en: "Education, forests, trade unions, adulteration, adoption, and succession are on the Concurrent List."
  },
  {
    id: 27,
    q_hi: "समवर्ती सूची के किसी विषय पर यदि केंद्र के कानून और राज्य के कानून में टकराव (conflict) हो जाए, तो किसका कानून मान्य होगा?",
    q_en: "In case of a direct conflict between a Union law and a State law on a Concurrent subject, whose law prevails?",
    options_hi: ["केंद्र/संसद का कानून (Union Law)", "राज्य विधानमंडल का कानून", "दोनों कानून स्वतः रद्द हो जाते हैं", "राज्यपाल का निजी फैसला"],
    options_en: ["Union/Parliamentary law", "State Legislature's law", "Both laws are automatically voided", "Governor's personal discretion"],
    explanation_hi: "अनुच्छेद 254 के अनुसार समवर्ती सूची पर केंद्र और राज्य के कानूनों में विरोध होने पर केंद्रीय कानून प्रभावी होता है।",
    explanation_en: "Under constitutional conflict resolution rules, Union parliamentary legislation overrides state law on concurrent subjects."
  },
  {
    id: 28,
    q_hi: "'अवशिष्ट शक्तियाँ' (Residuary Powers) किसे कहते हैं?",
    q_en: "What are 'Residuary Powers' under the Indian Constitution?",
    options_hi: ["वे सभी विषय जो तीनों सूचियों में से किसी में भी शामिल नहीं हैं", "केवल राज्य सूची के विषय", "केवल नगरपालिकाओं की शक्तियाँ", "विदेशी न्यायालयों के अधिकार"],
    options_en: ["All matters not explicitly mentioned in any of the three lists", "Only items on the State list", "Only powers exercised by municipalities", "Powers of foreign tribunals"],
    explanation_hi: "अवशिष्ट शक्तियाँ उन विषयों से संबंधित हैं जो संविधान निर्माण के समय अस्तित्व में नहीं थे या किसी सूची में दर्ज नहीं हैं।",
    explanation_en: "Residuary powers cover any legislative subject matter not enumerated in the Union, State, or Concurrent lists."
  },
  {
    id: 29,
    q_hi: "भारत में 'साइबर कानून' (Cyber Laws) जैसे आधुनिक विषय किस अधिकार क्षेत्र में आते हैं?",
    q_en: "Under which legislative domain do modern matters like 'Cyber Laws' fall in India?",
    options_hi: ["अवशिष्ट शक्तियाँ (Residuary Powers - केंद्र के पास)", "राज्य सूची", "समवर्ती सूची", "स्थानीय पंचायत सूची"],
    options_en: ["Residuary Powers (vested exclusively in the Union Parliament)", "State List", "Concurrent List", "Gram Panchayat List"],
    explanation_hi: "साइबर कानून अवशिष्ट शक्तियों का हिस्सा है, जिस पर कानून बनाने का अनन्य अधिकार केवल केंद्रीय संसद को है।",
    explanation_en: "Cyber laws are classified under Residuary Powers, which belong solely to the Union Parliament."
  },
  {
    id: 30,
    q_hi: "संविधान निर्माताओं द्वारा भारत में केंद्र को वित्तीय रूप से अत्यधिक शक्तिशाली बनाने का एक मुख्य परिणाम क्या रहा है?",
    q_en: "What has been a major operational consequence of constitutionally centralizing financial resources in the Union?",
    options_hi: ["राज्यों के पास जिम्मेदारियाँ बहुत अधिक हैं परंतु राजस्व के साधन बहुत सीमित हैं", "राज्यों को किसी केंद्रीय अनुदान की ज़रूरत नहीं पड़ती", "केंद्र सरकार के पास कोई कर राजस्व नहीं होता", "राज्यों के पास असीमित वित्तीय स्वायत्तता है"],
    options_en: ["States shoulder enormous welfare responsibilities but possess very meager revenue sources", "States never require any central financial grants", "Central govt has zero tax revenue", "States enjoy limitless fiscal autonomy"],
    explanation_hi: "राज्यों के पास जनकल्याण की अगाध ज़िम्मेदारियाँ हैं, जबकि कर-संग्रह के प्रमुख साधन केंद्र के हाथों में केंद्रित हैं, जिससे राज्य केंद्र पर निर्भर रहते हैं।",
    explanation_en: "The financial architecture creates fiscal imbalance: states face immense developmental burdens with relatively inelastic revenue streams."
  },

  // 31-40: Strong Central Government, Articles 2, 3, 352/356, TT Krishnamachari
  {
    id: 31,
    q_hi: "संविधान सभा में 25 नवंबर 1949 को किसने कहा था कि 'सभी संविधानों का झुकाव केंद्र की ओर रहा है क्योंकि राज्य अब पुलिस राज्य से कल्याणकारी राज्य बन चुके हैं'?",
    q_en: "Who stated in the Constituent Assembly on 25 Nov 1949 that 'the drift in all constitutions has been towards the centre' as states shifted from Police to Welfare states?",
    options_hi: ["टी. टी. कृष्णामाचारी (T.T. Krishnamachari)", "डॉ. बी. आर. अम्बेडकर", "जवाहरलाल नेहरू", "सरदार वल्लभभाई पटेल"],
    options_en: ["T.T. Krishnamachari", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel"],
    explanation_hi: "यह ऐतिहासिक वक्तव्य टी. टी. कृष्णामाचारी ने संविधान सभा में दिया था (CAD Vol XI)।",
    explanation_en: "T.T. Krishnamachari delivered this notable speech defending a strong Union in the Constituent Assembly."
  },
  {
    id: 32,
    q_hi: "संविधान के अनुच्छेद 3 के तहत किसी राज्य की सीमा बदलने, उसका नाम बदलने या नया राज्य बनाने की शक्ति किसके पास है?",
    q_en: "Under Article 3 of the Constitution, who holds the supreme power to form new states, alter boundaries, or change state names?",
    options_hi: ["संसद (Parliament)", "संबंधित राज्य का राज्यपाल", "उच्च न्यायालय", "राज्य विधानमंडल"],
    options_en: ["Parliament", "The State Governor", "The High Court", "State Legislative Assembly"],
    explanation_hi: "संसद को यह अधिकार है कि वह कानून बनाकर किसी राज्य की सीमाएं बदल सकती है, उसका नाम बदल सकती है या दो राज्यों को मिला सकती है।",
    explanation_en: "Parliament is constitutionally empowered to create new states or alter names and borders of existing ones."
  },
  {
    id: 33,
    q_hi: "भारत को राजनीतिक वैज्ञानिकों द्वारा 'विनाशी राज्यों का अविनाशी संघ' (Indestructible Union of destructible States) क्यों कहा जाता है?",
    q_en: "Why is India described by political theorists as an 'Indestructible Union of destructible States'?",
    options_hi: ["क्योंकि संसद राज्यों के अस्तित्व व सीमाओं को बदल सकती है, परंतु राज्य संघ से अलग नहीं हो सकते", "क्योंकि राज्य कभी समाप्त नहीं हो सकते", "क्योंकि केंद्र सरकार को राज्य समाप्त कर सकते हैं", "क्योंकि भारत एक परिसंघ है"],
    options_en: ["Because Parliament can redraw or eliminate state boundaries, but no state can secede from the Union", "Because states can never be altered", "Because states have power to abolish the Union", "Because India is a loose confederation"],
    explanation_hi: "राज्यों की क्षेत्रीय अखंडता की गारंटी नहीं है (संसद उनका पुनर्गठन कर सकती है), लेकिन भारतीय संघ अखंड व अविभाज्य है।",
    explanation_en: "States do not enjoy guaranteed territorial integrity vis-à-vis Parliament, yet the Union cannot be dissolved."
  },
  {
    id: 34,
    q_hi: "आपातकाल (Emergency Provisions) लागू होने पर भारतीय संघीय व्यवस्था किस रूप में परिवर्तित हो जाती है?",
    q_en: "Upon proclamation of an Emergency, into what form does India's federal polity transform?",
    options_hi: ["अत्यधिक केंद्रीकृत/एकात्मक प्रणाली में (Highly Centralised / Unitary system)", "अराजकता में", "सैनिक तानाशाही में", "स्वतंत्र राज्यों के ढीले संघ में"],
    options_en: ["Highly centralised / Unitary system", "Total anarchy", "Permanent military junta", "A loose league of sovereign states"],
    explanation_hi: "आपातकाल के दौरान संविधान में औपचारिक संशोधन किए बिना ही सारी विधायी व कार्यकारी शक्तियां केंद्र के हाथों में केंद्रित हो जाती हैं।",
    explanation_en: "Emergency provisions lawfully centralise authority, enabling Parliament to legislate on State subjects as in a unitary state."
  },
  {
    id: 35,
    q_hi: "स्वतंत्रता के बाद भारत द्वारा अपनाई गई किस आर्थिक नीति ने आर्थिक निर्णय-निर्माण के अत्यधिक केंद्रीकरण को बढ़ावा दिया?",
    q_en: "Which post-independence economic instrument led to considerable centralisation of economic decision-making in India?",
    options_hi: ["आर्थिक नियोजन (Economic Planning) एवं योजना आयोग", "मुक्त बाजार पूंजीवाद", "केवल प्रत्यक्ष विदेशी निवेश", "पूर्ण वि-मुद्रीकरण"],
    options_en: ["Economic Planning and the Planning Commission", "Free-market capitalism", "Exclusive foreign direct investment", "Total demonetization"],
    explanation_hi: "योजना आयोग और पंचवर्षीय योजनाओं ने संसाधनों के आवंटन और विकास नीतियों को केंद्र के हाथों में केंद्रित कर दिया।",
    explanation_en: "Five-year centralized development planning centralized economic decision-making and discretionary transfers."
  },
  {
    id: 36,
    q_hi: "संविधान का कौन सा अनुच्छेद केंद्र की कार्यपालिका शक्ति को राज्यों की कार्यपालिका शक्ति से वरिष्ठ बनाता है और निर्देश देने का अधिकार देता है?",
    q_en: "Which Article makes Union executive power superior and authorizes the Centre to issue executive directions to States?",
    options_hi: ["अनुच्छेद 257 (Article 257)", "अनुच्छेद 21", "अनुच्छेद 370", "अनुच्छेद 51"],
    options_en: ["Article 257", "Article 21", "Article 370", "Article 51"],
    explanation_hi: "अनुच्छेद 257(1) स्पष्ट करता है कि राज्य अपनी कार्यपालिका शक्ति का प्रयोग इस प्रकार करेंगे जिससे संघ की शक्ति में बाधा न पहुंचे और केंद्र निर्देश दे सकता है।",
    explanation_en: "Article 257 stipulates that state executive power must not impede Union executive power, and empowers the Union to issue directives."
  },
  {
    id: 37,
    q_hi: "राज्य सूची के किसी विषय पर संसद को कानून बनाने का अधिकार देने के लिए किस सदन द्वारा प्रस्ताव पारित करना आवश्यक होता है?",
    q_en: "To authorize Parliament to legislate on a matter in the State List (Art 249), which House must pass a resolution?",
    options_hi: ["राज्य सभा (Rajya Sabha)", "केवल लोक सभा", "राज्य विधान परिषद", "राष्ट्रपति भवन"],
    options_en: ["Rajya Sabha (Council of States)", "Only Lok Sabha", "State Legislative Council", "Rashtrapati Bhavan"],
    explanation_hi: "अनुच्छेद 249 के तहत यदि राज्य सभा दो-तिहाई बहुमत से प्रस्ताव पारित करे कि राज्य सूची का अमुक विषय राष्ट्रीय महत्व का है, तो संसद उस पर कानून बना सकती है।",
    explanation_en: "Article 249 authorizes Parliament to legislate on a State subject if Rajya Sabha passes a resolution by 2/3rd majority."
  },
  {
    id: 38,
    q_hi: "अखिल भारतीय सेवाओं (All India Services जैसे IAS, IPS) के संबंध में राज्यों की मुख्य शिकायत क्या रही है?",
    q_en: "What is the primary grievance of State governments regarding All India Services (IAS, IPS)?",
    options_hi: ["वे राज्य प्रशासन में शीर्ष पदों पर होते हैं परंतु उनके खिलाफ अनुशासनात्मक कार्रवाई या सेवामुक्ति केवल केंद्र सरकार कर सकती है", "वे राज्यों में काम करने से मना करते हैं", "उन्हें कोई वेतन नहीं मिलता", "वे केवल सेना के अधीन होते हैं"],
    options_en: ["They head state administration but disciplinary control and removal rest solely with the Central government", "They refuse to work in states", "They receive zero salaries", "They report solely to the military"],
    explanation_hi: "आईएएस और आईपीएस अधिकारी राज्य की प्रमुख प्रशासनिक कुर्सियों पर बैठते हैं, लेकिन राज्य सरकारें न तो उन्हें सेवा से हटा सकती हैं और न ही अंतिम अनुशासनात्मक कार्रवाई कर सकती हैं।",
    explanation_en: "States can neither dismiss nor take ultimate disciplinary action against All-India service officers serving under them."
  },
  {
    id: 39,
    q_hi: "सशस्त्र बल विशेषाधिकार अधिनियम (AFSPA) संविधान के किन अनुच्छेदों के प्रावधानों के आधार पर निर्मित किया गया है?",
    q_en: "The Armed Forces Special Powers Act (AFSPA) has been enacted on the basis of which constitutional articles?",
    options_hi: ["अनुच्छेद 33 और 34 (Articles 33 and 34)", "अनुच्छेद 14 और 19", "अनुच्छेद 356 और 360", "अनुच्छेद 368 और 370"],
    options_en: ["Articles 33 and 34", "Articles 14 and 19", "Articles 356 and 360", "Articles 368 and 370"],
    explanation_hi: "अनुच्छेद 33 और 34 संसद को मार्शल लॉ और सेना के जवानों को कर्तव्य पालन में संरक्षण देने की शक्ति प्रदान करते हैं, जिन पर AFSPA आधारित है।",
    explanation_en: "Articles 33 and 34 authorize Parliament to restrict fundamental rights and indemnify officials during military/martial law deployment."
  },
  {
    id: 40,
    q_hi: "संविधान के तहत राज्यपाल राज्य विधानमंडल द्वारा पारित किसी विधेयक को किसके विचारार्थ आरक्षित (reserve) कर सकता है?",
    q_en: "Under the Constitution, for whose assent/consideration can a Governor reserve a bill passed by the State legislature?",
    options_hi: ["राष्ट्रपति (President)", "प्रधानमंत्री", "सर्वोच्च न्यायालय के मुख्य न्यायाधीश", "गृह मंत्री"],
    options_en: ["The President", "Prime Minister", "Chief Justice of India", "Union Home Minister"],
    explanation_hi: "अनुच्छेद 200 के तहत राज्यपाल राज्य विधानसभा द्वारा पारित किसी भी विधेयक को राष्ट्रपति के विचार हेतु आरक्षित कर सकता है।",
    explanation_en: "Under Article 200, the Governor can reserve state legislative bills for the consideration and veto of the President."
  },

  // 41-50: Phases of Centre-State Relations, Autonomy Demands
  {
    id: 41,
    q_hi: "1950 और 1960 के दशक के पूर्वार्द्ध में केंद्र-राज्य संबंध सामान्य रहने का मुख्य राजनीतिक कारण क्या था?",
    q_en: "In the 1950s and early 1960s, what was the primary political reason for relatively harmonious Centre-State relations?",
    options_hi: ["केंद्र तथा अधिकांश राज्यों दोनों में कांग्रेस पार्टी का एकछत्र वर्चस्व (Congress Dominance)", "राज्यों के पास कोई अधिकार न होना", "किसी विपक्षी दल का अस्तित्व न होना", "कोई चुनाव न कराया जाना"],
    options_en: ["One-party dominance of the Congress at both the Centre and in most States", "States having no constitutional rights", "Absence of any opposition leaders", "No elections being conducted"],
    explanation_hi: "नेहरू के काल में केंद्र और राज्यों दोनों जगह कांग्रेस की सरकारें थीं, जिससे नीतिगत मतभेद पार्टी के आंतरिक स्तर पर ही सुलझा लिए जाते थे।",
    explanation_en: "Congress hegemony at both federal and provincial levels ensured internal party dispute resolution rather than institutional friction."
  },
  {
    id: 42,
    q_hi: "1960 के दशक के उत्तरार्द्ध (विशेषकर 1967 के चुनावों के बाद) केंद्र-राज्य संबंधों में तनाव क्यों बढ़ गया?",
    q_en: "Why did Centre-State tensions surge sharply in the late 1960s (especially following the 1967 general elections)?",
    options_hi: ["अनेक राज्यों में गैर-कांग्रेसी विपक्षी दलों की सरकारें बनीं और उन्होंने अधिक स्वायत्तता की मांग की", "राज्यों ने अपनी सेना बना ली", "संविधान को समाप्त कर दिया गया था", "संसद ने चुनाव कराना बंद कर दिया"],
    options_en: ["Non-Congress opposition governments came to power in multiple states demanding greater autonomy", "States raised their own standing armies", "The Constitution was suspended", "Parliament stopped holding elections"],
    explanation_hi: "1967 के चुनावों के बाद कई राज्यों में विपक्षी गठबंधन (संविद सरकारें) सत्ता में आए और उन्होंने केंद्र के अनुचित हस्तक्षेप का विरोध किया।",
    explanation_en: "The emergence of non-Congress state governments challenged New Delhi's dominance, protesting partisan central interference."
  },
  {
    id: 43,
    q_hi: "1990 के दशक से केंद्र में किस राजनीतिक दौर की शुरुआत हुई, जिसने राज्यों की महत्ता और परिपक्व संघवाद को बढ़ावा दिया?",
    q_en: "From the 1990s onward, which political era began at the Centre that enhanced state bargaining power and mature federalism?",
    options_hi: ["गठबंधन राजनीति का दौर (Era of Coalition Politics)", "एकदलीय तानाशाही", "सैनिक शासन", "राष्ट्रपति शासन का स्थायी दौर"],
    options_en: ["The era of Coalition Politics", "Single-party authoritarian hegemony", "Military administration", "Permanent President's rule"],
    explanation_hi: "1990 के दशक में गठबंधन सरकारों के आने से क्षेत्रीय दलों की केंद्र सरकार के गठन में निर्णायक भूमिका हो गई, जिससे राज्यों की आवाज़ सशक्त हुई।",
    explanation_en: "Coalition politics forced national parties to rely on regional allies, fostering greater respect for state autonomy and diversity."
  },
  {
    id: 44,
    q_hi: "तमिलनाडु में डीएमके (DMK), पंजाब में अकाली दल और पश्चिम बंगाल में माकपा (CPI-M) ने केंद्र से मुख्य रूप से किस बात की मांग की?",
    q_en: "What core demand did regional parties like DMK (TN), Akali Dal (Punjab), and CPI-M (WB) raise vis-à-vis New Delhi?",
    options_hi: ["राज्यों के लिए अधिक स्वायत्तता और शक्तियों का पुनर्गठन (Greater State Autonomy)", "भारत से पूर्ण अलगाव", "सैन्य शासन की स्थापना", "संसद को भंग करना"],
    options_en: ["Greater state autonomy and devolution of powers", "Total secession from India", "Establishment of military rule", "Dissolution of Parliament"],
    explanation_hi: "इन दलों ने संविधान के तहत राज्यों को अधिक विधायी, प्रशासनिक और वित्तीय स्वायत्तता देने की लगातार मांग की।",
    explanation_en: "These regional forces consistently articulated demands for greater autonomy and decentralization within the federal framework."
  },
  {
    id: 45,
    q_hi: "1977 में पश्चिम बंगाल की वाम मोर्चा (Left Front) सरकार ने केंद्र-राज्य संबंधों पर कौन सा महत्वपूर्ण कदम उठाया था?",
    q_en: "What major initiative did the Left Front government of West Bengal undertake in 1977 regarding Centre-State relations?",
    options_hi: ["केंद्र-राज्य संबंधों के पुनर्गठन की मांग करते हुए एक विस्तृत आधिकारिक दस्तावेज़ प्रकाशित किया", "संविधान का बहिष्कार किया", "उच्च न्यायालय को बंद कर दिया", "स्वतंत्र मुद्रा जारी की"],
    options_en: ["Published an official memorandum demanding radical restructuring of Centre-State relations", "Boycotted the Constitution", "Shut down the Calcutta High Court", "Issued an independent regional currency"],
    explanation_hi: "1977 में पश्चिम बंगाल सरकार ने केंद्र-राज्य संबंधों के पुनर्गठन और राज्यों को अधिक वित्तीय अधिकार देने की मांग वाला ज्ञापन जारी किया।",
    explanation_en: "In 1977, the West Bengal government released a famous memorandum demanding restructuring of Union-State fiscal and constitutional ties."
  },
  {
    id: 46,
    q_hi: "राज्यों द्वारा 'वित्तीय स्वायत्तता' (Financial Autonomy) की मांग के पीछे मुख्य तर्क क्या है?",
    q_en: "What is the primary rationale behind states demanding 'Financial Autonomy'?",
    options_hi: ["राज्यों के पास राजस्व के स्वतंत्र स्रोत और संसाधनों पर अधिक नियंत्रण होना चाहिए ताकि वे केंद्र के अनुदानों पर निर्भर न रहें", "राज्यों को किसी भी प्रकार का कर न लगाना पड़े", "सभी बैंक केवल राज्यों द्वारा चलाए जाएं", "केंद्र सरकार के सभी कर समाप्त कर दिए जाएं"],
    options_en: ["States should possess independent revenue sources and control over resources rather than relying on central discretionary doles", "States should never collect any taxes", "All banks should be state-run only", "All central taxation should be abolished"],
    explanation_hi: "राज्यों की मांग है कि उन्हें कर एकत्र करने के स्वतंत्र स्रोत दिए जाएं ताकि विकास योजनाओं हेतु केंद्र का मुँह न ताकना पड़े।",
    explanation_en: "States seek independent fiscal instruments and fair revenue-sharing rather than remaining dependent on central doles."
  },
  {
    id: 47,
    q_hi: "1960 के दशक में तमिलनाडु में किस मुद्दे को लेकर तीव्र आंदोलन और विरोध प्रदर्शन हुए थे?",
    q_en: "In the 1960s, intense public agitations and protests erupted in Tamil Nadu over which emotive issue?",
    options_hi: ["हिंदी भाषा को थोपने (imposition of Hindi) का विरोध", "संसद के विघटन की मांग", "अंग्रेजी भाषा पर पूर्ण प्रतिबंध", "अंतरिक्ष अनुसंधान केंद्र की स्थापना"],
    options_en: ["Opposition to the perceived imposition of Hindi as sole official language", "Demand to dissolve Parliament", "Total ban on English", "Setting up of space research center"],
    explanation_hi: "1960 के दशक में तमिलनाडु में हिंदी को एकमात्र राष्ट्रभाषा बनाने के प्रयासों के खिलाफ व्यापक भाषा-आंदोलन हुआ था।",
    explanation_en: "Violent anti-Hindi agitations shook Tamil Nadu in the 1960s protesting the imposition of Hindi upon non-Hindi regions."
  },
  {
    id: 48,
    q_hi: "पंजाब में स्वायत्तता की मांग के साथ कौन सी सांस्कृतिक-भाषाई आकांक्षा जुड़ी हुई थी?",
    q_en: "Which cultural-linguistic aspiration was intrinsically linked to autonomy demands in Punjab?",
    options_hi: ["पंजाबी भाषा और संस्कृति का संरक्षण व संवर्धन", "उर्दू को राज्यभाषा बनाना", "मराठी संस्कृति को लागू करना", "अंग्रेजी पर प्रतिबंध"],
    options_en: ["Advancement and preservation of Punjabi language and cultural identity", "Declaring Urdu the sole official tongue", "Adopting Marathi culture", "Outlawing English"],
    explanation_hi: "पंजाब में स्वायत्तता की मांगों में पंजाबी भाषा, लिपि और सांस्कृतिक पहचान को प्रोत्साहन देने का मुद्दा प्रमुख था।",
    explanation_en: "Autonomy movements in Punjab strongly emphasized the protection and advancement of Punjabi language and culture."
  },
  {
    id: 49,
    q_hi: "संविधान सभा में राष्ट्रभाषा पर बहस के दौरान किसने हिंदी भाषी प्रांतों से अन्य प्रांतों के प्रति अधिक सहिष्णुता दिखाने की अपील की थी?",
    q_en: "During Constituent Assembly debates on official language, who appealed to Hindi-speaking provinces to show greater tolerance toward others?",
    options_hi: ["जवाहरलाल नेहरू (Jawaharlal Nehru)", "सरदार पटेल", "डॉ. राजेंद्र प्रसाद", "महात्मा गांधी"],
    options_en: ["Jawaharlal Nehru", "Sardar Patel", "Dr. Rajendra Prasad", "Mahatma Gandhi"],
    explanation_hi: "जवाहरलाल नेहरू ने हिंदी-भाषी नेताओं से आग्रह किया था कि वे गैर-हिंदी भाषी लोगों की भावनाओं का आदर करें और सहिष्णुता बरतें।",
    explanation_en: "Jawaharlal Nehru pleaded with Hindi protagonists in the Constituent Assembly to exercise restraint and tolerance."
  },
  {
    id: 50,
    q_hi: "प्रशासनिक स्वायत्तता (Administrative Autonomy) के संदर्भ में राज्यों की नाराजगी का क्या कारण होता है?",
    q_en: "What causes resentment among States in the context of administrative autonomy?",
    options_hi: ["राज्य की प्रशासनिक मशीनरी पर केंद्र का अत्यधिक नियंत्रण और हस्तक्षेप", "राज्यों को अपनी अदालतें बनाने का अधिकार", "विधानसभा चुनावों का नियमित होना", "मंत्रियों का स्वतंत्र कार्यभार"],
    options_en: ["Central overarching supervision and perceived interference in state administrative machinery", "States having power to create courts", "Regular conduct of assembly elections", "Ministers having independent portfolios"],
    explanation_hi: "राज्य सरकारें यह महसूस करती हैं कि केंद्र अपनी एजेंसियों और केंद्रीय सेवाओं के ज़रिए उनके दैनिक प्रशासनिक कार्यों में दखल देता है।",
    explanation_en: "States resent the Centre's control over administrative machinery via central agencies and All-India services."
  },

  // 51-60: Role of Governors, Article 356, Sarkaria Commission
  {
    id: 51,
    q_hi: "राज्यपाल (Governor) की भूमिका केंद्र और राज्यों के बीच विवाद का मुख्य कारण क्यों बनती है?",
    q_en: "Why does the office of the Governor frequently become a bone of contention between Centre and States?",
    options_hi: ["राज्यपाल निर्वाचित नहीं होते, केंद्र द्वारा नियुक्त किए जाते हैं और अक्सर राजनीतिक हस्तक्षेप का जरिया बनते हैं", "राज्यपाल के पास कोई शक्ति नहीं होती", "राज्यपाल हमेशा राज्य की पार्टी के होते हैं", "राज्यपाल विदेशी नागरिक होते हैं"],
    options_en: ["Governors are not elected, are appointed by the Centre, and often act as partisan central agents", "Governors have zero constitutional powers", "Governors always belong to local ruling parties", "Governors are foreign citizens"],
    explanation_hi: "राज्यपाल जनता द्वारा नहीं चुने जाते बल्कि केंद्र सरकार द्वारा नियुक्त किए जाते हैं, जिससे विपक्षी सरकारों के समय वे केंद्र के एजेंट की तरह देखे जाते हैं।",
    explanation_en: "Governors are unelected central appointees who frequently act in a partisan manner on behalf of the ruling party in New Delhi."
  },
  {
    id: 52,
    q_hi: "केंद्र-राज्य संबंधों की समीक्षा के लिए केंद्र सरकार द्वारा 1983 में किस आयोग का गठन किया गया था?",
    q_en: "Which commission was appointed by the Union Government in 1983 to thoroughly examine Centre-State relations?",
    options_hi: ["सरकारिया आयोग (Sarkaria Commission)", "मंडल आयोग", "कोठारी आयोग", "शाह आयोग"],
    options_en: ["Sarkaria Commission", "Mandal Commission", "Kothari Commission", "Shah Commission"],
    explanation_hi: "1983 में न्यायमूर्ति आर. एस. सरकारिया की अध्यक्षता में 'सरकारिया आयोग' गठित हुआ जिसने 1988 में अपनी रिपोर्ट सौंपी।",
    explanation_en: "The Sarkaria Commission was appointed in 1983 (submitted report in 1988) to review Centre-State arrangements."
  },
  {
    id: 53,
    q_hi: "सरकारिया आयोग (1988) ने राज्यपालों की नियुक्ति के संबंध में क्या प्रमुख सिफारिश की थी?",
    q_en: "What cardinal recommendation did the Sarkaria Commission make regarding appointment of Governors?",
    options_hi: ["राज्यपालों की नियुक्ति कड़ाई से गैर-दलीय/निष्पक्ष (strictly non-partisan) होनी चाहिए", "राज्यपालों का पद तुरंत समाप्त कर दिया जाए", "राज्यपालों को केवल सैन्य अधिकारियों में से चुना जाए", "राज्यपालों को आजीवन पद पर रखा जाए"],
    options_en: ["Appointments of Governors should be strictly non-partisan and detached from active politics", "Abolish the gubernatorial office immediately", "Appoint only serving military generals as Governors", "Grant lifetime tenure to Governors"],
    explanation_hi: "सरकारिया आयोग ने सिफारिश की कि राज्यपाल किसी भी सक्रिय राजनीतिक दल का व्यक्ति नहीं होना चाहिए और उसकी नियुक्ति निष्पक्ष होनी चाहिए।",
    explanation_en: "The Sarkaria Commission urged that Governors be eminent, non-partisan figures without recent active political entanglements."
  },
  {
    id: 54,
    q_hi: "संविधान का सबसे विवादास्पद अनुच्छेद कौन सा है, जिसके तहत राज्यों में 'राष्ट्रपति शासन' लगाया जाता है?",
    q_en: "Which is arguably the most controversial article in the Constitution, providing for 'President's Rule' in States?",
    options_hi: ["अनुच्छेद 356 (Article 356)", "अनुच्छेद 370", "अनुच्छेद 32", "अनुच्छेद 368"],
    options_en: ["Article 356", "Article 370", "Article 32", "Article 368"],
    explanation_hi: "अनुच्छेद 356 राज्य में संवैधानिक तंत्र के विफल होने पर राष्ट्रपति शासन लागू करने का प्रावधान करता है।",
    explanation_en: "Article 356 empowers the Centre to impose President's Rule if constitutional machinery breaks down in a state."
  },
  {
    id: 55,
    q_hi: "अनुच्छेद 356 के तहत संसद के अनुमोदन के बाद राष्ट्रपति शासन को अधिकतम कितनी अवधि तक बढ़ाया जा सकता है?",
    q_en: "With periodic parliamentary approvals, for what maximum period can President's Rule normally be extended in a State?",
    options_hi: ["तीन वर्ष (Three years)", "छह महीने", "एक वर्ष", "अनिश्चित काल"],
    options_en: ["Three years", "Six months", "One year", "Indefinitely"],
    explanation_hi: "संसद के प्रत्येक छह माह के अनुमोदन के साथ राष्ट्रपति शासन को अधिकतम 3 वर्ष तक बढ़ाया जा सकता है।",
    explanation_en: "President's rule can be extended in six-month increments up to a constitutional ceiling of three years."
  },
  {
    id: 56,
    q_hi: "1959 में किस राज्य में बहुमत वाली चुनी हुई कम्युनिस्ट सरकार को पहली बार अनुच्छेद 356 का दुरुपयोग करके बर्खास्त किया गया था?",
    q_en: "In 1959, in which state was an elected Communist government with legislative majority dismissed under Article 356?",
    options_hi: ["केरल (Kerala)", "पश्चिम बंगाल", "पंजाब", "आंध्र प्रदेश"],
    options_en: ["Kerala", "West Bengal", "Punjab", "Andhra Pradesh"],
    explanation_hi: "1959 में केरल की ई. एम. एस. नंबूदरीपाद के नेतृत्व वाली चुनी हुई कम्युनिस्ट सरकार को केंद्र ने बर्खास्त कर दिया था।",
    explanation_en: "In 1959, the elected majority Communist ministry led by EMS Namboodiripad in Kerala was summarily dismissed under Article 356."
  },
  {
    id: 57,
    q_hi: "1980 के दशक में केंद्र सरकार ने किन राज्यों की चुनी हुई सरकारों को अनुच्छेद 356 या राज्यपाल के ज़रिए विवादित रूप से हटाया था?",
    q_en: "During the 1980s, elected governments in which states were controversially dismissed by the Centre?",
    options_hi: ["आंध्र प्रदेश और जम्मू-कश्मीर", "गुजरात और महाराष्ट्र", "असम और बिहार", "केरल और ओडिशा"],
    options_en: ["Andhra Pradesh and Jammu & Kashmir", "Gujarat and Maharashtra", "Assam and Bihar", "Kerala and Odisha"],
    explanation_hi: "1980 के दशक में आंध्र प्रदेश (एन. टी. रामाराव सरकार) और जम्मू-कश्मीर की चुनी हुई सरकारों को मनमाने ढंग से हटाया गया।",
    explanation_en: "In the 1980s, elected governments in Andhra Pradesh (N.T. Rama Rao) and Jammu & Kashmir were toppled."
  },
  {
    id: 58,
    q_hi: "सर्वोच्च न्यायालय ने एस. आर. बोम्मई मामले (1994) में अनुच्छेद 356 के संबंध में क्या ऐतिहासिक फैसला दिया?",
    q_en: "What landmark ruling did the Supreme Court deliver regarding Article 356 (in the S.R. Bommai case)?",
    options_hi: ["राष्ट्रपति शासन लगाने के फैसले की संवैधानिक वैधता की न्यायिक समीक्षा (Judicial Review) की जा सकती है", "राष्ट्रपति शासन को न्यायालय में चुनौती नहीं दी जा सकती", "अनुच्छेद 356 को संविधान से हटा दिया गया", "राज्यपाल को किसी भी फैसले की अनुमति है"],
    options_en: ["Judicial review can examine the constitutional validity of a proclamation imposing President's Rule", "President's Rule is completely non-justiciable", "Article 356 was struck down from the constitution", "Governors have unchecked absolute immunity"],
    explanation_hi: "सुप्रीम कोर्ट ने स्पष्ट किया कि अनुच्छेद 356 की उद्घोषणा की वैधता की जांच अदालत कर सकती है और दुर्भावनापूर्ण होने पर विधानसभा बहाल हो सकती है।",
    explanation_en: "The Supreme Court ruled that the proclamation of President's Rule is subject to judicial review and majority must be tested on the floor."
  },
  {
    id: 59,
    q_hi: "1967 से पूर्व तक अनुच्छेद 356 के प्रयोग की स्थिति क्या थी?",
    q_en: "What was the frequency of invoking Article 356 prior to the 1967 elections?",
    options_hi: ["इसका प्रयोग बहुत कम/संयम से (very sparingly) किया गया था", "हर महीने लगाया जाता था", "यह अनुच्छेद संविधान में नहीं था", "सभी राज्यों में स्थायी रूप से लागू था"],
    options_en: ["It was used very sparingly and exceptionally", "It was invoked almost every month", "The article did not exist in the draft", "It was permanently applied to all states"],
    explanation_hi: "1967 तक केंद्र और अधिकांश राज्यों में एक ही दल होने के कारण अनुच्छेद 356 का प्रयोग बेहद दुर्लभ मौकों पर ही हुआ।",
    explanation_en: "Till 1967, Article 356 was used very sparingly because the same party held power at the Centre and in states."
  },
  {
    id: 60,
    q_hi: "कार्टून 'टॉप्लिंग द स्टेट गवर्नमेंट्स' (Toppling State Governments) में किस राजनीतिक परिघटना पर व्यंग्य किया गया है?",
    q_en: "In the cartoon 'Toppling the State Governments', what political phenomenon is being satirized?",
    options_hi: ["केंद्र द्वारा राज्यपालों और अनुच्छेद 356 का दुरुपयोग कर राज्य सरकारों को गिराने का खेल", "विधानसभा चुनावों में जनता का वोट डालना", "राज्यों द्वारा केंद्र को अनुदान देना", "संसद में बजट पेश होना"],
    options_en: ["The reckless misuse of Article 356 and Governors by New Delhi to unseat state opposition regimes", "Citizens peacefully casting votes in elections", "States granting monetary aid to Centre", "Parliamentary tabling of union budgets"],
    explanation_hi: "कार्टून दर्शाता है कि किस प्रकार केंद्र में सत्तारूढ़ दल राज्यों की चुनी हुई सरकारों को गिराने को एक खेल की तरह इस्तेमाल करता था।",
    explanation_en: "The cartoon satirizes how the central ruling party routinely toppled elected opposition state governments."
  },

  // 61-70: Reorganisation of States, Linguistic States, New States
  {
    id: 61,
    q_hi: "भारत में भाषाई आधार पर राज्यों के पुनर्गठन की सिफारिश हेतु 'राज्य पुनर्गठन आयोग' (SRC) कब स्थापित किया गया था?",
    q_en: "When was the States Reorganisation Commission (SRC) set up to examine reorganization of states on a linguistic basis?",
    options_hi: ["दिसंबर 1953 (December 1953)", "जनवरी 1950", "अगस्त 1947", "नवंबर 1956"],
    options_en: ["December 1953", "January 1950", "August 1947", "November 1956"],
    explanation_hi: "दिसंबर 1953 में न्यायमूर्ति फजल अली की अध्यक्षता में राज्य पुनर्गठन आयोग की स्थापना की गई थी।",
    explanation_en: "In December 1953, the States Reorganisation Commission was constituted by the Nehru government."
  },
  {
    id: 62,
    q_hi: "राज्य पुनर्गठन आयोग की सिफारिशों के आधार पर 'राज्य पुनर्गठन अधिनियम' किस वर्ष लागू हुआ?",
    q_en: "In which year was the landmark States Reorganisation Act enacted and implemented?",
    options_hi: ["1956", "1953", "1960", "1950"],
    options_en: ["1956", "1953", "1960", "1950"],
    explanation_hi: "वर्ष 1956 में राज्य पुनर्गठन अधिनियम पारित हुआ जिसके तहत 14 राज्य और 6 केंद्र शासित प्रदेश बने।",
    explanation_en: "In 1956, the States Reorganisation Act was implemented, creating linguistic states."
  },
  {
    id: 63,
    q_hi: "1960 में द्विभाषी बंबई राज्य (Bombay State) को विभाजित करके किन दो नए राज्यों का गठन किया गया?",
    q_en: "In 1960, the bilingual Bombay State was bifurcated to create which two new States?",
    options_hi: ["गुजरात और महाराष्ट्र (Gujarat and Maharashtra)", "पंजाब और हरियाणा", "बिहार और झारखंड", "कर्नाटक और केरल"],
    options_en: ["Gujarat and Maharashtra", "Punjab and Haryana", "Bihar and Jharkhand", "Karnataka and Kerala"],
    explanation_hi: "1960 में गुजराती भाषियों के लिए गुजरात तथा मराठी भाषियों के लिए महाराष्ट्र राज्य बनाया गया।",
    explanation_en: "In 1960, the bilingual Bombay State was divided into Gujarat (Gujarati) and Maharashtra (Marathi)."
  },
  {
    id: 64,
    q_hi: "पंजाब और हरियाणा का विभाजन किस वर्ष हुआ था?",
    q_en: "In which year were Punjab and Haryana carved out as separate States?",
    options_hi: ["1966", "1960", "1971", "1956"],
    options_en: ["1966", "1960", "1971", "1956"],
    explanation_hi: "1966 में तत्कालीन पंजाब राज्य से अलग करके हिंदी-भाषी हरियाणा राज्य का निर्माण किया गया।",
    explanation_en: "In 1966, Punjab was reorganized, creating Hindi-speaking Haryana and Punjabi-speaking Punjab."
  },
  {
    id: 65,
    q_hi: "उत्तर-पूर्वी क्षेत्र के पुनर्गठन के तहत निम्नलिखित में से कौन से राज्य बनाए गए?",
    q_en: "Which of the following states were carved out during the reorganization of the North-Eastern region?",
    options_hi: ["मणिपुर, त्रिपुरा, मेघालय, मिजोरम और अरुणाचल प्रदेश", "झारखंड और छत्तीसगढ़", "गुजरात और हरियाणा", "गोवा और तेलंगाना"],
    options_en: ["Manipur, Tripura, Meghalaya, Mizoram, and Arunachal Pradesh", "Jharkhand and Chhattisgarh", "Gujarat and Haryana", "Goa and Telangana"],
    explanation_hi: "पूर्वोत्तर में जनजातीय व सांस्कृतिक आकांक्षाओं को पूरा करने के लिए असम से अलग करके ये राज्य बनाए गए।",
    explanation_en: "The North-Eastern area was reorganised to create Manipur, Tripura, Meghalaya, Mizoram, and Arunachal Pradesh."
  },
  {
    id: 66,
    q_hi: "वर्ष 2000 में प्रशासनिक दक्षता और क्षेत्रीय आकांक्षाओं के आधार पर किन तीन नए राज्यों का निर्माण हुआ?",
    q_en: "In the year 2000, which three new States were carved out for administrative efficiency and regional aspirations?",
    options_hi: ["छत्तीसगढ़, उत्तराखंड और झारखंड", "तेलंगाना, गोवा और सिक्किम", "हरियाणा, मेघालय और मिजोरम", "गुजरात, नगालैंड और मणिपुर"],
    options_en: ["Chhattisgarh, Uttarakhand, and Jharkhand", "Telangana, Goa, and Sikkim", "Haryana, Meghalaya, and Mizoram", "Gujarat, Nagaland, and Manipur"],
    explanation_hi: "मध्य प्रदेश से छत्तीसगढ़, उत्तर प्रदेश से उत्तराखंड और बिहार से झारखंड राज्य का निर्माण नवंबर 2000 में हुआ।",
    explanation_en: "In 2000, MP was divided to form Chhattisgarh, UP for Uttarakhand, and Bihar for Jharkhand."
  },
  {
    id: 67,
    q_hi: "आंध्र प्रदेश का विभाजन करके 2014 में कौन सा नया राज्य बनाया गया?",
    q_en: "Which new State was created in 2014 by bifurcating Andhra Pradesh?",
    options_hi: ["तेलंगाना (Telangana)", "विदर्भ", "बोडोलैंड", "सौराष्ट्र"],
    options_en: ["Telangana", "Vidarbha", "Bodoland", "Saurashtra"],
    explanation_hi: "2 जून 2014 को आंध्र प्रदेश से अलग करके तेलंगाना राज्य का गठन किया गया।",
    explanation_en: "Telangana was formed on 2 June 2014 through the bifurcation of Andhra Pradesh."
  },
  {
    id: 68,
    q_hi: "महाराष्ट्र में वर्तमान समय में किस क्षेत्र को अलग राज्य बनाने की मांग और संघर्ष जारी है?",
    q_en: "In Maharashtra, which region continues to witness a struggle and demand for separate statehood?",
    options_hi: ["विदर्भ (Vidarbha)", "कोंकण", "मराठवाड़ा", "खानदेश"],
    options_en: ["Vidarbha", "Konkan", "Marathwada", "Khandesh"],
    explanation_hi: "एनसीईआरटी के अनुसार, महाराष्ट्र में विदर्भ क्षेत्र के लिए अलग राज्य की मांग अभी भी जारी है।",
    explanation_en: "As cited in NCERT, the Vidarbha region in Maharashtra has had an ongoing demand for separate statehood."
  },
  {
    id: 69,
    q_hi: "राष्ट्रीय आंदोलन के दौरान ही कांग्रेस ने राज्यों के गठन का क्या मुख्य आधार स्वीकार कर लिया था?",
    q_en: "During the freedom struggle itself, what foundational principle had the national movement accepted for state formation?",
    options_hi: ["समान भाषाई और सांस्कृतिक पहचान (Linguistic and cultural identity)", "केवल कर राजस्व क्षमता", "धार्मिक विभाजन", "ब्रिटिश गवर्नर की पसंद"],
    options_en: ["Common linguistic and cultural identity", "Only tax revenue yield", "Religious partition lines", "Discretion of British viceroys"],
    explanation_hi: "स्वतंत्रता संग्राम के दौरान ही यह तय हो गया था कि स्वतंत्र भारत में राज्यों का गठन भाषाई व सांस्कृतिक पहचान पर होगा।",
    explanation_en: "The national movement had firmly pledged that states in independent India would be organized along linguistic lines."
  },
  {
    id: 70,
    q_hi: "भाषाई राज्यों के निर्माण से भारतीय संघवाद पर क्या सकारात्मक प्रभाव पड़ा?",
    q_en: "What positive impact did the creation of linguistic states have on Indian federalism and national unity?",
    options_hi: ["इसने देश की एकता को तोड़ा नहीं बल्कि भारतीय संघ को और अधिक मजबूत व लोकतांत्रिक बनाया", "देश तुरंत विघटित हो गया", "राज्यों ने आपस में युद्ध शुरू कर दिए", "हिंदी भाषा पूरी तरह समाप्त हो गई"],
    options_en: ["It did not fracture the country; rather, it consolidated national unity and democratized governance", "The country fractured overnight", "States initiated interstate civil wars", "Hindi was permanently erased"],
    explanation_hi: "भाषाई राज्यों ने क्षेत्रीय अस्मिताओं को संतुष्ट करके अलगाववाद को रोका और राष्ट्रीय एकता को गहरा किया।",
    explanation_en: "Linguistic reorganization accommodated pluralism, eliminated grievances of marginalization, and deepened national unity."
  },

  // 71-80: Interstate Conflicts (Borders & Water Disputes)
  {
    id: 71,
    q_hi: "महाराष्ट्र और कर्नाटक के बीच किस प्रसिद्ध सीमावर्ती शहर को लेकर दशकों से पुराना विवाद चला आ रहा है?",
    q_en: "Over which prominent border city has a long-standing territorial dispute persisted between Maharashtra and Karnataka?",
    options_hi: ["बेलगाम / बेलगावी (Belgaum)", "हुबली", "धारवाड़", "कोल्हापुर"],
    options_en: ["Belgaum / Belagavi", "Hubli", "Dharwad", "Kolhapur"],
    explanation_hi: "महाराष्ट्र और कर्नाटक के बीच बेलगाम शहर पर नियंत्रण को लेकर भाषाई व क्षेत्रीय विवाद बना हुआ है।",
    explanation_en: "Maharashtra and Karnataka have a long-standing border dispute regarding the city of Belgaum (Belagavi)."
  },
  {
    id: 72,
    q_hi: "पूर्वोत्तर में किन दो राज्यों के बीच सीमा विवाद का मुद्दा बार-बार उभरता रहा है?",
    q_en: "In the North-East, which two states have experienced a long-standing border dispute cited in the chapter?",
    options_hi: ["मणिपुर और नगालैंड (Manipur and Nagaland)", "असम और सिक्किम", "त्रिपुरा और मिजोरम", "मेघालय और पश्चिम बंगाल"],
    options_en: ["Manipur and Nagaland", "Assam and Sikkim", "Tripura and Mizoram", "Meghalaya and West Bengal"],
    explanation_hi: "एनसीईआरटी पुस्तक के अनुसार मणिपुर और नगालैंड के बीच भी लंबे समय से सीमा विवाद रहा है।",
    explanation_en: "NCERT notes a long-standing interstate border demarcation dispute between Manipur and Nagaland."
  },
  {
    id: 73,
    q_hi: "पंजाब और हरियाणा दोनों राज्यों की संयुक्त राजधानी कौन सा शहर है, जिसे लेकर दोनों में विवाद है?",
    q_en: "Which joint capital city remains a bone of contention between Punjab and Haryana?",
    options_hi: ["चंडीगढ़ (Chandigarh)", "अमृतसर", "अंबाला", "शिमला"],
    options_en: ["Chandigarh", "Amritsar", "Ambala", "Shimla"],
    explanation_hi: "चंडीगढ़ दोनों राज्यों की साझा राजधानी है और दोनों राज्य इस पर अपना पूर्ण दावा करते हैं।",
    explanation_en: "The union territory of Chandigarh serves as the joint capital of both Punjab and Haryana, claimed by both."
  },
  {
    id: 74,
    q_hi: "1985 में तत्कालीन प्रधानमंत्री राजीव गांधी और पंजाब के नेतृत्व के बीच हुए समझौते में चंडीगढ़ के बारे में क्या सहमति बनी थी?",
    q_en: "In the 1985 Rajiv Gandhi-Longowal Accord, what understanding was reached regarding Chandigarh?",
    options_hi: ["चंडीगढ़ को पंजाब को सौंप दिया जाएगा (was to be handed over to Punjab)", "चंडीगढ़ को हरियाणा को दिया जाएगा", "चंडीगढ़ को नष्ट कर दिया जाएगा", "चंडीगढ़ को अलग देश बनाया जाएगा"],
    options_en: ["Chandigarh was to be formally transferred to Punjab", "Chandigarh was to be given to Haryana", "Chandigarh would be abandoned", "Chandigarh would become a sovereign enclave"],
    explanation_hi: "1985 के समझौते के अनुसार चंडीगढ़ को पंजाब को हस्तांतरित किया जाना था, परंतु यह अभी तक क्रियान्वित नहीं हुआ।",
    explanation_en: "Under the 1985 Rajiv-Longowal understanding, Chandigarh was to be transferred to Punjab, though it never materialized."
  },
  {
    id: 75,
    q_hi: "अंतर्राज्यीय सीमा विवादों की तुलना में नदियों के जल-बंटवारे के विवाद अधिक गंभीर और संवेदनशील क्यों होते हैं?",
    q_en: "Why are interstate river water disputes considered far more acute and volatile than territorial border disputes?",
    options_hi: ["क्योंकि जल विवाद सीधे किसानों की कृषि, आजीविका और करोड़ों लोगों के पीने के पानी से जुड़े होते हैं", "क्योंकि नदियां केवल सीमाएं बनाती हैं", "क्योंकि जल विवादों में कोई कानून नहीं होता", "क्योंकि नदियां जल्दी सूख जाती हैं"],
    options_en: ["Because water disputes directly impact agriculture, farmers' livelihoods, and drinking water security", "Because rivers only delineate boundaries", "Because water disputes have no legal recourse", "Because rivers dry up overnight"],
    explanation_hi: "सीमा विवाद भावनाओं से जुड़े होते हैं जबकि जल विवाद जीवन, आजीविका और अर्थव्यवस्था से जुड़े अत्यंत व्यावहारिक मुद्दे हैं।",
    explanation_en: "Border disputes are largely sentimental, whereas water conflicts involve existential drinking and irrigation needs."
  },
  {
    id: 76,
    q_hi: "प्रसिद्ध 'कावेरी जल विवाद' (Cauvery water dispute) मुख्य रूप से किन दो दक्षिणी राज्यों के बीच है?",
    q_en: "The historic 'Cauvery (Kaveri) water dispute' involves which two primary southern States?",
    options_hi: ["तमिलनाडु और कर्नाटक (Tamil Nadu and Karnataka)", "केरल और आंध्र प्रदेश", "कर्नाटक और महाराष्ट्र", "तेलंगाना और तमिलनाडु"],
    options_en: ["Tamil Nadu and Karnataka", "Kerala and Andhra Pradesh", "Karnataka and Maharashtra", "Telangana and Tamil Nadu"],
    explanation_hi: "कावेरी नदी के पानी को लेकर तमिलनाडु और कर्नाटक के बीच दशकों पुराना गंभीर कानूनी व राजनीतिक विवाद है।",
    explanation_en: "The Cauvery water sharing dispute is an acute interstate conflict between downstream Tamil Nadu and upstream Karnataka."
  },
  {
    id: 77,
    q_hi: "नर्मदा नदी के जल और बाँध परियोजनाओं को लेकर किन तीन राज्यों के बीच विवाद व खींचतान रही है?",
    q_en: "Over the sharing of Narmada river waters, which three States have been locked in inter-state disputes?",
    options_hi: ["गुजरात, मध्य प्रदेश और महाराष्ट्र", "राजस्थान, पंजाब और हरियाणा", "उत्तर प्रदेश, बिहार और बंगाल", "कर्नाटक, केरल और तमिलनाडु"],
    options_en: ["Gujarat, Madhya Pradesh, and Maharashtra", "Rajasthan, Punjab, and Haryana", "Uttar Pradesh, Bihar, and West Bengal", "Karnataka, Kerala, and Tamil Nadu"],
    explanation_hi: "नर्मदा नदी के जल, बिजली और विस्थापन को लेकर गुजरात, मध्य प्रदेश और महाराष्ट्र के बीच विवाद रहा है।",
    explanation_en: "Gujarat, Madhya Pradesh, and Maharashtra have contested the sharing of Narmada waters and dam benefits."
  },
  {
    id: 78,
    q_hi: "अंतर्राज्यीय नदी जल विवादों के निपटारे के लिए संविधान के अनुच्छेद 262 के तहत किस संस्थागत व्यवस्था का प्रावधान है?",
    q_en: "What institutional mechanism is provided under Article 262 of the Constitution for resolving interstate river disputes?",
    options_hi: ["अंतर्राज्यीय जल विवाद अधिकरण (River Water Tribunals)", "सेना की मध्यस्थता", "केवल राज्यपाल का फैसला", "विदेशी मध्यस्थता अदालत"],
    options_en: ["Inter-State River Water Disputes Tribunals", "Military arbitration", "Governor's unilateral decree", "Foreign arbitral tribunal"],
    explanation_hi: "संसद ने अंतर्राज्यीय नदी जल विवाद अधिनियम के तहत विशेष न्यायाधिकरणों (Tribunals) की स्थापना की है।",
    explanation_en: "Article 262 empowers Parliament to set up statutory River Water Disputes Tribunals to arbitrate conflicts."
  },
  {
    id: 79,
    q_hi: "न्यायाधिकरण (Tribunal) होने के बावजूद कावेरी जैसे नदी जल विवाद अंततः किस संस्था की शरण में पहुँचे हैं?",
    q_en: "Despite the existence of statutory water tribunals, where have persistent river disputes like Cauvery ultimately escalated?",
    options_hi: ["सर्वोच्च न्यायालय (Supreme Court)", "संयुक्त राष्ट्र", "योजना आयोग", "अंतरराष्ट्रीय न्यायालय (ICJ)"],
    options_en: ["The Supreme Court of India", "The United Nations", "The Planning Commission", "International Court of Justice"],
    explanation_hi: "न्यायाधिकरणों के निर्णयों के खिलाफ राज्य सरकारें विशेष अनुमति याचिका (SLP) लेकर सुप्रीम कोर्ट पहुँचती रही हैं।",
    explanation_en: "Discontented state governments have routinely moved the Supreme Court of India via special leave appeals."
  },
  {
    id: 80,
    q_hi: "एनसीईआरटी के अनुसार अंतर्राज्यीय विवादों का सर्वोत्तम व स्थायी समाधान किस माध्यम से हो सकता है?",
    q_en: "According to NCERT, through what approach can interstate conflicts be best and most durably resolved?",
    options_hi: ["परस्पर बातचीत, समझदारी और राजनीतिक वार्ताओं (Negotiations and mutual understanding) के द्वारा", "सैन्य बल के प्रयोग से", "राज्यों को राष्ट्रपति शासन में डालकर", "केवल अदालती मुकदमों से"],
    options_en: ["Negotiations, mutual understanding, and political dialogue", "Use of armed central paramilitary force", "Imposing permanent President's rule", "Purely adversarial court litigation"],
    explanation_hi: "चूंकि ये विवाद केवल कानूनी नहीं बल्कि गहरे राजनीतिक व भावनात्मक होते हैं, अतः आपसी समझ व वार्ता ही इनका श्रेष्ठ समाधान है।",
    explanation_en: "Because such disputes involve deep socio-political ramifications, dialogue and political consensus are paramount."
  },

  // 81-90: Special Provisions, Asymmetrical Federalism, Article 371
  {
    id: 81,
    q_hi: "भारतीय संघवाद की वह कौन सी असाधारण विशेषता है जिसके तहत विभिन्न राज्यों के साथ उनकी परिस्थितियों के अनुसार अलग व्यवहार (differential treatment) किया जाता है?",
    q_en: "What extraordinary constitutional feature allows Indian federalism to accord differential treatment to certain states?",
    options_hi: ["असममित संघवाद या विशेष प्रावधान (Asymmetrical Federalism / Special Provisions)", "कठोर संघवाद", "पूर्ण एकात्मकता", "अप्रत्यक्ष संघवाद"],
    options_en: ["Asymmetrical Federalism / Special Provisions", "Rigid symmetrical federalism", "Total Unitary hegemony", "Subordinate federalism"],
    explanation_hi: "भारतीय संविधान सभी राज्यों के लिए एक समान सांचे के बजाय विभिन्न राज्यों को विशेष परिस्थितियों में विशेष प्रावधान (अनुच्छेद 371 आदि) देता है।",
    explanation_en: "India practices asymmetrical federalism, providing specialized constitutional guarantees to address historical circumstances."
  },
  {
    id: 82,
    q_hi: "राज्य सभा में राज्यों के प्रतिनिधित्व के संबंध में भारत में कौन सा सिद्धांत अपनाया गया है?",
    q_en: "Regarding representation of states in the Rajya Sabha, which principle has India adopted?",
    options_hi: ["जनसंख्या के अनुपात में असममित प्रतिनिधित्व (बड़े राज्यों को अधिक, छोटे राज्यों को न्यूनतम सीटें)", "सभी राज्यों को बिल्कुल बराबर सीटें (जैसे अमेरिका की सीनेट में)", "केवल केंद्र शासित प्रदेशों का प्रतिनिधित्व", "केवल हिंदी भाषी राज्यों को प्रतिनिधित्व"],
    options_en: ["Asymmetrical representation proportional to state population", "Strict equal representation per state (as in US Senate)", "Representation only for Union Territories", "Representation restricted to Hindi-belt states"],
    explanation_hi: "भारत में अमेरिकी सीनेट (समान 2 सीटें) के विपरीत राज्यों की आबादी के अनुसार राज्य सभा में सीटें तय हैं, जैसे यूपी को 31 और पूर्वोत्तर राज्यों को 1 सीट।",
    explanation_en: "Unlike the US Senate's rigid equality (2 seats per state), Indian Rajya Sabha seats are allocated on population size."
  },
  {
    id: 83,
    q_hi: "पूर्वोत्तर राज्यों (असम, नगालैंड, अरुणाचल, मिजोरम आदि) को संविधान में विशेष प्रावधान क्यों दिए गए हैं?",
    q_en: "Why were special constitutional provisions accorded to North-Eastern states (Assam, Nagaland, Arunachal, Mizoram)?",
    options_hi: ["उनकी विशाल स्वदेशी जनजातीय आबादी, विशिष्ट इतिहास, भूमि संरक्षण और संस्कृति की रक्षा हेतु", "क्योंकि उनके पास बहुत अधिक उद्योग हैं", "क्योंकि वे भारत का हिस्सा नहीं बनना चाहते थे", "क्योंकि वहाँ केवल अंग्रेजी बोली जाती है"],
    options_en: ["To protect their sizeable indigenous tribal population, unique customs, land rights, and heritage", "Because they were heavily industrialized", "Because they boycotted the constitution", "Because they spoke English exclusively"],
    explanation_hi: "पूर्वोत्तर राज्यों में जनजातीय स्वायत्तता, रीति-रिवाजों और पारंपरिक भूमि अधिकारों को अक्षुण्ण रखने के लिए संविधान के अनुच्छेद 371 (A-H) में विशेष सुरक्षा दी गई।",
    explanation_en: "Special provisions (Articles 371A-H) were enacted to protect indigenous tribal land holdings, customary laws, and cultural practices."
  },
  {
    id: 84,
    q_hi: "पूर्वोत्तर के अलावा भारत के किन अन्य राज्यों के लिए संविधान में विशेष प्रावधान (Special Provisions) मौजूद हैं?",
    q_en: "Besides the North-East, for which other States do special provisions exist under Article 371?",
    options_hi: ["महाराष्ट्र, गुजरात, आंध्र प्रदेश, तेलंगाना, सिक्किम, गोवा और हिमाचल प्रदेश", "केवल दिल्ली और पंजाब", "केवल राजस्थान और हरियाणा", "केवल उत्तर प्रदेश और बिहार"],
    options_en: ["Maharashtra, Gujarat, Andhra Pradesh, Telangana, Sikkim, Goa, and Himachal Pradesh", "Only Delhi and Punjab", "Only Rajasthan and Haryana", "Only Uttar Pradesh and Bihar"],
    explanation_hi: "अनुच्छेद 371 के विभिन्न खंडों में महाराष्ट्र (विदर्भ), गुजरात (सौराष्ट्र), आंध्र, तेलंगाना, सिक्किम, गोवा व पहाड़ी हिमाचल के लिए विशेष व्यवस्थाएं हैं।",
    explanation_en: "Article 371 clauses provide regional development boards and special protections in Maharashtra, Gujarat, AP, Telangana, Sikkim, etc."
  },
  {
    id: 85,
    q_hi: "पहाड़ी राज्यों (जैसे हिमाचल प्रदेश) को विशेष दर्जा या प्रावधान देने का प्राथमिक उद्देश्य क्या होता है?",
    q_en: "What is the primary rationale for granting special category status / provisions to hilly States like Himachal Pradesh?",
    options_hi: ["दुर्गम भौगोलिक स्थिति, सीमित संसाधन आधार और आर्थिक विकास की विशेष चुनौतियाँ", "वहाँ कोई चुनाव न कराना", "उन्हें सेना के अधीन रखना", "वहाँ उद्योग लगाने पर प्रतिबंध"],
    options_en: ["Difficult terrain, sparse population, infrastructural bottlenecks, and high delivery costs", "Suspending elections in mountains", "Placing them permanently under military rule", "Banning all employment"],
    explanation_hi: "पहाड़ी राज्यों में कठिन भूगोल और बुनियादी ढांचे की उच्च लागत को ध्यान में रखकर केंद्र उन्हें वित्तीय व विकास सहायता में वरीयता देता है।",
    explanation_en: "Difficult topography, environmental fragility, and higher unit costs of development warrant specialized assistance."
  },
  {
    id: 86,
    q_hi: "असममित संघवाद (Asymmetrical Federalism) का मूल संवैधानिक उद्देश्य क्या है?",
    q_en: "What is the fundamental constitutional purpose of Asymmetrical Federalism in a plural society?",
    options_hi: ["विविधताओं और ऐतिहासिक विशिष्टताओं का सम्मान करते हुए राष्ट्रीय एकता को सुदृढ़ करना", "राज्यों को आपस में लड़ाना", "कुछ राज्यों को दूसरों से श्रेष्ठ बनाना", "संसद की शक्ति को कमजोर करना"],
    options_en: ["Fostering national cohesion by accommodating unique regional diversities and historical anomalies", "Encouraging inter-state animosity", "Creating superior and inferior classes of citizens", "Undermining parliamentary sovereignty"],
    explanation_hi: "यह व्यवस्था जबरन एकरूपता थोपने के बजाय स्थानीय वास्तविकताओं को मान्यता देकर देश को अखंड रखती है।",
    explanation_en: "It accommodates peculiar local requirements, defusing separatism without enforcing coercive homogenization."
  },
  {
    id: 87,
    q_hi: "सिक्किम को भारतीय संघ में शामिल करने के समय किस अनुच्छेद के तहत विशेष संवैधानिक सुरक्षा प्रदान की गई थी?",
    q_en: "Under which Article were special constitutional provisions extended to Sikkim upon joining the Indian Union in 1975?",
    options_hi: ["अनुच्छेद 371-च (Article 371F)", "अनुच्छेद 370", "अनुच्छेद 356", "अनुच्छेद 19"],
    options_en: ["Article 371F", "Article 370", "Article 356", "Article 19"],
    explanation_hi: "36वें संविधान संशोधन द्वारा सिक्किम के पुराने कानूनों, संपत्ति अधिकारों और विधानसभा के लिए अनुच्छेद 371F जोड़ा गया।",
    explanation_en: "Article 371F was inserted by the 36th Amendment to protect Sikkim's existing laws and territorial rights."
  },
  {
    id: 88,
    q_hi: "नगालैंड के पारंपरिक रीति-रिवाजों और भूमि अधिकारों की रक्षा संविधान के किस अनुच्छेद द्वारा की गई है?",
    q_en: "Customary laws and land ownership of the Nagas are protected under which constitutional provision?",
    options_hi: ["अनुच्छेद 371-क (Article 371A)", "अनुच्छेद 370", "अनुच्छेद 352", "अनुच्छेद 300A"],
    options_en: ["Article 371A", "Article 370", "Article 352", "Article 300A"],
    explanation_hi: "अनुच्छेद 371A के तहत संसद का कोई भी कानून नगा धार्मिक प्रथाओं और भूमि हस्तांतरण पर राज्य विधानसभा की सहमति के बिना लागू नहीं होता।",
    explanation_en: "Article 371A mandates that Acts of Parliament regarding Naga religious/customary laws and land require approval of the Nagaland Assembly."
  },
  {
    id: 89,
    q_hi: "संविधान के विशेष प्रावधानों के बावजूद पूर्वोत्तर के कुछ हिस्सों में किस चुनौती का सामना करना पड़ा है?",
    q_en: "Despite special constitutional provisions, which challenge has persisted in parts of the North-Eastern region?",
    options_hi: ["अलगाववाद और उग्रवाद (Alienation and Insurgency)", "अत्यधिक औद्योगिकीकरण", "जनसंख्या की भारी कमी", "सड़कों का अत्यधिक संजाल"],
    options_en: ["Alienation and Insurgency", "Hyper-industrialization", "Severe depopulation", "Excessive highway construction"],
    explanation_hi: "एनसीईआरटी के अनुसार इन संवैधानिक प्रावधानों के बावजूद इस क्षेत्र के कुछ हिस्सों में अलगाव की भावना और उग्रवाद पूरी तरह समाप्त नहीं हो सके हैं।",
    explanation_en: "As acknowledged in the chapter, special provisions have not fully stemmed feelings of alienation and insurgency in some pockets."
  },
  {
    id: 90,
    q_hi: "क्या विशेष प्रावधानों (Special Provisions) से अन्य राज्यों में असंतोष उत्पन्न होता है?",
    q_en: "Do special provisions for certain states generate resentment, and how is it justified?",
    options_hi: ["कभी-कभी असंतोष हो सकता है, परंतु विविधता वाले बड़े देश में राष्ट्रीय एकता बनाए रखने हेतु यह आवश्यक संतुलन है", "यह पूरी तरह असंवैधानिक है", "इससे सभी राज्य संघ छोड़ देते हैं", "केंद्र सरकार समाप्त हो जाती है"],
    options_en: ["Occasional political resentment arises, yet it serves as an indispensable tool for sustaining unity in diversity", "It is blatantly unconstitutional", "It causes all states to secede", "It disbands the central executive"],
    explanation_hi: "अन्य राज्यों में कभी-कभी यह सवाल उठता है, लेकिन देश की अखंडता और पिछड़े/जनजातीय क्षेत्रों के विश्वास को बनाए रखने के लिए यह अनिवार्य है।",
    explanation_en: "While other units may sometimes perceive asymmetry as favoritism, it remains vital for managing complex socio-cultural heterogeneity."
  },

  // 91-100: Jammu & Kashmir, Article 370, 2019 Reorganisation, Rainbow Metaphor
  {
    id: 91,
    q_hi: "अक्टूबर 1947 में महाराजा हरि सिंह को भारत से सैन्य सहायता मांगने और विलय पत्र पर हस्ताक्षर करने के लिए किसने विवश किया था?",
    q_en: "In October 1947, what forced Maharaja Hari Singh to seek Indian military aid and sign the Instrument of Accession?",
    options_hi: ["पाकिस्तान द्वारा भेजे गए कबाइली घुसपैठियों का हमला", "चीन की सेना का आक्रमण", "संयुक्त राष्ट्र का आदेश", "ब्रिटिश वायसराय की धमकी"],
    options_en: ["Invasion by Pakistani-backed armed tribal infiltrators", "Chinese army invasion", "UN Security Council decree", "Threats by the British Viceroy"],
    explanation_hi: "अक्टूबर 1947 में पाकिस्तान की ओर से कबाइली हमलावरों ने कश्मीर पर धावा बोल दिया, जिससे महाराजा ने भारत से रक्षा सहायता मांगी।",
    explanation_en: "In October 1947, Pakistan sent armed tribal raiders to annex Kashmir, compelling Hari Singh to accede to India."
  },
  {
    id: 92,
    q_hi: "संविधान के किस पूर्ववर्ती अनुच्छेद के तहत जम्मू और कश्मीर को विशेष स्वायत्त दर्जा दिया गया था?",
    q_en: "Under which former constitutional article was Jammu and Kashmir accorded a special autonomous status?",
    options_hi: ["अनुच्छेद 370 (Article 370)", "अनुच्छेद 356", "अनुच्छेद 250", "अनुच्छेद 368"],
    options_en: ["Article 370", "Article 356", "Article 250", "Article 368"],
    explanation_hi: "अनुच्छेद 370 के तहत जम्मू-कश्मीर को अपना अलग संविधान, झंडा और विशेष स्वायत्तता प्राप्त थी।",
    explanation_en: "Article 370 granted temporary special status and internal autonomy to the State of Jammu and Kashmir."
  },
  {
    id: 93,
    q_hi: "अनुच्छेद 370 के तहत संघ सूची और समवर्ती सूची के विषयों पर कानून बनाने के लिए केंद्र को किसकी सहमति (concurrence) लेनी पड़ती थी?",
    q_en: "Under Article 370, whose concurrence was required for Parliament to make laws on subjects beyond defense, foreign affairs, and communications?",
    options_hi: ["जम्मू-कश्मीर की राज्य सरकार की (J&K State Government)", "केवल राज्यपाल की", "पाकिस्तान की सरकार की", "संयुक्त राष्ट्र की"],
    options_en: ["State Government of Jammu and Kashmir", "Only the Governor", "Government of Pakistan", "United Nations"],
    explanation_hi: "अन्य राज्यों की तरह तीनों सूचियां स्वतः लागू नहीं होती थीं; राज्य सरकार की सहमति अनिवार्य थी।",
    explanation_en: "Unlike other states where the Seventh Schedule applied automatically, J&K required state concurrence for applying federal laws."
  },
  {
    id: 94,
    q_hi: "पूर्व व्यवस्था में जम्मू और कश्मीर पर निम्नलिखित में से कौन सा प्रावधान लागू नहीं होता था?",
    q_en: "Under the previous constitutional arrangement, which of the following did NOT apply to Jammu and Kashmir?",
    options_hi: ["वित्तीय आपातकाल (अनुच्छेद 360) और राज्य के नीति निदेशक तत्व", "संसद द्वारा पारित कोई भी कानून", "उच्च न्यायालय", "राष्ट्रपति का पद"],
    options_en: ["Financial Emergency (Article 360) and Directive Principles of State Policy", "Any law passed by Parliament", "High Court jurisdiction", "The office of the President"],
    explanation_hi: "जम्मू-कश्मीर में वित्तीय आपातकाल (Art 360) लागू नहीं किया जा सकता था और नीति-निदेशक सिद्धांत राज्य पर लागू नहीं होते थे।",
    explanation_en: "Financial emergency under Art 360 could not be declared, and Directive Principles were not applicable to J&K."
  },
  {
    id: 95,
    q_hi: "जम्मू और कश्मीर पुनर्गठन अधिनियम (Jammu and Kashmir Reorganisation Act) किस वर्ष संसद द्वारा पारित किया गया?",
    q_en: "In which year was the Jammu and Kashmir Reorganisation Act enacted by Parliament?",
    options_hi: ["2019", "2014", "2017", "2020"],
    options_en: ["2019", "2014", "2017", "2020"],
    explanation_hi: "अगस्त 2019 में संसद ने जम्मू और कश्मीर पुनर्गठन अधिनियम पारित किया, जिससे अनुच्छेद 370 के विशेष प्रावधान निष्प्रभावी हुए।",
    explanation_en: "In August 2019, Parliament enacted the Jammu and Kashmir Reorganisation Act, abrogating its special status."
  },
  {
    id: 96,
    q_hi: "2019 के पुनर्गठन अधिनियम द्वारा जम्मू और कश्मीर राज्य को किन दो केंद्र शासित प्रदेशों (UTs) में विभाजित किया गया?",
    q_en: "Under the 2019 Act, the State of Jammu and Kashmir was bifurcated into which two Union Territories?",
    options_hi: ["(i) जम्मू और कश्मीर तथा (ii) लद्दाख", "(i) श्रीनगर तथा (ii) जम्मू", "(i) गिलगित तथा (ii) लेह", "(i) कश्मीर तथा (ii) कारगिल"],
    options_en: ["(i) Jammu & Kashmir, and (ii) Ladakh", "(i) Srinagar, and (ii) Jammu", "(i) Gilgit, and (ii) Leh", "(i) Kashmir, and (ii) Kargil"],
    explanation_hi: "राज्य को दो केंद्र शासित प्रदेशों: (1) जम्मू और कश्मीर (विधानसभा सहित) तथा (2) लद्दाख (बिना विधानसभा) में विभाजित किया गया।",
    explanation_en: "The erstwhile state was bifurcated into two Union Territories: (i) Jammu and Kashmir, and (ii) Ladakh."
  },
  {
    id: 97,
    q_hi: "जम्मू और कश्मीर का नया केंद्र शासित प्रदेशी ढांचा किस ऐतिहासिक तारीख से प्रभावी (in effect) हुआ?",
    q_en: "From which historic date did the new Union Territory administrative arrangement come into effect?",
    options_hi: ["31 अक्टूबर 2019 (सरदार पटेल जयंती)", "15 अगस्त 2019", "26 जनवरी 2020", "2 अक्टूबर 2019"],
    options_en: ["31 October 2019 (Sardar Patel Jayanti)", "15 August 2019", "26 January 2020", "2 October 2019"],
    explanation_hi: "यह नया पुनर्गठित ढांचा सरदार वल्लभभाई पटेल की जयंती पर 31 अक्टूबर 2019 से विधिवत लागू हुआ।",
    explanation_en: "The reorganization took effect on 31 October 2019, commemorating the birth anniversary of Sardar Vallabhbhai Patel."
  },
  {
    id: 98,
    q_hi: "अध्याय के निष्कर्ष में संघवाद की तुलना किस सुंदर प्राकृतिक परिघटना से की गई है?",
    q_en: "In the concluding section of Chapter 7, to which natural visual phenomenon is federalism compared?",
    options_hi: ["इंद्रधनुष (Rainbow - जहां प्रत्येक रंग अलग है, फिर भी मिलकर सामंजस्यपूर्ण स्वरूप बनाते हैं)", "समुद्र की लहरें", "विशाल पर्वत", "सौर मंडल"],
    options_en: ["A Rainbow (where each color is separate, yet together they form a harmonious pattern)", "Ocean waves", "A high mountain peak", "The solar system"],
    explanation_hi: "एनसीईआरटी में लिखा है: 'संघवाद एक इंद्रधनुष की तरह है, जहाँ प्रत्येक रंग अलग है, फिर भी वे मिलकर एक सुंदर व सामंजस्यपूर्ण स्वरूप बनाते हैं।'",
    explanation_en: "Federalism is like a rainbow: each colour retains its distinct hue, yet together they create a harmonious synthesis."
  },
  {
    id: 99,
    q_hi: "एनसीईआरटी के अनुसार, किसी देश में जबरन या थोपी गई एकता (forced unity) का अंतिम परिणाम क्या होता है?",
    q_en: "According to the chapter conclusion, what is the ultimate consequence of attempting to enforce 'forced unity'?",
    options_hi: ["यह सामाजिक कलह, अलगाव पैदा करती है और अंततः राष्ट्रीय एकता को ही नष्ट कर देती है", "यह देश को विश्व गुरु बनाती है", "यह सभी नागरिकों को अमीर बनाती है", "यह न्यायपालिका को समाप्त करती है"],
    options_en: ["It generates greater social strife and alienation, and tends ultimately to destroy national unity", "It makes the country a superpower", "It enriches all citizens instantly", "It abolishes court systems"],
    explanation_hi: "विविधताओं को दबाकर बनाई गई जबरन एकता से असंतोष फूट पड़ता है; वास्तविक एकता केवल स्वायत्तता और विविधता के सम्मान से संभव है।",
    explanation_en: "Streamlining differences by force breeds resentment and secessionism; only sensitive cooperative federalism protects unity."
  },
  {
    id: 100,
    q_hi: "एक जीवंत और सफल सहकारी संघवाद (Cooperative Federalism) की वास्तविक आधारशिला क्या है?",
    q_en: "What constitutes the true bedrock for a vibrant and successful cooperative federalism in India?",
    options_hi: ["पारस्परिक विश्वास, सहनशीलता, सहयोग की भावना और स्वायत्तता की मांगों के प्रति संवेदनशील राजव्यवस्था", "कठोर पुलिस बल का प्रयोग", "संसद द्वारा सभी राज्य सरकारों को बर्खास्त करना", "सभी क्षेत्रीय भाषाओं को बंद करना"],
    options_en: ["Mutual trust, toleration, a spirit of cooperation, and a responsive polity sensitive to autonomy", "Coercive police deployment", "Arbitrary dismissal of state ministries", "Suppression of regional languages"],
    explanation_hi: "कोई भी केवल कानूनी फॉर्मूला संघवाद नहीं चला सकता; जब तक राजनीतिक संस्कृति में आपसी विश्वास, सहनशीलता और सहयोग की भावना न हो।",
    explanation_en: "Legal structures alone cannot guarantee federal success; mutual trust, political restraint, and collaborative accommodation are essential."
  }
];

// Shuffle array using Fisher-Yates
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Randomize options for each question
const processedQuestions = rawQuestions.map(q => {
  // Array of indices [0, 1, 2, 3]
  const indices = [0, 1, 2, 3];
  shuffle(indices);

  const randomized_hi = indices.map(idx => q.options_hi[idx]);
  const randomized_en = indices.map(idx => q.options_en[idx]);
  // The original correct answer was at index 0. Find where 0 went.
  const newCorrectIndex = indices.indexOf(0);

  return {
    id: q.id,
    q_hi: q.q_hi,
    q_en: q.q_en,
    options_hi: randomized_hi,
    options_en: randomized_en,
    correct: newCorrectIndex,
    explanation_hi: q.explanation_hi,
    explanation_en: q.explanation_en
  };
});

const targetDir = 'C:\\Users\\Manoj\\nextsemorg\\NextSemNCERT\\FederalismChapter7';
fs.writeFileSync(path.join(targetDir, 'questions.json'), JSON.stringify(processedQuestions, null, 2), 'utf8');
console.log(`Successfully generated and saved ${processedQuestions.length} randomized bilingual questions to ${path.join(targetDir, 'questions.json')}`);
