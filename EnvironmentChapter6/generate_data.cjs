const fs = require('fs');
const path = require('path');

// 100 Bilingual Questions on Chapter 6: पर्यावरण और प्राकृतिक संसाधन (Environment and Natural Resources)
const questions = [
  // 1-10: Intro, Limits to Growth, UNEP, Earth Summit
  {
    id: 1,
    q_hi: "वैश्विक राजनीति में पर्यावरण के मसलों ने प्रमुख रूप से किस दशक से ज़ोर पकड़ा?",
    q_en: "From which decade did environmental issues gain significant momentum in world politics?",
    options_hi: ["1950 का दशक", "1960 का दशक", "1970 का दशक", "1980 का दशक"],
    options_en: ["1960s", "1950s", "1970s", "1980s"],
    correct: 0,
    explanation_hi: "एनसीईआरटी अध्याय 6 के अनुसार, 1960 के दशक से पर्यावरण के मसलों ने विश्व राजनीति में ज़ोर पकड़ा।",
    explanation_en: "According to NCERT Chapter 6, environmental issues gained momentum in world politics from the 1960s onwards."
  },
  {
    id: 2,
    q_hi: "विद्वत समूह 'क्लब ऑफ रोम' ने 1972 में किस शीर्षक से ऐतिहासिक पुस्तक प्रकाशित की थी?",
    q_en: "Under which title did the scholarly group 'Club of Rome' publish a historic book in 1972?",
    options_hi: ["लिमिट्स टू ग्रोथ", "अवर कॉमन फ्यूचर", "साइलेंट स्प्रिंग", "अर्थ इन बैलेंस"],
    options_en: ["Limits to Growth", "Our Common Future", "Silent Spring", "Earth in Balance"],
    correct: 0,
    explanation_hi: "1972 में 'क्लब ऑफ रोम' ने 'लिमिट्स टू ग्रोथ' (Limits to Growth) शीर्षक से पुस्तक प्रकाशित की थी।",
    explanation_en: "In 1972, the Club of Rome published the book titled 'Limits to Growth'."
  },
  {
    id: 3,
    q_hi: "पुस्तक 'लिमिट्स टू ग्रोथ' मुख्य रूप से किस विषय पर चेतावनी देती है?",
    q_en: "What does the book 'Limits to Growth' primarily warn against?",
    options_hi: ["बढ़ती जनसंख्या के आलोक में प्राकृतिक संसाधनों का विनाश", "परमाणु हथियारों का प्रसार", "अंतरिक्ष अन्वेषण की लागत", "डिजिटल विभाजन"],
    options_en: ["Depletion of natural resources amidst growing population", "Proliferation of nuclear weapons", "Costs of space exploration", "Digital divide"],
    correct: 0,
    explanation_hi: "यह पुस्तक दुनिया की बढ़ती जनसंख्या के आलोक में प्राकृतिक संसाधनों के विनाश के अंदेशे को दर्शाती है।",
    explanation_en: "The book highlights the looming danger of depletion of natural resources in view of rising global population."
  },
  {
    id: 4,
    q_hi: "UNEP का पूर्ण रूप (Full Form) क्या है?",
    q_en: "What is the full form of UNEP?",
    options_hi: ["संयुक्त राष्ट्र पर्यावरण कार्यक्रम (United Nations Environment Programme)", "संयुक्त राष्ट्र ऊर्जा परियोजना (United Nations Energy Project)", "संयुक्त राष्ट्र आर्थिक भागीदारी (United Nations Economic Partnership)", "संयुक्त राष्ट्र पारिस्थितिकी प्रोटोकॉल (United Nations Ecology Protocol)"],
    options_en: ["United Nations Environment Programme", "United Nations Energy Project", "United Nations Economic Partnership", "United Nations Ecology Protocol"],
    correct: 0,
    explanation_hi: "UNEP का अर्थ United Nations Environment Programme (संयुक्त राष्ट्र पर्यावरण कार्यक्रम) है।",
    explanation_en: "UNEP stands for United Nations Environment Programme."
  },
  {
    id: 5,
    q_hi: "1992 का संयुक्त राष्ट्र पर्यावरण और विकास सम्मेलन (पृथ्वी सम्मेलन) किस शहर में आयोजित हुआ था?",
    q_en: "In which city was the 1992 UN Conference on Environment and Development (Earth Summit) held?",
    options_hi: ["रियो डी जेनेरियो (ब्राज़ील)", "क्योटो (जापान)", "मॉन्ट्रियल (कनाडा)", "जिनेवा (स्विट्ज़रलैंड)"],
    options_en: ["Rio de Janeiro (Brazil)", "Kyoto (Japan)", "Montreal (Canada)", "Geneva (Switzerland)"],
    correct: 0,
    explanation_hi: "1992 का पृथ्वी सम्मेलन ब्राज़ील के शहर रियो डी जेनेरियो में आयोजित हुआ था।",
    explanation_en: "The 1992 Earth Summit was held in Rio de Janeiro, Brazil."
  },
  {
    id: 6,
    q_hi: "1992 के रियो पृथ्वी सम्मेलन में कितने देशों ने भाग लिया था?",
    q_en: "How many countries participated in the 1992 Rio Earth Summit?",
    options_hi: ["170 देश", "150 देश", "193 देश", "120 देश"],
    options_en: ["170 countries", "150 countries", "193 countries", "120 countries"],
    correct: 0,
    explanation_hi: "इस सम्मेलन में 170 देशों, हज़ारों स्वयंसेवी संगठनों (NGOs) और बहुराष्ट्रीय निगमों ने भाग लिया।",
    explanation_en: "170 countries, thousands of NGOs, and numerous multinational corporations took part in the Summit."
  },
  {
    id: 7,
    q_hi: "रियो सम्मेलन (1992) से पाँच वर्ष पूर्व (1987 में) कौन सी ऐतिहासिक रिपोर्ट छपी थी?",
    q_en: "Which landmark report was published five years prior to the Rio Summit in 1987?",
    options_hi: ["ब्रंटलैंड रिपोर्ट ('अवर कॉमन फ्यूचर')", "क्लब ऑफ रोम रिपोर्ट", "मानव विकास रिपोर्ट 1987", "क्योटो घोषणापत्र"],
    options_en: ["Brundtland Report ('Our Common Future')", "Club of Rome Report", "Human Development Report 1987", "Kyoto Declaration"],
    correct: 0,
    explanation_hi: "1987 में 'अवर कॉमन फ्यूचर' (Our Common Future) शीर्षक से ब्रंटलैंड रिपोर्ट (Brundtland Report) प्रकाशित हुई थी।",
    explanation_en: "In 1987, the Brundtland Report titled 'Our Common Future' was published."
  },
  {
    id: 8,
    q_hi: "ब्रंटलैंड रिपोर्ट (1987) ने आर्थिक विकास के किस स्वरूप पर आगाह किया था?",
    q_en: "What did the Brundtland Report (1987) warn about regarding prevailing economic development?",
    options_hi: ["चालू तौर-तरीके आगे चलकर टिकाऊ साबित नहीं होंगे", "केवल परमाणु ऊर्जा ही भविष्य है", "कृषि उत्पादन दोगुना होगा", "विकासशील देशों को औद्योगीकरण पूरी तरह रोक देना चाहिए"],
    options_en: ["Current patterns of economic growth will not prove sustainable", "Nuclear energy is the only future", "Agricultural yields will double", "Developing nations should halt industrialization entirely"],
    correct: 0,
    explanation_hi: "रिपोर्ट में चेताया गया था कि आर्थिक विकास के चालू तौर-तरीके आगे चलकर टिकाऊ (sustainable) साबित नहीं होंगे।",
    explanation_en: "The report warned that conventional development practices would not be sustainable in the long term."
  },
  {
    id: 9,
    q_hi: "रियो सम्मेलन में विकास के तौर-तरीकों के रूप में किस महत्वपूर्ण दस्तावेज़ को प्रस्तुत किया गया?",
    q_en: "Which key document recommending development methods was adopted at the Rio Summit?",
    options_hi: ["एजेंडा-21 (Agenda-21)", "एजेंडा-50", "क्योटो संधि", "मॉन्ट्रियल प्रोटोकॉल"],
    options_en: ["Agenda-21", "Agenda-50", "Kyoto Pact", "Montreal Protocol"],
    correct: 0,
    explanation_hi: "रियो सम्मेलन में विकास के दिशा-निर्देशों के रूप में 'एजेंडा-21' की रूपरेखा प्रस्तुत की गई थी।",
    explanation_en: "Agenda-21 was put forward at the Rio Summit as a framework for sustainable development practices."
  },
  {
    id: 10,
    q_hi: "कुछ आलोचकों के अनुसार 'एजेंडा-21' का झुकाव पर्यावरण संरक्षण के बजाय किस ओर अधिक है?",
    q_en: "According to some critics, Agenda-21 leans more towards what, rather than environmental conservation?",
    options_hi: ["आर्थिक वृद्धि (Economic Growth)", "हथियार नियंत्रण", "जनसंख्या नियंत्रण", "सांस्कृतिक संरक्षण"],
    options_en: ["Economic growth", "Arms control", "Population control", "Cultural preservation"],
    correct: 0,
    explanation_hi: "आलोचकों का तर्क है कि एजेंडा-21 पर्यावरण संरक्षण को सुनिश्चित करने के बजाय आर्थिक वृद्धि की ओर अधिक झुका हुआ है।",
    explanation_en: "Critics argue that Agenda-21 tilts towards economic growth rather than ensuring direct ecological conservation."
  },

  // 11-20: North vs South Divide, Global Commons
  {
    id: 11,
    q_hi: "रियो सम्मेलन में पर्यावरण को लेकर उत्तरी और दक्षिणी गोलार्द्ध के देशों में क्या अंतर उभरा?",
    q_en: "What primary divide emerged between Northern and Southern hemisphere nations at the Rio Summit?",
    options_hi: ["उत्तर ओज़ोन व ग्लोबल वार्मिंग को लेकर चिंतित था, जबकि दक्षिण आर्थिक विकास व गरीबी को लेकर", "उत्तर केवल नदियों को लेकर चिंतित था, दक्षिण अंतरिक्ष को लेकर", "दोनों में कोई मतभेद नहीं था", "दक्षिण ने किसी भी पर्यावरण नियम पर हस्ताक्षर करने से मना कर दिया"],
    options_en: ["North focused on ozone depletion & global warming, South on poverty & development", "North focused only on rivers, South on outer space", "There was no disagreement whatsoever", "South refused all environmental treaties"],
    correct: 0,
    explanation_hi: "उत्तरी (विकसित) देशों की मुख्य चिंता ओज़ोन छेद व ग्लोबल वार्मिंग थी, जबकि दक्षिणी (विकासशील) देश आर्थिक विकास व गरीबी उन्मूलन के प्रति अधिक फिक्रमंद थे।",
    explanation_en: "Developed North prioritized ozone layer and global warming; developing South was focused on economic growth and poverty eradication."
  },
  {
    id: 12,
    q_hi: "'टिकाऊ विकास' (Sustainable Development) से क्या तात्पर्य है?",
    q_en: "What is meant by 'Sustainable Development'?",
    options_hi: ["आर्थिक वृद्धि इस प्रकार हो जिससे पर्यावरण को नुकसान न पहुँचे", "केवल जंगलों को काटना बंद करना", "औद्योगिक उत्पादन पर पूरी तरह रोक लगाना", "विकास को केवल विकसित देशों तक सीमित रखना"],
    options_en: ["Economic growth achieved without harming the environment", "Only stopping the felling of trees", "Completely halting industrial manufacturing", "Restricting development to developed countries"],
    correct: 0,
    explanation_hi: "टिकाऊ विकास का आशय ऐसे विकास से है जिसमें भावी पीढ़ी और पर्यावरण को हानि पहुँचाए बिना वर्तमान ज़रूरतें पूरी हों।",
    explanation_en: "Sustainable development means economic progress that meets present needs without degrading the environment or compromising future generations."
  },
  {
    id: 13,
    q_hi: "संयुक्त राष्ट्र की मानव विकास रिपोर्ट (2016) के अनुसार विकासशील देशों की कितनी जनता को स्वच्छ जल उपलब्ध नहीं था?",
    q_en: "According to the UN Human Development Report (2016), how many people in developing nations lacked access to clean water?",
    options_hi: ["66.3 करोड़", "45 करोड़", "1 अरब", "30 लाख"],
    options_en: ["66.3 crore (663 million)", "45 crore", "1 billion", "30 lakh"],
    correct: 0,
    explanation_hi: "मानव विकास रिपोर्ट 2016 के अनुसार विकासशील देशों की 66.3 करोड़ जनता को स्वच्छ पेयजल उपलब्ध नहीं होता।",
    explanation_en: "According to HDR 2016, 66.3 crore (663 million) people in developing nations lacked safe drinking water."
  },
  {
    id: 14,
    q_hi: "मानव विकास रिपोर्ट 2016 के अनुसार विकासशील देशों में साफ-सफाई व स्वच्छ जल के अभाव में हर साल कितने बच्चे मौत के शिकार होते हैं?",
    q_en: "According to HDR 2016, how many children die every year due to lack of sanitation and clean water in developing nations?",
    options_hi: ["30 लाख से ज़्यादा", "10 लाख", "5 लाख", "50 लाख"],
    options_en: ["More than 30 lakh (3 million)", "10 lakh", "5 lakh", "50 lakh"],
    correct: 0,
    explanation_hi: "साफ-सफाई की कमी और दूषित जल के कारण विकासशील देशों में हर साल 30 लाख से अधिक बच्चे दम तोड़ देते हैं।",
    explanation_en: "More than 3 million (30 lakh) children die annually due to waterborne diseases and unhygienic conditions."
  },
  {
    id: 15,
    q_hi: "मानव विकास रिपोर्ट 2016 के अनुसार विकासशील देशों की कितनी आबादी साफ-सफाई (sanitation) की सुविधा से वंचित है?",
    q_en: "According to HDR 2016, how much population in developing nations is deprived of sanitation facilities?",
    options_hi: ["2 अरब 40 करोड़", "1 अरब 20 करोड़", "50 करोड़", "3 अरब"],
    options_en: ["2 billion 400 million (2.4 billion)", "1.2 billion", "500 million", "3 billion"],
    correct: 0,
    explanation_hi: "रिपोर्ट के अनुसार विकासशील देशों की 2 अरब 40 करोड़ आबादी साफ-सफाई की बुनियादी सुविधा से वंचित है।",
    explanation_en: "The report documented that 2.4 billion (240 crore) people lacked adequate sanitation facilities."
  },
  {
    id: 16,
    q_hi: "मध्य एशिया में कौन सा प्रसिद्ध सागर पानी के अत्यधिक दोहन और लवणता के कारण सूख गया?",
    q_en: "Which famous inland sea in Central Asia dried up due to toxic salinization and overuse of water?",
    options_hi: ["अराल सागर (Aral Sea)", "कैस्पियन सागर", "मृत सागर (Dead Sea)", "लाल सागर"],
    options_en: ["Aral Sea", "Caspian Sea", "Dead Sea", "Red Sea"],
    correct: 0,
    explanation_hi: "अराल सागर का जलस्तर अत्यधिक घट गया तथा लवणता अत्यधिक बढ़ जाने से मत्स्य व जहाज़रानी उद्योग समाप्त हो गया।",
    explanation_en: "The Aral Sea shrank dramatically and suffered hypersalinity, destroying local fisheries and shipping."
  },
  {
    id: 17,
    q_hi: "'साझी संपदा' (Common Property Resources) किसे कहा जाता है?",
    q_en: "What is meant by 'Common Property Resources'?",
    options_hi: ["वे संसाधन जिन पर किसी एक व्यक्ति का नहीं बल्कि पूरे समुदाय का अधिकार होता है", "वे संसाधन जो केवल निजी कंपनियों के स्वामित्व में होते हैं", "संसाधन जिन पर केवल सरकार का एकाधिकार हो", "विदेशी बैंकों द्वारा वित्तपोषित संपत्तियां"],
    options_en: ["Resources not owned by a single individual but by the entire community", "Resources owned solely by private conglomerates", "Resources monopolized strictly by central government", "Assets funded by foreign banks"],
    correct: 0,
    explanation_hi: "साझी संपदा उन संसाधनों को कहते हैं जिन पर किसी एक व्यक्ति का नहीं बल्कि पूरे समुदाय का सामूहिक अधिकार होता है।",
    explanation_en: "Common property refers to resources over which a whole community has shared ownership and usage rights."
  },
  {
    id: 18,
    q_hi: "पारंपरिक भारतीय ग्रामीण संदर्भ में साझी संपदा का उदाहरण निम्नलिखित में से कौन सा है?",
    q_en: "Which of the following is an example of common property in traditional Indian rural society?",
    options_hi: ["संयुक्त परिवार का चूल्हा, चारागाह, मैदान व कुआँ", "व्यक्तिगत मोबाइल फोन", "निजी मोटर कार", "कंपनी के शेयर"],
    options_en: ["Joint-family hearth, community grazing pasture, common grounds & village well", "Personal mobile phone", "Private motor car", "Corporate shares"],
    correct: 0,
    explanation_hi: "संयुक्त परिवार का चूल्हा, साझा चारागाह, मैदान, कुआँ या नदी साझी संपदा के उत्कृष्ट उदाहरण हैं।",
    explanation_en: "The joint-family stove, shared grazing pasture, village grounds, wells, and rivers are classic common property examples."
  },
  {
    id: 19,
    q_hi: "'वैश्विक संपदा' या 'मानवता की साझी विरासत' (Global Commons) में निम्नलिखित में से कौन शामिल नहीं है?",
    q_en: "Which of the following is NOT included under the 'Global Commons' / 'Common Heritage of Mankind'?",
    options_hi: ["किसी देश की आंतरिक कृषि योग्य निजी भूमि", "पृथ्वी का वायुमंडल", "अंटार्कटिका", "समुद्री सतह और बाहरी अंतरिक्ष"],
    options_en: ["Privately owned agricultural farmland inside a nation", "Earth's atmosphere", "Antarctica", "Ocean floor and outer space"],
    correct: 0,
    explanation_hi: "वैश्विक संपदा में पृथ्वी का वायुमंडल, अंटार्कटिका, समुद्री सतह और बाहरी अंतरिक्ष शामिल हैं; किसी देश की निजी भूमि नहीं।",
    explanation_en: "Global Commons encompass Earth's atmosphere, Antarctica, ocean floor, and outer space; not private domestic territory."
  },
  {
    id: 20,
    q_hi: "वैश्विक संपदा (Global Commons) की सुरक्षा और प्रबंधन का दायित्व किसके पास होता है?",
    q_en: "Who holds the responsibility for protecting and managing the Global Commons?",
    options_hi: ["अंतरराष्ट्रीय समुदाय (International Community) द्वारा साझे तौर पर", "केवल संयुक्त राज्य अमेरिका के पास", "केवल विश्व बैंक के पास", "संयुक्त राष्ट्र सुरक्षा परिषद के स्थायी पांच सदस्यों के पास"],
    options_en: ["International community collectively", "Solely the United States", "Exclusively the World Bank", "Solely the P5 members of UN Security Council"],
    correct: 0,
    explanation_hi: "वैश्विक संपदा किसी एक देश के संप्रभु क्षेत्राधिकार में नहीं आती, अतः अंतरराष्ट्रीय समुदाय साझी रूप से इसका प्रबंधन करता है।",
    explanation_en: "Global commons lie beyond any single nation's sovereignty and are managed collectively by the international community."
  },

  // 21-30: Treaties on Global Commons & Antarctica
  {
    id: 21,
    q_hi: "अंटार्कटिका संधि (Antarctic Treaty) किस वर्ष संपन्न हुई थी?",
    q_en: "In which year was the Antarctic Treaty signed?",
    options_hi: ["1959", "1972", "1987", "1992"],
    options_en: ["1959", "1972", "1987", "1992"],
    correct: 0,
    explanation_hi: "अंटार्कटिका संधि 1959 में हस्ताक्षरित हुई थी, जिसने इस क्षेत्र को वैज्ञानिक अनुसंधान व शांतिपूर्ण उपयोग हेतु सुरक्षित किया।",
    explanation_en: "The Antarctic Treaty was signed in 1959, preserving the continent for peaceful scientific endeavors."
  },
  {
    id: 22,
    q_hi: "ओज़ोन परत के संरक्षण से संबंधित प्रसिद्ध मॉन्ट्रियल प्रोटोकॉल (Montreal Protocol) किस वर्ष स्वीकार किया गया?",
    q_en: "In which year was the famous Montreal Protocol for ozone protection adopted?",
    options_hi: ["1987", "1992", "1997", "1972"],
    options_en: ["1987", "1992", "1997", "1972"],
    correct: 0,
    explanation_hi: "ओज़ोन क्षरण को रोकने के लिए 1987 में मॉन्ट्रियल प्रोटोकॉल पारित हुआ था।",
    explanation_en: "The Montreal Protocol on substances that deplete the ozone layer was adopted in 1987."
  },
  {
    id: 23,
    q_hi: "अंटार्कटिक पर्यावरणीय न्यायाचार (Antarctic Environmental Protocol) किस वर्ष हस्ताक्षरित हुआ?",
    q_en: "In which year was the Antarctic Environmental Protocol signed?",
    options_hi: ["1991", "1987", "1997", "2002"],
    options_en: ["1991", "1987", "1997", "2002"],
    correct: 0,
    explanation_hi: "अंटार्कटिक पर्यावरणीय प्रोटोकॉल (Madrid Protocol) वर्ष 1991 में हस्ताक्षरित हुआ।",
    explanation_en: "The Protocol on Environmental Protection to the Antarctic Treaty was signed in 1991."
  },
  {
    id: 24,
    q_hi: "अंटार्कटिक महाद्वीपीय इलाका कुल कितने क्षेत्रफल में फैला हुआ है?",
    q_en: "What is the total territorial extent of the Antarctic continental landmass?",
    options_hi: ["1 करोड़ 40 लाख वर्ग किलोमीटर", "2 करोड़ वर्ग किलोमीटर", "80 लाख वर्ग किलोमीटर", "3 करोड़ वर्ग किलोमीटर"],
    options_en: ["1 crore 40 lakh sq km (14 million sq km)", "20 million sq km", "8 million sq km", "30 million sq km"],
    correct: 0,
    explanation_hi: "अंटार्कटिक महाद्वीपीय क्षेत्र 1 करोड़ 40 लाख (14 मिलियन) वर्ग किलोमीटर में फैला हुआ है।",
    explanation_en: "The Antarctic continental area covers roughly 14 million sq km (1.4 crore sq km)."
  },
  {
    id: 25,
    q_hi: "विश्व के कुल निर्जन (wilderness) क्षेत्र का कितना प्रतिशत हिस्सा अंटार्कटिका में आता है?",
    q_en: "What percentage of the world's wilderness area is contained in Antarctica?",
    options_hi: ["26 प्रतिशत", "50 प्रतिशत", "10 प्रतिशत", "40 प्रतिशत"],
    options_en: ["26 percent", "50 percent", "10 percent", "40 percent"],
    correct: 0,
    explanation_hi: "एनसीईआरटी के अनुसार, दुनिया के कुल निर्जन भूभाग का 26 प्रतिशत हिस्सा अंटार्कटिका महाद्वीप के अंतर्गत आता है।",
    explanation_en: "According to NCERT, 26% of the world's total wilderness area lies within Antarctica."
  },
  {
    id: 26,
    q_hi: "धरती के स्थलीय हिम (terrestrial ice) का कितना प्रतिशत हिस्सा अंटार्कटिका में मौजूद है?",
    q_en: "What percentage of the planet's terrestrial ice is present in Antarctica?",
    options_hi: ["90 प्रतिशत", "70 प्रतिशत", "50 प्रतिशत", "26 प्रतिशत"],
    options_en: ["90 percent", "70 percent", "50 percent", "26 percent"],
    correct: 0,
    explanation_hi: "धरती पर मौजूद स्थलीय हिम का लगभग 90 प्रतिशत भाग अंटार्कटिका महाद्वीप में स्थित है।",
    explanation_en: "Roughly 90% of Earth's terrestrial ice is locked in Antarctica."
  },
  {
    id: 27,
    q_hi: "धरती पर मौजूद कुल स्वच्छ जल (freshwater) का कितना प्रतिशत हिस्सा अंटार्कटिका में सुरक्षित है?",
    q_en: "What percentage of Earth's total liquid freshwater reserve is held in Antarctica?",
    options_hi: ["70 प्रतिशत", "90 प्रतिशत", "50 प्रतिशत", "30 प्रतिशत"],
    options_en: ["70 percent", "90 percent", "50 percent", "30 percent"],
    correct: 0,
    explanation_hi: "पृथ्वी पर मौजूद स्वच्छ अलवणीय जल (freshwater) का 70 प्रतिशत भंडार अंटार्कटिका की बर्फ में मौजूद है।",
    explanation_en: "Approximately 70% of the planet's freshwater reserves are held in the ice of Antarctica."
  },
  {
    id: 28,
    q_hi: "अंटार्कटिका के अतिरिक्त समुद्री विस्तार का क्षेत्रफल कितना है?",
    q_en: "What is the additional marine extension area surrounding Antarctica?",
    options_hi: ["3 करोड़ 60 लाख वर्ग किमी", "1 करोड़ 40 लाख वर्ग किमी", "5 करोड़ वर्ग किमी", "80 लाख वर्ग किमी"],
    options_en: ["3.6 crore sq km (36 million sq km)", "14 million sq km", "50 million sq km", "8 million sq km"],
    correct: 0,
    explanation_hi: "अंटार्कटिक महाद्वीप का 3 करोड़ 60 लाख वर्ग किलोमीटर तक अतिरिक्त समुद्री विस्तार है।",
    explanation_en: "Antarctica has an additional oceanic extension spanning 36 million sq km (3.6 crore sq km)."
  },
  {
    id: 29,
    q_hi: "अंटार्कटिका के समुद्री पारिस्थितिकी तंत्र में आहार श्रृंखला (food chain) की धुरी कौन सी छोटी मछली है?",
    q_en: "Which tiny crustacean/fish serves as the central anchor of the Antarctic marine food chain?",
    options_hi: ["क्रिल (Krill)", "सैल्मन", "टुना", "व्हेल"],
    options_en: ["Krill", "Salmon", "Tuna", "Whale"],
    correct: 0,
    explanation_hi: "क्रिल (Krill) अंटार्कटिक समुद्री खाद्य शृंखला की केंद्रीय धुरी है, जिस पर अन्य जीव निर्भर हैं।",
    explanation_en: "Krill sits at the center of the Southern Ocean marine trophic food web."
  },
  {
    id: 30,
    q_hi: "निम्नलिखित में से किन देशों ने अंटार्कटिका क्षेत्र पर संप्रभु दावे पेश किए थे?",
    q_en: "Which of the following nations laid legal sovereign claims over sectors of Antarctica?",
    options_hi: ["ब्रिटेन, अर्जेंटीना, चिली, नॉर्वे, फ्रांस, ऑस्ट्रेलिया, न्यूजीलैंड", "भारत, चीन, जापान, ब्राजील", "रूस, कनाडा, मेक्सिको, मिस्र", "जर्मनी, इटली, स्पेन, पुर्तगाल"],
    options_en: ["UK, Argentina, Chile, Norway, France, Australia, New Zealand", "India, China, Japan, Brazil", "Russia, Canada, Mexico, Egypt", "Germany, Italy, Spain, Portugal"],
    correct: 0,
    explanation_hi: "सात देशों (ब्रिटेन, अर्जेंटीना, चिली, नॉर्वे, फ्रांस, ऑस्ट्रेलिया और न्यूजीलैंड) ने अंटार्कटिका पर संप्रभु क्षेत्रीय दावे किए थे।",
    explanation_en: "Seven claimant countries (UK, Argentina, Chile, Norway, France, Australia, and New Zealand) claimed sovereignty."
  },

  // 31-40: CBDR & UNFCCC & Kyoto Protocol
  {
    id: 31,
    q_hi: "1980 के दशक के मध्य में वैज्ञानिकों ने किस क्षेत्र के ऊपर ओज़ोन परत में छेद की खोज की थी?",
    q_en: "Over which region did scientists discover the gaping hole in the ozone layer during the mid-1980s?",
    options_hi: ["अंटार्कटिका", "सहारा मरुस्थल", "ग्रीनलैंड", "आर्कटिक महासागर"],
    options_en: ["Antarctica", "Sahara Desert", "Greenland", "Arctic Ocean"],
    correct: 0,
    explanation_hi: "1980 के दशक के मध्य में अंटार्कटिका के ऊपर ओज़ोन परत में छेद की खोज हुई जिसने विश्व का ध्यान खींचा।",
    explanation_en: "In the mid-1980s, the ozone hole was discovered directly over Antarctica."
  },
  {
    id: 32,
    q_hi: "'साझी परंतु अलग-अलग जिम्मेदारियाँ' (CBDR) का सिद्धांत औपचारिक रूप से किस सम्मेलन में स्वीकार किया गया?",
    q_en: "At which conference was the principle of 'Common But Differentiated Responsibilities' (CBDR) formally adopted?",
    options_hi: ["रियो पृथ्वी सम्मेलन (1992)", "स्टॉकहोम सम्मेलन (1972)", "क्योटो सम्मेलन (1997)", "पेरिस समझौता (2015)"],
    options_en: ["Rio Earth Summit (1992)", "Stockholm Conference (1972)", "Kyoto Conference (1997)", "Paris Agreement (2015)"],
    correct: 0,
    explanation_hi: "1992 के रियो पृथ्वी सम्मेलन (रियो घोषणापत्र) में 'साझी परंतु अलग-अलग ज़िम्मेदारियाँ' का सिद्धांत स्वीकार किया गया।",
    explanation_en: "The CBDR principle was formally crystallized in the 1992 Rio Declaration."
  },
  {
    id: 33,
    q_hi: "CBDR (साझी परंतु अलग-अलग ज़िम्मेदारियाँ) सिद्धांत का मुख्य तर्क क्या है?",
    q_en: "What is the core rationale behind the CBDR (Common But Differentiated Responsibilities) principle?",
    options_hi: ["विकसित देशों ने ऐतिहासिक रूप से अधिक प्रदूषण फैलाया है, अतः उनकी भरपाई की ज़िम्मेदारी अधिक है", "सभी देशों पर एक समान कटौती लक्ष्य होने चाहिए", "विकासशील देशों को ही केवल उत्सर्जन घटाना होगा", "पर्यावरण संरक्षण केवल स्वैच्छिक होना चाहिए"],
    options_en: ["Developed states contributed historically most to emissions, hence carry greater burden", "All nations should accept identical percentage cuts", "Only developing nations must cut greenhouse gases", "Environmental protection must remain purely optional"],
    correct: 0,
    explanation_hi: "चूंकि विकसित देशों ने औद्योगिक क्रांति के समय से सर्वाधिक उत्सर्जन किया है, इसलिए उनकी वित्तीय व तकनीकी ज़िम्मेदारी अधिक बनती है।",
    explanation_en: "Because developed states historically generated the vast majority of emissions, they bear greater ecological and financial remediation duties."
  },
  {
    id: 34,
    q_hi: "UNFCCC का पूर्ण रूप क्या है?",
    q_en: "What does UNFCCC stand for?",
    options_hi: ["यूनाइटेड नेशंस फ्रेमवर्क कन्वेंशन ऑन क्लाइमेट चेंज", "यूनाइटेड नेशंस फेडरेशन ऑफ क्लाइमेट कंट्रोल", "यूनाइटेड नेशंस फोरम ऑन क्लाइमेट कॉरपोरेशन", "यूनाइटेड नेशंस फाउंडेशन फॉर कार्बन कटिंग"],
    options_en: ["United Nations Framework Convention on Climate Change", "United Nations Federation of Climate Control", "United Nations Forum on Climate Corporation", "United Nations Foundation for Carbon Cutting"],
    correct: 0,
    explanation_hi: "UNFCCC का पूर्ण रूप 'United Nations Framework Convention on Climate Change' (1992) है।",
    explanation_en: "UNFCCC stands for United Nations Framework Convention on Climate Change."
  },
  {
    id: 35,
    q_hi: "क्योटो प्रोटोकॉल (Kyoto Protocol) पर सहमति किस वर्ष और किस देश में बनी?",
    q_en: "In which year and country was agreement reached on the Kyoto Protocol?",
    options_hi: ["1997, जापान", "1992, ब्राज़ील", "2002, दक्षिण अफ्रीका", "1987, कनाडा"],
    options_en: ["1997, Japan", "1992, Brazil", "2002, South Africa", "1987, Canada"],
    correct: 0,
    explanation_hi: "क्योटो प्रोटोकॉल पर सहमति 1997 में जापान के क्योटो शहर में बनी थी।",
    explanation_en: "The Kyoto Protocol was negotiated and agreed upon in Kyoto, Japan, in 1997."
  },
  {
    id: 36,
    q_hi: "क्योटो प्रोटोकॉल के अंतर्गत प्राथमिक रूप से किन देशों के लिए ग्रीनहाउस गैस उत्सर्जन कटौती के बाध्यकारी लक्ष्य तय किए गए थे?",
    q_en: "Under the Kyoto Protocol, legally binding greenhouse gas reduction targets were set primarily for which countries?",
    options_hi: ["औद्योगिक/विकसित देशों (Annex-I)", "सभी विकासशील देशों", "केवल अफ्रीकी देशों", "केवल सार्क (SAARC) देशों"],
    options_en: ["Industrialized/Developed nations (Annex-I)", "All developing nations", "Only African nations", "Only SAARC member states"],
    correct: 0,
    explanation_hi: "क्योटो प्रोटोकॉल के अंतर्गत विकसित/औद्योगिक देशों के लिए उत्सर्जन घटाने के अनिवार्य लक्ष्य निर्धारित किए गए थे।",
    explanation_en: "Binding GHG reduction commitments applied to industrialized developed economies (Annex-I countries)."
  },
  {
    id: 37,
    q_hi: "क्योटो प्रोटोकॉल के तहत किन प्रमुख ग्रीनहाउस गैसों के उत्सर्जन को कम करने पर बल दिया गया?",
    q_en: "Which greenhouse gases were specifically targeted for mitigation under the Kyoto Protocol?",
    options_hi: ["कार्बन डाइऑक्साइड, मीथेन, हाइड्रो-फ्लोरो कार्बन", "केवल ऑक्सीजन और नाइट्रोजन", "हीलियम और आर्गन", "केवल ओज़ोन गैस"],
    options_en: ["Carbon dioxide, methane, hydrofluorocarbons", "Only oxygen and nitrogen", "Helium and argon", "Only ozone gas"],
    correct: 0,
    explanation_hi: "क्योटो समझौते में कार्बन डाइऑक्साइड, मीथेन और हाइड्रो-फ्लोरो कार्बन (HFCs) जैसी ग्रीनहाउस गैसों के उत्सर्जन को कम करने पर ज़ोर दिया गया।",
    explanation_en: "Targeted greenhouse gases included carbon dioxide, methane, and hydrofluorocarbons (HFCs)."
  },
  {
    id: 38,
    q_hi: "भारत ने क्योटो प्रोटोकॉल (1997) पर हस्ताक्षर और इसका अनुमोदन किस वर्ष किया?",
    q_en: "In which year did India sign and ratify the Kyoto Protocol (1997)?",
    options_hi: ["2002", "1997", "1992", "2005"],
    options_en: ["2002", "1997", "1992", "2005"],
    correct: 0,
    explanation_hi: "भारत ने वर्ष 2002 में क्योटो प्रोटोकॉल का अनुमोदन (ratification) किया।",
    explanation_en: "India ratified the Kyoto Protocol in August 2002."
  },
  {
    id: 39,
    q_hi: "चीन और भारत जैसे विकासशील देशों को क्योटो प्रोटोकॉल की बाध्यताओं से छूट क्यों दी गई थी?",
    q_en: "Why were developing countries like India and China exempt from binding targets of the Kyoto Protocol?",
    options_hi: ["औद्योगीकरण के दौर में इनका ऐतिहासिक उत्सर्जन नगण्य था और प्रति व्यक्ति उत्सर्जन बहुत कम था", "वे संयुक्त राष्ट्र के सदस्य नहीं थे", "उनके पास कोई उद्योग नहीं थे", "उन्होंने प्रोटोकॉल का बहिष्कार कर दिया था"],
    options_en: ["Their historical emissions were negligible and per-capita emissions remained very low", "They were not UN members", "They lacked manufacturing industries", "They completely boycotted the summit"],
    correct: 0,
    explanation_hi: "औद्योगीकरण के दौर में इनका उत्सर्जन में बहुत कम योगदान था तथा इनका प्रति व्यक्ति उत्सर्जन विकसित देशों की तुलना में काफी कम था।",
    explanation_en: "Historical responsibility lay with early industrialized countries, and developing per-capita emissions were low."
  },
  {
    id: 40,
    q_hi: "1970 के दशक में अफ्रीका में सूखे के कारण 5 देशों की उपजाऊ जमीन बंजर होने के बाद कौन सा शब्द प्रचलन में आया?",
    q_en: "Which term became widespread after the devastating 1970s Sahel drought in Africa turned farmland barren in 5 nations?",
    options_hi: ["पर्यावरणीय शरणार्थी (Environmental Refugees)", "आर्थिक प्रवासी", "राजनीतिक विद्रोही", "जलवायु दूत"],
    options_en: ["Environmental Refugees", "Economic Migrants", "Political Insurgents", "Climate Ambassadors"],
    correct: 0,
    explanation_hi: "अफ्रीकी सूखे की विभीषिका के बाद 'पर्यावरणीय शरणार्थी' (Environmental Refugees) शब्द प्रचलन में आया।",
    explanation_en: "The tragedy popularized the term 'Environmental Refugees' for communities displaced by ecological crises."
  },

  // 41-50: Sacred Groves (पावन वन-प्रांतर / देवस्थान)
  {
    id: 41,
    q_hi: "भारत में प्रकृति संरक्षण की पारंपरिक धार्मिक प्रथा के तहत वनों के सुरक्षित हिस्सों को क्या कहा जाता है?",
    q_en: "What are traditionally preserved forest patches in India protected through religious sanctity called?",
    options_hi: ["पावन वन-प्रांतर या देवस्थान (Sacred Groves)", "राष्ट्रीय अभयारण्य", "बायोस्फीयर रिज़र्व", "टाइगर रिज़र्व"],
    options_en: ["Sacred Groves / Devasthanam", "National Sanctuaries", "Biosphere Reserves", "Tiger Reserves"],
    correct: 0,
    explanation_hi: "भारत में धर्म व आस्था के आधार पर संरक्षित वन-खंडों को 'पावन वन-प्रांतर' या 'देवस्थान' कहा जाता है।",
    explanation_en: "Such traditionally preserved community forest tracts are called 'Sacred Groves' or 'Devasthans'."
  },
  {
    id: 42,
    q_hi: "राजस्थान में पावन वन-प्रांतरों (Sacred Groves) को किन नामों से जाना जाता है?",
    q_en: "By what local names are Sacred Groves known in Rajasthan?",
    options_hi: ["वानी, केंकड़ी और ओरान", "जहेरा थान और सरना", "लिंगदोह", "कावु"],
    options_en: ["Vani, Kenkri, and Oran", "Jahera Than and Sarna", "Lyngdoh", "Kavu"],
    correct: 0,
    explanation_hi: "राजस्थान में देवस्थानों को वानी, केंकड़ी और ओरान (Oran) कहा जाता है।",
    explanation_en: "In Rajasthan, sacred groves are called Vani, Kenkri, and Oran."
  },
  {
    id: 43,
    q_hi: "झारखंड में पारंपरिक देवस्थानों को स्थानीय रूप से क्या पुकारा जाता है?",
    q_en: "What are sacred groves locally termed in Jharkhand?",
    options_hi: ["जहेरा थान और सरना", "ओरान", "थान या देवभूमि", "देव रहतिस"],
    options_en: ["Jahera Than and Sarna", "Oran", "Than / Devbhumi", "Dev Rahatis"],
    correct: 0,
    explanation_hi: "झारखंड के आदिवासी समुदायों में इन्हें 'जहेरा थान' और 'सरना' कहा जाता है।",
    explanation_en: "In Jharkhand, sacred groves are revered as Jahera Than and Sarna."
  },
  {
    id: 44,
    q_hi: "मेघालय में पावन वन-प्रांतरों को किस नाम से जाना जाता है?",
    q_en: "By what name are sacred forest groves known in Meghalaya?",
    options_hi: ["लिंगदोह (Lyngdoh)", "कावु", "ओरान", "सरना"],
    options_en: ["Lyngdoh", "Kavu", "Oran", "Sarna"],
    correct: 0,
    explanation_hi: "मेघालय में पवित्र वनों को 'लिंगदोह' (Lyngdoh) के नाम से जाना जाता है।",
    explanation_en: "In the state of Meghalaya, sacred groves are referred to as Lyngdoh."
  },
  {
    id: 45,
    q_hi: "केरल में पवित्र उपवनों (Sacred Groves) को क्या कहा जाता है?",
    q_en: "What are sacred groves called in Kerala?",
    options_hi: ["कावु (Kavu)", "लिंगदोह", "वानी", "जहेरा थान"],
    options_en: ["Kavu", "Lyngdoh", "Vani", "Jahera Than"],
    correct: 0,
    explanation_hi: "केरल में पावन वन-प्रांतरों को पारंपरिक रूप से 'कावु' (Kavu) कहा जाता है।",
    explanation_en: "In Kerala, sacred community forest patches are known as Kavu."
  },
  {
    id: 46,
    q_hi: "उत्तराखंड में पावन वन-प्रांतरों को किस नाम से जाना जाता है?",
    q_en: "In Uttarakhand, what are sacred forest patches called?",
    options_hi: ["थान या देवभूमि", "देव रहतिस", "कावु", "केंकड़ी"],
    options_en: ["Than or Devbhumi", "Dev Rahatis", "Kavu", "Kenkri"],
    correct: 0,
    explanation_hi: "उत्तराखंड में इन्हें 'थान' या 'देवभूमि' कहा जाता है।",
    explanation_en: "In Uttarakhand, sacred forest patches are known as Than or Devbhumi."
  },
  {
    id: 47,
    q_hi: "महाराष्ट्र में पावन वन-प्रांतरों को स्थानीय भाषा में क्या कहा जाता है?",
    q_en: "What are sacred groves termed in Maharashtra?",
    options_hi: ["देव रहतिस (Dev Rahatis)", "लिंगदोह", "सरना", "ओरान"],
    options_en: ["Dev Rahatis", "Lyngdoh", "Sarna", "Oran"],
    correct: 0,
    explanation_hi: "महाराष्ट्र में इन पवित्र वनों को 'देव रहतिस' के नाम से जाना जाता है।",
    explanation_en: "In Maharashtra, traditional sacred groves are called Dev Rahatis."
  },
  {
    id: 48,
    q_hi: "देवस्थानों (Sacred Groves) के आधुनिक प्रबंधन में मुख्य संस्थागत टकराव क्या देखा जाता है?",
    q_en: "What primary institutional tension exists in modern management of sacred groves?",
    options_hi: ["कानूनी स्वामित्व राज्य के पास है, जबकि व्यावहारिक नियंत्रण समुदाय के पास", "कोई भी इनका संरक्षण नहीं चाहता", "विदेशी पर्यटकों का एकाधिकार", "वन विभाग द्वारा पूरी तरह नष्ट कर दिया जाना"],
    options_en: ["Legal ownership rests with the State, while de facto practical control is held by local community", "Nobody wishes to preserve them", "Monopolized by international tourists", "Entirely bulldozed by forestry department"],
    correct: 0,
    explanation_hi: "टकराव तब पैदा होता है जब कानूनी स्वामित्व राज्य के पास हो परंतु व्यावहारिक प्रबंधन व आस्था समुदाय के पास हो।",
    explanation_en: "Conflict arises between state de jure legal title and the local community's de facto traditional customary stewardship."
  },
  {
    id: 49,
    q_hi: "दक्षिण भारत में पावन वन-प्रांतरों का पारंपरिक प्रबंधन ऐतिहासिक रूप से कौन करता आ रहा है?",
    q_en: "Who has historically managed sacred groves in forest regions of South India?",
    options_hi: ["ग्रामीण समुदाय (Rural Community)", "निजी निगम", "ब्रिटिश सेना", "शहरी नगर निगम"],
    options_en: ["Rural local communities", "Private corporations", "British colonial military", "Urban municipal corporations"],
    correct: 0,
    explanation_hi: "दक्षिण भारत के वन-प्रदेशों में पावन वन-प्रांतरों का प्रबंधन ग्रामीण समुदाय परंपरा के अनुसार करते आए हैं।",
    explanation_en: "Rural village communities have traditionally managed these sacred forest groves down the centuries."
  },
  {
    id: 50,
    q_hi: "भारत में पर्यावरण साहित्य 'देवस्थान' (Sacred Groves) को किस आधुनिक दृष्टिकोण से देखता है?",
    q_en: "From which modern perspective does environmental literature view 'Sacred Groves'?",
    options_hi: ["समुदाय आधारित संसाधन प्रबंधन (Community-based Resource Management)", "अंधविश्वास और पिछड़ापन", "व्यावसायिक लकड़ी कटाई केंद्र", "औद्योगिक खनन क्षेत्र"],
    options_en: ["Community-based resource management system", "Superstition and backwardness", "Commercial timber felling hubs", "Industrial strip mining zone"],
    correct: 0,
    explanation_hi: "पर्यावरण साहित्य में देवस्थानों को समुदाय आधारित सतत संसाधन-प्रबंधन प्रणाली के रूप में मान्यता दी गई है।",
    explanation_en: "Environmental studies recognize sacred groves as valuable systems of community-based biodiversity conservation."
  },

  // 51-60: India's Position & Climate Policies
  {
    id: 51,
    q_hi: "जून 2005 में जी-8 (G-8) देशों की बैठक में भारत ने ग्रीनहाउस उत्सर्जन पर क्या पक्ष रखा?",
    q_en: "At the June 2005 G-8 summit, what stance did India highlight regarding greenhouse gas emissions?",
    options_hi: ["विकासशील देशों का प्रति व्यक्ति उत्सर्जन विकसित देशों की तुलना में नाममात्र है", "भारत उत्सर्जन में शीर्ष पर है", "भारत सभी कारखानों को बंद कर देगा", "क्योटो प्रोटोकॉल को तुरंत समाप्त किया जाए"],
    options_en: ["Per capita emissions of developing states are negligible compared to developed nations", "India is the highest global emitter", "India will shut down all factories", "Kyoto protocol should be dissolved"],
    correct: 0,
    explanation_hi: "भारत ने ज़ोर दिया कि विकासशील देशों का प्रति व्यक्ति कार्बन उत्सर्जन विकसित देशों की तुलना में नगण्य है।",
    explanation_en: "India emphasized that developing nations' per-capita emissions were a mere fraction of the industrialized world's."
  },
  {
    id: 52,
    q_hi: "वर्ष 2000 तक भारत का प्रति व्यक्ति कार्बन उत्सर्जन कितना था?",
    q_en: "What was India's per-capita carbon emission by the year 2000?",
    options_hi: ["0.9 टन", "3.8 टन", "1.6 टन", "5.2 टन"],
    options_en: ["0.9 tonnes", "3.8 tonnes", "1.6 tonnes", "5.2 tonnes"],
    correct: 0,
    explanation_hi: "वर्ष 2000 तक भारत का प्रति व्यक्ति कार्बन उत्सर्जन मात्र 0.9 टन था (जबकि वैश्विक औसत 3.8 टन था)।",
    explanation_en: "By 2000, India's per capita carbon emissions stood at just 0.9 tonnes (vs global average of 3.8 tonnes)."
  },
  {
    id: 53,
    q_hi: "एनसीईआरटी के अनुसार 2030 तक भारत का प्रति व्यक्ति उत्सर्जन बढ़कर कितना होने का अनुमान है?",
    q_en: "According to NCERT projections, India's per capita emissions by 2030 will rise to approximately what level?",
    options_hi: ["1.6 टन प्रति व्यक्ति", "3.8 टन प्रति व्यक्ति", "5 टन प्रति व्यक्ति", "0.5 टन प्रति व्यक्ति"],
    options_en: ["1.6 tonnes per capita", "3.8 tonnes per capita", "5 tonnes per capita", "0.5 tonnes per capita"],
    correct: 0,
    explanation_hi: "अनुमान है कि 2030 तक भारत का प्रति व्यक्ति उत्सर्जन 1.6 टन होगा, जो 2000 के विश्व औसत (3.8 टन) के आधे से भी कम है।",
    explanation_en: "Projected to reach around 1.6 tonnes per capita by 2030, still less than half the world's year-2000 average."
  },
  {
    id: 54,
    q_hi: "भारत में ऊर्जा दक्षता को बढ़ावा देने के लिए 'ऊर्जा संरक्षण अधिनियम' किस वर्ष पारित हुआ था?",
    q_en: "In which year was the 'Energy Conservation Act' enacted in India to promote energy efficiency?",
    options_hi: ["2001", "2003", "1998", "2016"],
    options_en: ["2001", "2003", "1998", "2016"],
    correct: 0,
    explanation_hi: "भारत में ऊर्जा संरक्षण अधिनियम वर्ष 2001 में पारित हुआ था।",
    explanation_en: "The Energy Conservation Act was enacted by the Indian Parliament in 2001."
  },
  {
    id: 55,
    q_hi: "भारत के 'बिजली अधिनियम 2003' (Electricity Act 2003) में किस प्रकार की ऊर्जा को विशेष बढ़ावा दिया गया?",
    q_en: "Which form of energy was specifically incentivized under India's Electricity Act 2003?",
    options_hi: ["नवीकरणीय (Renewable) ऊर्जा", "डीजल जनरेटर", "थर्मल कोयला ऊर्जा", "कच्चा पेट्रोलियम"],
    options_en: ["Renewable energy", "Diesel generation", "Thermal coal power", "Raw petroleum"],
    correct: 0,
    explanation_hi: "2003 के बिजली अधिनियम में नवीकरणीय (Renewable) ऊर्जा के इस्तेमाल को कानूनी रूप से बढ़ावा दिया गया।",
    explanation_en: "The Electricity Act 2003 provided statutory impetus for renewable energy sources."
  },
  {
    id: 56,
    q_hi: "भारत ने ऐतिहासिक पेरिस जलवायु समझौते (Paris Climate Agreement) का अनुमोदन किस तारीख को किया?",
    q_en: "On which date did India officially ratify the Paris Climate Agreement?",
    options_hi: ["2 अक्टूबर 2016 (गांधी जयंती)", "15 अगस्त 2015", "26 जनवरी 2017", "5 जून 2016"],
    options_en: ["2 October 2016 (Gandhi Jayanti)", "15 August 2015", "26 January 2017", "5 June 2016"],
    correct: 0,
    explanation_hi: "भारत ने महात्मा गांधी की जयंती 2 अक्टूबर 2016 को पेरिस जलवायु समझौते का औपचारिक अनुमोदन किया।",
    explanation_en: "India ratified the landmark Paris Climate Agreement on Mahatma Gandhi's birth anniversary, 2 October 2016."
  },
  {
    id: 57,
    q_hi: "भारत के राष्ट्रीय बायोडीजल मिशन के तहत कितनी भूमि का उपयोग करने का लक्ष्य रखा गया था?",
    q_en: "How much land area was targeted under India's National Bio-diesel Mission?",
    options_hi: ["1 करोड़ 10 लाख हेक्टेयर", "50 लाख हेक्टेयर", "2 करोड़ हेक्टेयर", "25 लाख हेक्टेयर"],
    options_en: ["1 crore 10 lakh hectares (11 million hectares)", "5 million hectares", "20 million hectares", "2.5 million hectares"],
    correct: 0,
    explanation_hi: "भारत के बायोडीजल मिशन में लगभग 1 करोड़ 10 लाख हेक्टेयर भूमि के इस्तेमाल की योजना थी।",
    explanation_en: "The National Bio-diesel mission envisioned cultivating roughly 11 million hectares of wasteland."
  },
  {
    id: 58,
    q_hi: "भारत ने वाहनों के लिए स्वच्छतर ईंधन अनिवार्य करने हेतु कौन सी नीति लागू की?",
    q_en: "Which policy framework did the Indian government introduce to mandate cleaner automobile fuel standards?",
    options_hi: ["नेशनल ऑटो-फ्यूल पॉलिसी", "राष्ट्रीय कोयला नीति", "पर्यावरण उपकर नीति", "हरित वाहन मिशन"],
    options_en: ["National Auto-Fuel Policy", "National Coal Policy", "Environmental Cess Policy", "Green Vehicle Mission"],
    correct: 0,
    explanation_hi: "भारत सरकार ने अपनी 'नेशनल ऑटो-फ्यूल पॉलिसी' के अंतर्गत स्वच्छ ईंधन मानकों को अनिवार्य किया।",
    explanation_en: "India mandated cleaner transport fuel norms under its National Auto-Fuel Policy."
  },
  {
    id: 59,
    q_hi: "1997 में रियो समझौतों के पुनरावलोकन में भारत ने विकसित देशों की किस विफलता पर असंतोष जताया?",
    q_en: "During the 1997 review of Rio Summit commitments, on which failure of developed nations did India express grievance?",
    options_hi: ["विकासशील देशों को रियायती शर्तों पर नई वित्तीय मदद व हरित प्रौद्योगिकी न मुहैया कराना", "रियो में भाग न लेना", "अंतरिक्ष अनुसंधान में सहायता न करना", "संयुक्त राष्ट्र की सदस्यता रद्द करना"],
    options_en: ["Failure to provide new financial resources and green technology on concessional terms", "Boycotting the Rio talks", "Refusing space exploration aid", "Revoking UN memberships"],
    correct: 0,
    explanation_hi: "भारत ने स्पष्ट किया कि विकासशील देशों को रियायती शर्तों पर वित्तीय संसाधन और स्वच्छ तकनीक देने में कोई प्रगति नहीं हुई।",
    explanation_en: "India noted lack of meaningful transfer of new financial aid and environmentally sound technology on concessional terms."
  },
  {
    id: 60,
    q_hi: "भारत का मानना है कि किस क्षेत्रीय संगठन (Regional Group) के देशों को साझा पर्यावरण नीति बनानी चाहिए?",
    q_en: "Which regional organization does India believe should formulate a unified voice on global environmental forums?",
    options_hi: ["दक्षेस / सार्क (SAARC)", "नाटो (NATO)", "आसियान (ASEAN)", "यूरोपीय संघ (EU)"],
    options_en: ["SAARC (South Asian Association for Regional Cooperation)", "NATO", "ASEAN", "European Union"],
    correct: 0,
    explanation_hi: "भारत का सुझाव है कि दक्षेस (SAARC) के सदस्य देशों को वैश्विक पर्यावरण मंचों पर एकजुट आवाज़ रखनी चाहिए।",
    explanation_en: "India argued that SAARC nations should establish a common stance to amplify South Asia's environmental voice."
  },

  // 61-70: Environmental Movements & Protests
  {
    id: 61,
    q_hi: "उत्तरी गोलार्द्ध और दक्षिणी गोलार्द्ध के वन-आंदोलनों में एक मौलिक वैचारिक अंतर क्या है?",
    q_en: "What fundamental philosophical difference exists between forest movements in the Global North and Global South?",
    options_hi: ["उत्तर वनों को 'निर्जन' (wilderness) मानकर मानव-मुक्त रखना चाहता है, जबकि दक्षिण में लोग वनों में रहते हैं", "उत्तर में कोई वन नहीं हैं", "दक्षिण केवल लकड़ी निर्यात करना चाहता है", "दोनों में कोई अंतर नहीं है"],
    options_en: ["North views forests as uninhabited wilderness, whereas in the South humans dwell within forests", "The North has zero forests left", "The South only aims to export timber", "Both hold identical views"],
    correct: 0,
    explanation_hi: "उत्तरी गोलार्द्ध वनों को निर्जन समझकर मनुष्यों से अलग अभयारण्य बनाना चाहता है, जबकि दक्षिण में वन लाखों लोगों का आवास व आजीविका हैं।",
    explanation_en: "Northern environmentalism often advocates depopulated wilderness preservation; Southern movements emphasize indigenous inhabitants' rights."
  },
  {
    id: 62,
    q_hi: "वनों को 'निर्जन' (wilderness) मानने का दृष्टिकोण किन देशों में अधिक हावी है?",
    q_en: "The view treating forests as pristine uninhabited 'wilderness' is most prevalent in which countries?",
    options_hi: ["ऑस्ट्रेलिया, स्कैंडिनेविया, उत्तरी अमेरिका और न्यूजीलैंड", "भारत, बांग्लादेश और पाकिस्तान", "केन्या, नाइजीरिया और घाना", "ब्राजील, पेरू और चिली"],
    options_en: ["Australia, Scandinavia, North America, and New Zealand", "India, Bangladesh, and Pakistan", "Kenya, Nigeria, and Ghana", "Brazil, Peru, and Chile"],
    correct: 0,
    explanation_hi: "ऑस्ट्रेलिया, स्कैंडिनेवियाई देशों, उत्तरी अमेरिका और न्यूजीलैंड में वनों को निर्जन वन-क्षेत्र मानने की परंपरा हावी है।",
    explanation_en: "The concept of wilderness reserves is dominant in Australia, Scandinavia, North America, and New Zealand."
  },
  {
    id: 63,
    q_hi: "फिलीपींस में शिकारी पक्षी 'गरुड़' (Philippine Eagle) को विलुप्त होने से बचाने के लिए किन्होंने अभियान चलाया?",
    q_en: "Who spearheaded the campaign in the Philippines to rescue predatory birds like eagles from extinction?",
    options_hi: ["हरित संगठन (Green Organisations)", "कोयला खनन निगम", "सैन्य पुलिस", "विश्व बैंक"],
    options_en: ["Green Organisations", "Coal mining conglomerates", "Military police", "World Bank"],
    correct: 0,
    explanation_hi: "फिलीपींस में 'हरित संगठनों' (Green Organisations) ने गरुड़ व अन्य शिकारी पक्षियों के संरक्षण हेतु अभियान चलाया।",
    explanation_en: "Green non-governmental organizations launched high-profile campaigns to safeguard endangered eagles."
  },
  {
    id: 64,
    q_hi: "WWF का पूर्ण रूप (Full Form) क्या है, जिसने कई वन्यजीव अभियानों को वित्तीय सहायता दी?",
    q_en: "What is the full form of WWF, which provided financial backing to global wildlife protection campaigns?",
    options_hi: ["वर्ल्ड वाइल्ड लाइफ फंड (World Wide Fund for Nature)", "वर्ल्ड वाटर फेडरेशन", "वर्ल्ड वेल्थ फोरम", "वर्ल्ड वेपन्स फ्रंट"],
    options_en: ["World Wide Fund for Nature / World Wildlife Fund", "World Water Federation", "World Wealth Forum", "World Weapons Front"],
    correct: 0,
    explanation_hi: "WWF का अर्थ 'वर्ल्ड वाइल्ड लाइफ फंड' (World Wildlife Fund / World Wide Fund for Nature) है।",
    explanation_en: "WWF stands for World Wildlife Fund (officially World Wide Fund for Nature)."
  },
  {
    id: 65,
    q_hi: "बांग्लादेश के फुलबाड़ी शहर में स्थानीय जन-समुदाय ने किस परियोजना के खिलाफ तीव्र प्रतिरोध किया था?",
    q_en: "Against which commercial extractive project did the entire community of Phulbari (Bangladesh) rise in protest?",
    options_hi: ["प्रस्तावित कोयला खनन परियोजना (Open-cast Coal Mining)", "परमाणु ऊर्जा संयंत्र", "अंतरराष्ट्रीय हवाई अड्डा", "जलविद्युत विशालकाय बाँध"],
    options_en: ["Proposed open-cast coal mining project", "Nuclear power plant", "International airport terminal", "Mega hydroelectric dam"],
    correct: 0,
    explanation_hi: "बांग्लादेश के दीनाजपुर ज़िले के फुलबाड़ी में जनता ने पर्यावरण व बस्तियों के विनाश के डर से कोयला खनन का भारी विरोध किया।",
    explanation_en: "In Phulbari (Dinajpur, Bangladesh), mass civil resistance mobilized against a destructive open-pit coal project."
  },
  {
    id: 66,
    q_hi: "फिलीपींस में किस ऑस्ट्रेलियाई बहुराष्ट्रीय खनन कंपनी के खिलाफ स्थानीय समूहों ने बड़ा अभियान चलाया?",
    q_en: "Against which Australian multinational mining corporation did Philippine community groups stage a major campaign?",
    options_hi: ["वेस्टर्न माइनिंग कारपोरेशन (Western Mining Corporation)", "रियो टिंटो", "बीएचपी बिलिटन", "शेल ऑयल"],
    options_en: ["Western Mining Corporation (WMC)", "Rio Tinto", "BHP Billiton", "Shell Oil"],
    correct: 0,
    explanation_hi: "फिलीपींस में 'वेस्टर्न माइनिंग कारपोरेशन' के विरुद्ध पर्यावरण व आदिवासियों के अधिकारों को लेकर अभियान चला।",
    explanation_en: "Protesters organized against Western Mining Corporation (WMC) over environmental and indigenous rights violations."
  },
  {
    id: 67,
    q_hi: "1980 के दशक में दक्षिणी गोलार्द्ध (ऑस्ट्रेलिया) का पहला प्रसिद्ध बाँध-विरोधी आंदोलन किस नदी को बचाने हेतु चला था?",
    q_en: "In the 1980s, which river was the focus of the Southern Hemisphere's (Australia's) landmark anti-dam movement?",
    options_hi: ["फ्रैंकलिन नदी (Franklin River)", "डार्लिंग नदी", "मरे नदी", "अमेज़न नदी"],
    options_en: ["Franklin River", "Darling River", "Murray River", "Amazon River"],
    correct: 0,
    explanation_hi: "ऑस्ट्रेलिया में फ्रैंकलिन नदी और उसके परिवर्ती वनों व निर्जनता को बाँध निर्माण से बचाने हेतु ऐतिहासिक आंदोलन हुआ।",
    explanation_en: "The Tasmanian Franklin River preservation movement halted a planned hydroelectric dam."
  },
  {
    id: 68,
    q_hi: "भारत में नदी-बचाव और बाँध-विरोधी आंदोलनों में सबसे प्रसिद्ध जन-आंदोलन कौन सा है?",
    q_en: "Which is the most prominent anti-dam and river conservation mass movement in India?",
    options_hi: ["नर्मदा बचाओ आंदोलन", "चिपको आंदोलन", "साइलेंट वैली आंदोलन", "अप्पिको आंदोलन"],
    options_en: ["Narmada Bachao Andolan", "Chipko Movement", "Silent Valley Movement", "Appiko Movement"],
    correct: 0,
    explanation_hi: "भारत में बड़े बाँधों के विस्थापन व पर्यावरणीय विनाश के विरुद्ध 'नर्मदा बचाओ आंदोलन' सबसे अग्रणी व प्रसिद्ध रहा है।",
    explanation_en: "Narmada Bachao Andolan (Save Narmada Movement) is India's most celebrated anti-dam grassroots crusade."
  },
  {
    id: 69,
    q_hi: "भारत में बाँध-विरोधी और पर्यावरण आंदोलन किस बुनियादी सिद्धांत पर आधारित होने के कारण समानधर्मी हैं?",
    q_en: "On which fundamental ethical principle are India's anti-dam and ecological defense movements rooted?",
    options_hi: ["अहिंसा (Non-violence)", "सशस्त्र क्रांति", "संसदीय लाबिंग मात्र", "विदेशी मध्यस्थता"],
    options_en: ["Non-violence (Ahimsa)", "Armed guerrilla warfare", "Corporate lobbying only", "Foreign litigation"],
    correct: 0,
    explanation_hi: "एनसीईआरटी के अनुसार भारत में बाँध-विरोधी तथा पर्यावरण-बचाव आंदोलन अहिंसा पर आधारित होने के कारण समानधर्मी हैं।",
    explanation_en: "As highlighted in NCERT, India's environmental protests are bound by their steadfast reliance on non-violent civil resistance."
  },
  {
    id: 70,
    q_hi: "उत्तराखंड में वनों की कटाई रोकने के लिए पेड़ों से चिपकने वाला विश्व-प्रसिद्ध आंदोलन कौन सा था?",
    q_en: "Which internationally famous movement in Uttarakhand saw villagers hugging trees to prevent commercial logging?",
    options_hi: ["चिपको आंदोलन (Chipko Movement)", "नर्मदा आंदोलन", "फुलबाड़ी मोर्चा", "फ्रैंकलिन अभियान"],
    options_en: ["Chipko Movement", "Narmada Movement", "Phulbari Morcha", "Franklin Campaign"],
    correct: 0,
    explanation_hi: "1970 के दशक में उत्तराखंड में ग्रामीण जनता और महिलाओं द्वारा पेड़ों को आलिंगन में लेने वाला 'चिपको आंदोलन' चला।",
    explanation_en: "The Chipko Movement saw villagers and women hug trees to defend Himalayan forests against logging contractors."
  },

  // 71-80: Geopolitics of Resources (Oil & Petroleum)
  {
    id: 71,
    q_hi: "'संसाधनों की भू-राजनीति' (Geopolitics of Resources) मुख्य रूप से किन सवालों से जूझती है?",
    q_en: "What fundamental questions does the 'Geopolitics of Resources' address?",
    options_hi: ["किसे, क्या, कब, कहाँ और कैसे हासिल होता है", "केवल सौर मंडल के ग्रहों की दूरी", "संविधान के अनुच्छेदों की व्याख्या", "भाषाओं का व्याकरण"],
    options_en: ["Who gets what, when, where, and how", "Only astronomical distances of outer planets", "Grammar of national languages", "Article formatting in constitutions"],
    correct: 0,
    explanation_hi: "'किसे, क्या, कब, कहाँ और कैसे हासिल होता है'—संसाधनों की भू-राजनीति इन्हीं सवालों के इर्द-गिर्द घूमती है।",
    explanation_en: "'Who gets what, when, where, and how' forms the core premise of resource geopolitics."
  },
  {
    id: 72,
    q_hi: "17वीं सदी के बाद यूरोपीय शक्तियों की समुद्री नौवहन में लकड़ी की आपूर्ति की मुख्य प्राथमिकता क्या थी?",
    q_en: "After the 17th century, why was a constant supply of timber a strategic priority for European maritime empires?",
    options_hi: ["युद्धपोतों और व्यापारिक जहाजों की शहतीरों (masts & hulls) के निर्माण के लिए", "रेलवे स्लीपर बनाने के लिए", "कागज के उत्पादन हेतु", "ग्रामीण झोपड़ियों के निर्माण के लिए"],
    options_en: ["Building masts and hulls for naval warships and commercial vessels", "Manufacturing railway sleepers", "Newsprint production", "Thatching village cottages"],
    correct: 0,
    explanation_hi: "समुद्री नौवहन इमारती लकड़ियों पर आधारित था, अतः जहाजों की शहतीरों के लिए इमारती लकड़ी की निर्बाध आपूर्ति रणनीतिक प्राथमिकता थी।",
    explanation_en: "Naval supremacy depended on timber supplies for warship structural beams and masts."
  },
  {
    id: 73,
    q_hi: "दुनिया के कुल परिवहन (transportation) की ऊर्जा का लगभग कितना प्रतिशत भाग पेट्रोलियम से पूरा होता है?",
    q_en: "Approximately what percentage of the world's transport sector energy is met by petroleum?",
    options_hi: ["95 प्रतिशत", "50 प्रतिशत", "70 प्रतिशत", "30 प्रतिशत"],
    options_en: ["95 percent", "50 percent", "70 percent", "30 percent"],
    correct: 0,
    explanation_hi: "एनसीईआरटी पाठ्यपुस्तक के अनुसार, विश्व में परिवहन के लिए आवश्यक ऊर्जा का 95% पेट्रोलियम से ही प्राप्त होता है।",
    explanation_en: "Petroleum fulfills roughly 95% of the global transport sector's energy demands."
  },
  {
    id: 74,
    q_hi: "विश्व के कुल ज्ञात तेल-भंडार (known oil reserves) का कितना प्रतिशत हिस्सा खाड़ी क्षेत्र (Gulf region) में मौजूद है?",
    q_en: "What percentage of the world's known crude oil reserves is concentrated in the Persian Gulf region?",
    options_hi: ["64 प्रतिशत", "30 प्रतिशत", "80 प्रतिशत", "50 प्रतिशत"],
    options_en: ["64 percent", "30 percent", "80 percent", "50 percent"],
    correct: 0,
    explanation_hi: "खाड़ी क्षेत्र (पश्चिम एशिया) में दुनिया के कुल ज्ञात तेल भंडारों का 64 प्रतिशत हिस्सा विद्यमान है।",
    explanation_en: "About 64% of the world's proven oil reserves are concentrated in the Gulf area."
  },
  {
    id: 75,
    q_hi: "पश्चिम एशिया का खाड़ी क्षेत्र दुनिया के कुल तेल-उत्पादन का कितना प्रतिशत मुहैया कराता है?",
    q_en: "What share of global oil production does the Gulf region of West Asia provide?",
    options_hi: ["30 प्रतिशत", "64 प्रतिशत", "15 प्रतिशत", "50 प्रतिशत"],
    options_en: ["30 percent", "64 percent", "15 percent", "50 percent"],
    correct: 0,
    explanation_hi: "खाड़ी क्षेत्र विश्व के कुल दैनिक तेल-उत्पादन का लगभग 30 प्रतिशत हिस्सा प्रदान करता है।",
    explanation_en: "The Persian Gulf nations contribute approximately 30% of total world oil production."
  },
  {
    id: 76,
    q_hi: "विश्व में कुल तेल-भंडार का एक-चौथाई (25%) हिस्सा अकेले किस देश के पास है?",
    q_en: "Which country holds one-fourth (25%) of the world's total crude petroleum reserves?",
    options_hi: ["सऊदी अरब (Saudi Arabia)", "इराक", "ईरान", "रूस"],
    options_en: ["Saudi Arabia", "Iraq", "Iran", "Russia"],
    correct: 0,
    explanation_hi: "सऊदी अरब के पास दुनिया के कुल ज्ञात तेल भंडारों का लगभग एक-चौथाई (25%) हिस्सा मौजूद है।",
    explanation_en: "Saudi Arabia commands approximately one-quarter of proven conventional oil reserves."
  },
  {
    id: 77,
    q_hi: "सऊदी अरब के बाद विश्व में दूसरा सबसे बड़ा ज्ञात तेल-भंडार किस देश का माना गया है?",
    q_en: "After Saudi Arabia, which country possesses the second largest proven oil reserve in the text?",
    options_hi: ["इराक (Iraq)", "वेनेजुएला", "कुवैत", "कतर"],
    options_en: ["Iraq", "Venezuela", "Kuwait", "Qatar"],
    correct: 0,
    explanation_hi: "सऊदी अरब के बाद इराक का ज्ञात तेल-भंडार दूसरे स्थान पर है, जिसका अनुमान 112 अरब बैरल से भी अधिक है।",
    explanation_en: "Iraq holds the second largest reserves in the region, exceeding 112 billion barrels."
  },
  {
    id: 78,
    q_hi: "इराक का ज्ञात तेल भंडार कितने अरब बैरल से कहीं अधिक होने की संभावना जताई गई है?",
    q_en: "Iraq's oil reserve potential is estimated to substantially exceed how many billion barrels?",
    options_hi: ["112 अरब बैरल", "50 अरब बैरल", "200 अरब बैरल", "80 अरब बैरल"],
    options_en: ["112 billion barrels", "50 billion barrels", "200 billion barrels", "80 billion barrels"],
    correct: 0,
    explanation_hi: "इराक का ज्ञात तेल-भंडार 112 अरब बैरल से कहीं ज़्यादा होने की संभावना है क्योंकि इसके कई क्षेत्रों में खोजबीन बाकी है।",
    explanation_en: "Geologists estimate Iraq's untapped reserves to comfortably surpass 112 billion barrels."
  },
  {
    id: 79,
    q_hi: "शीतयुद्ध के दौरान पश्चिमी विकसित देशों का रणनीतिक उद्देश्य क्या था?",
    q_en: "During the Cold War, what was the prime strategic imperative of Western developed powers regarding energy?",
    options_hi: ["खाड़ी और एशिया के तेल व खनिजों पर निर्बाध नियंत्रण और सोवियत संघ के प्रभाव को रोकना", "खाड़ी के सभी कुओं को बंद करना", "केवल सौर ऊर्जा का उपयोग करना", "सभी तेल कंपनियों का राष्ट्रीयकरण करना"],
    options_en: ["Ensuring unhindered access to Gulf oil & minerals while denying Soviet influence", "Capping all oil wells in Arabia", "Relying exclusively on solar power", "Nationalizing all multinational companies"],
    correct: 0,
    explanation_hi: "पश्चिमी देशों का मुख्य सरोकार था कि तेल और खनिजों की निर्बाध आपूर्ति बनी रहे और सोवियत संघ इस पर कब्ज़ा न कर सके।",
    explanation_en: "Securing unrestricted maritime transport routes and retaining hegemony over Gulf hydrocarbon resources against USSR encroachments."
  },
  {
    id: 80,
    q_hi: "कार्टून में 'नव-उपनिवेशवाद' (Neo-colonialism) के रूप में किस प्रक्रिया पर व्यंग्य किया गया है?",
    q_en: "In the chapter's cartoon, what process is satirized under the label 'Neo-colonialism'?",
    options_hi: ["कमज़ोर देशों पर हमला करके पुनर्निर्माण के बदले उनके पेट्रोलियम संसाधनों को हथियाना", "संयुक्त राष्ट्र की बैठकें बुलाना", "कृषि उत्पादों का दान देना", "मुफ्त शिक्षा प्रदान करना"],
    options_en: ["Invading sovereign nations and expropriating their petroleum reserves under the pretext of reconstruction costs", "Convening UN General Assembly sessions", "Donating surplus grains", "Offering free schooling abroad"],
    correct: 0,
    explanation_hi: "कार्टून में दर्शाया गया है कि शक्तिशाली देश पहले किसी देश को नष्ट करते हैं और फिर 'पुनर्निर्माण' के नाम पर उसका तेल छीन लेते हैं।",
    explanation_en: "The comic satirizes imperialist powers invading weaker nations and demanding oil resources as compensation for reconstruction."
  },

  // 81-90: Water Wars & Riparian Conflicts
  {
    id: 81,
    q_hi: "21वीं सदी में ताजे पानी के संसाधनों को लेकर संभावित हिंसक संघर्षों को दर्शाने के लिए कौन सा शब्द गढ़ा गया है?",
    q_en: "Which term has been coined by scholars to describe potential 21st-century violent armed conflicts over freshwater?",
    options_hi: ["जल-युद्ध (Water Wars)", "तेल युद्ध", "शीत युद्ध", "साइबर युद्ध"],
    options_en: ["Water Wars", "Oil Wars", "Cold War", "Cyber Wars"],
    correct: 0,
    explanation_hi: "स्वच्छ जल की कमी और साझा नदियों के विवादों के कारण विद्वानों ने 'जल-युद्ध' (Water Wars) शब्द गढ़ा है।",
    explanation_en: "Geopolitical analysts coined the term 'Water Wars' for violent clashes over transboundary freshwater."
  },
  {
    id: 82,
    q_hi: "1950 और 1960 के दशक में जॉर्डन और यारमूक नदी के बहाव को मोड़ने को लेकर किन देशों में हिंसक झड़पें हुईं?",
    q_en: "During the 1950s and 1960s, which nations clashed over diverting the flows of the Jordan and Yarmouk rivers?",
    options_hi: ["इज़रायल, सीरिया और जॉर्डन", "भारत और पाकिस्तान", "ईरान और कुवैत", "मिस्र और सूडान"],
    options_en: ["Israel, Syria, and Jordan", "India and Pakistan", "Iran and Kuwait", "Egypt and Sudan"],
    correct: 0,
    explanation_hi: "1950-60 के दशक में इज़रायल, सीरिया और जॉर्डन के बीच जॉर्डन व यारमूक नदियों के जल को लेकर हिंसक झड़पें हुई थीं।",
    explanation_en: "Clashes erupted between Israel, Syria, and Jordan over attempts to divert the Jordan and Yarmouk rivers."
  },
  {
    id: 83,
    q_hi: "फरात नदी (Euphrates River) पर बाँध निर्माण को लेकर किन तीन देशों के बीच तनाव की स्थिति बनी रही है?",
    q_en: "Tensions over upstream mega-dam construction along the Euphrates River involve which three countries?",
    options_hi: ["तुर्की, सीरिया और इराक", "सऊदी अरब, कतर और बहरीन", "इज़रायल, लेबनान और मिस्र", "ईरान, अफगानिस्तान और पाकिस्तान"],
    options_en: ["Turkey, Syria, and Iraq", "Saudi Arabia, Qatar, and Bahrain", "Israel, Lebanon, and Egypt", "Iran, Afghanistan, and Pakistan"],
    correct: 0,
    explanation_hi: "फरात नदी के ऊपरी हिस्से पर तुर्की द्वारा बाँध बनाने को लेकर सीरिया और इराक के साथ कड़ा विवाद रहा है।",
    explanation_en: "Disputes have flared between Turkey (upstream builder), Syria, and Iraq (downstream riparian states) on the Euphrates."
  },
  {
    id: 84,
    q_hi: "नदी के जल-विवाद में 'उद्गम के नज़दीक' (upstream) और 'उद्गम से दूर' (downstream) बसे देशों के बीच क्या शिकायत होती है?",
    q_en: "In riparian river disputes, what grievance do downstream countries typically harbor against upstream countries?",
    options_hi: ["ऊपरी देश बाँध बनाकर पानी का बहाव कम कर देते हैं या पानी को प्रदूषित कर देते हैं", "निचले देश ऊपरी देशों को पानी बेचते हैं", "ऊपरी देश हमेशा युद्ध की घोषणा करते हैं", "निचले देशों को कोई समस्या नहीं होती"],
    options_en: ["Upstream nations can divert flows, construct dams, or discharge toxic effluent affecting downstream volume and quality", "Downstream states sell water to upstream states", "Upstream nations constantly declare open war", "Downstream states have zero concerns"],
    correct: 0,
    explanation_hi: "उद्गम के निकट बसा देश बाँध बनाकर या अत्यधिक सिंचाई कर पानी की मात्रा घटा देता है जिससे दूर बसे देश को कम व दूषित पानी मिलता है।",
    explanation_en: "Downstream states fear excessive impoundment, altered seasonal flow, or industrial degradation by upstream neighbors."
  },
  {
    id: 85,
    q_hi: "भारत में तटीय पर्यावरण और मछुआरा समुदायों के सामने प्रमुख संकट क्या हैं?",
    q_en: "What major crises confront coastal marine ecosystems and fishing communities in India?",
    options_hi: ["मछलियों का अति-दोहन, मैंग्रोव विनाश, औद्योगिक प्रदूषण व अत्यधिक मशीनीकरण", "केवल बर्फबारी का होना", "पानी का अत्यधिक मीठा हो जाना", "नावों की कमी"],
    options_en: ["Overfishing, mangrove destruction, untreated toxic industrial discharge, and trawler mechanization", "Heavy snowfall", "Excessive sweetening of sea water", "Shortage of wooden boats"],
    correct: 0,
    explanation_hi: "एनसीईआरटी मानचित्र के अनुसार, समुद्री जीवों का अति-दोहन, मैंग्रोव को नुकसान, रासायनिक प्रदूषण और अत्यधिक मशीनीकरण तटीय संकट हैं।",
    explanation_en: "Overexploitation of fish stocks, mangrove clearing for shrimp aquaculture, chemical runoff, and trawler mechanization."
  },
  {
    id: 86,
    q_hi: "गुजरात की नर्मदा नदी से जुड़े प्रमुख मछुआरा समुदाय कौन से हैं?",
    q_en: "Which traditional fishing communities are associated with the Narmada basin in Gujarat?",
    options_hi: ["मंगोल, वर्ली और मछुआरा", "मल्लाह, केवट", "धीवर, भोई", "कांदरा, माझ"],
    options_en: ["Mangol, Warli, and Machhuara", "Mallah, Kewat", "Dheevar, Bhoi", "Kandra, Majhi"],
    correct: 0,
    explanation_hi: "गुजरात में नर्मदा नदी के तट पर मंगोल, वर्ली और मछुआरा समुदाय आजीविका हेतु आश्रित हैं।",
    explanation_en: "The Mangol, Warli, and traditional artisanal fisherfolk depend on the Narmada in Gujarat."
  },
  {
    id: 87,
    q_hi: "उत्तर प्रदेश और बिहार में गंगा नदी से जुड़े पारंपरिक मछुआरा और नाव चलाने वाले समुदाय कौन से हैं?",
    q_en: "Which traditional boatmen and riparian communities rely on the Ganga in Uttar Pradesh and Bihar?",
    options_hi: ["मल्लाह, धीवर, केवट, मुसाहर", "वरली और मंगोल", "लिंगदोह", "ओरान"],
    options_en: ["Mallah, Dheevar, Kewat, Musahar", "Warli and Mangol", "Lyngdoh", "Oran"],
    correct: 0,
    explanation_hi: "गंगा घाटी में मल्लाह, केवट, धीवर और मुसाहर जैसे समुदाय नदियों से जुड़े हैं।",
    explanation_en: "Mallah, Kewat, Dheevar, and Musahar communities are traditionally dependent on the Ganga waterways."
  },
  {
    id: 88,
    q_hi: "असम में ब्रह्मपुत्र नदी के किनारे कौन से स्थानीय समुदाय मत्स्य पालन से जुड़े हैं?",
    q_en: "Which local communities along the Brahmaputra in Assam depend on fisheries?",
    options_hi: ["कोइबोर्तो, मेमल, नामशूद्र", "मापुशे", "कुना", "पॉलिनेशियन"],
    options_en: ["Koiborto, Memal, Namasudra", "Mapuche", "Kuna", "Polynesian"],
    correct: 0,
    explanation_hi: "असम में ब्रह्मपुत्र के तट पर कोइबोर्तो, मेमल और नामशूद्र समुदाय मछली पकड़ने के व्यवसाय से जुड़े हैं।",
    explanation_en: "In Assam, Koiborto, Memal, and Namasudra communities fish along the Brahmaputra."
  },
  {
    id: 89,
    q_hi: "केरल में भरतपुझा और पेरियार नदियों से जुड़े मछुआरा समुदाय कौन से हैं?",
    q_en: "Which indigenous fisherfolk communities live along rivers like the Bharathapuzha and Periyar in Kerala?",
    options_hi: ["धीवरा, भरतर, मोगावीरा, वालन", "मल्लाह, केवट", "नामशूद्र", "वर्ली"],
    options_en: ["Dheevara, Bharatar, Mogaveera, Valan", "Mallah, Kewat", "Namasudra", "Warli"],
    correct: 0,
    explanation_hi: "केरल के तटीय और अंतर्देशीय जल में धीवरा, भरतर, मोगावीरा और वालन समुदाय बसे हैं।",
    explanation_en: "The Dheevara, Bharatar, Mogaveera, and Valan communities inhabit Kerala's riverbanks and coastline."
  },
  {
    id: 90,
    q_hi: "भारत में नदियों के निकट रहने वाले समुदायों के सामने प्रदूषण के अलावा सबसे बड़ा ढांचागत संकट क्या है?",
    q_en: "Besides pollution, what is the biggest infrastructural disruptor facing riverine communities in India?",
    options_hi: ["बड़े बाँध निर्माण और जल का अनियंत्रित दोहन", "पर्यटन में कमी", "नौकाओं पर प्रतिबंध", "मछली खाने पर रोक"],
    options_en: ["Mega dam construction and uncontrolled upstream extraction", "Decline in tourism", "Prohibition on rowing oars", "Banning fish consumption"],
    correct: 0,
    explanation_hi: "बड़े बाँधों का निर्माण, नगरों का सीवेज निकास और अनियंत्रित जल दोहन नदी समुदायों के जीवन को तबाह कर रहा है।",
    explanation_en: "Massive dams, river training works, urban sewage discharge, and over-abstraction directly displace and impoverish them."
  },

  // 91-100: Indigenous Peoples (मूलवासी / आदिवासी)
  {
    id: 91,
    q_hi: "संयुक्त राष्ट्र (UN) ने किस वर्ष 'मूलवासी' (Indigenous People) की शुरुआती आधिकारिक परिभाषा दी थी?",
    q_en: "In which year did the United Nations provide an initial formal working definition of 'Indigenous Peoples'?",
    options_hi: ["1982", "1972", "1992", "2000"],
    options_en: ["1982", "1972", "1992", "2000"],
    correct: 0,
    explanation_hi: "संयुक्त राष्ट्र संघ ने 1982 में मूलवासियों की एक शुरुआती मानक परिभाषा प्रस्तुत की थी।",
    explanation_en: "The UN Working Group on Indigenous Populations formulated an initial operational definition in 1982."
  },
  {
    id: 92,
    q_hi: "संयुक्त राष्ट्र के अनुसार वर्तमान में विश्व भर में कितने मूलवासी (Indigenous People) रहते हैं?",
    q_en: "According to the United Nations, approximately how many indigenous people live worldwide today?",
    options_hi: ["लगभग 30 करोड़ (300 million)", "10 करोड़", "50 करोड़", "80 करोड़"],
    options_en: ["Around 30 crore (300 million)", "10 crore (100 million)", "50 crore", "80 crore"],
    correct: 0,
    explanation_hi: "विश्व के विभिन्न हिस्सों में कुल मिलाकर लगभग 30 करोड़ मूलवासी लोग निवास करते हैं।",
    explanation_en: "Roughly 300 million (30 crore) indigenous people inhabit various continents across the globe."
  },
  {
    id: 93,
    q_hi: "फिलीपींस के कॉर्डिलेरा (Cordillera) क्षेत्र में कितने मूलवासी लोग निवास करते हैं?",
    q_en: "How many indigenous people reside in the Cordillera region of the Philippines?",
    options_hi: ["20 लाख", "10 लाख", "5 लाख", "50 लाख"],
    options_en: ["20 lakh (2 million)", "10 lakh (1 million)", "5 lakh", "50 lakh"],
    correct: 0,
    explanation_hi: "फिलीपींस के कॉर्डिलेरा पर्वतीय क्षेत्र में 20 लाख मूलवासी लोग रहते हैं।",
    explanation_en: "About 2 million (20 lakh) indigenous people live in the mountainous Cordillera region of the Philippines."
  },
  {
    id: 94,
    q_hi: "चिली में निवास करने वाले प्रसिद्ध मूलवासी समुदाय का क्या नाम है, जिनकी आबादी लगभग 10 लाख है?",
    q_en: "What is the name of the renowned indigenous community in Chile numbering around 1 million?",
    options_hi: ["मापुशे (Mapuche)", "कुना", "माओरी", "इन्यूइट"],
    options_en: ["Mapuche", "Kuna", "Maori", "Inuit"],
    correct: 0,
    explanation_hi: "चिली में मापुशे (Mapuche) नामक मूलवासियों की संख्या लगभग 10 लाख है।",
    explanation_en: "In Chile, the indigenous Mapuche population totals around one million (10 lakh)."
  },
  {
    id: 95,
    q_hi: "पनामा नहर के पूर्व में रहने वाले मूलवासी समुदाय का क्या नाम है, जिनकी संख्या 50 हज़ार है?",
    q_en: "What is the name of the 50,000-strong indigenous community dwelling east of the Panama Canal?",
    options_hi: ["कुना (Kuna)", "मापुशे", "अपैचे", "संथाल"],
    options_en: ["Kuna", "Mapuche", "Apache", "Santhal"],
    correct: 0,
    explanation_hi: "पनामा नहर के पूर्व में 'कुना' (Kuna) नामक मूलवासी लगभग 50 हज़ार की तादाद में बसे हैं।",
    explanation_en: "The Kuna (Guna) people, numbering around 50,000, inhabit the area east of the Panama Canal."
  },
  {
    id: 96,
    q_hi: "बांग्लादेश के चटगांव पर्वतीय क्षेत्र (Chittagong Hill Tracts) में कितने आदिवासी बसे हैं?",
    q_en: "How many tribal/indigenous inhabitants reside in Bangladesh's Chittagong Hill Tracts?",
    options_hi: ["6 लाख", "10 लाख", "2 लाख", "15 लाख"],
    options_en: ["6 lakh (600,000)", "10 lakh", "2 lakh", "15 lakh"],
    correct: 0,
    explanation_hi: "बांग्लादेश के चटगांव पर्वतीय क्षेत्र में लगभग 6 लाख आदिवासी निवास करते हैं।",
    explanation_en: "Approximately 6 lakh (600,000) indigenous people reside in the Chittagong Hill Tracts of Bangladesh."
  },
  {
    id: 97,
    q_hi: "उत्तरी सोवियत (रूसी साइबेरिया) क्षेत्र में मूलवासियों की आबादी कितनी दर्ज की गई है?",
    q_en: "What is the recorded indigenous population in the Northern Soviet / Arctic Siberian region?",
    options_hi: ["10 लाख", "25 लाख", "5 लाख", "50 लाख"],
    options_en: ["10 lakh (1 million)", "2.5 million", "500,000", "5 million"],
    correct: 0,
    explanation_hi: "उत्तरी सोवियत क्षेत्र में विभिन्न मूलवासी जनजातियों की आबादी लगभग 10 लाख है।",
    explanation_en: "The indigenous populations in the northern Soviet zone number approximately 1 million (10 lakh)."
  },
  {
    id: 98,
    q_hi: "भारत की कुल जनसंख्या का कितने प्रतिशत हिस्सा अनुसूचित जनजाति (आदिवासी) समुदाय का है?",
    q_en: "What percentage of India's total population is comprised of Scheduled Tribes (Adivasis)?",
    options_hi: ["लगभग 8 प्रतिशत", "15 प्रतिशत", "20 प्रतिशत", "4 प्रतिशत"],
    options_en: ["Approximately 8 percent", "15 percent", "20 percent", "4 percent"],
    correct: 0,
    explanation_hi: "भारत में मूलवासियों/आदिवासियों (अनुसूचित जनजाति) की आबादी कुल जनसंख्या का लगभग 8 प्रतिशत है।",
    explanation_en: "Adivasis (Scheduled Tribes) account for roughly 8 percent of India's total national population."
  },
  {
    id: 99,
    q_hi: "विश्व भर के मूलवासी अपने निवास स्थान पर अधिकार जताने के लिए कौन सा ऐतिहासिक जुमला दोहराते हैं?",
    q_en: "Which universal phrase do indigenous people worldwide assert to claim rights over their ancestral soil?",
    options_hi: ["'हम यहाँ अनंत काल से रहते चले आ रहे हैं'", "'हमने यह ज़मीन खरीदी है'", "'यह सरकारी अनुदान है'", "'हम 1947 में यहाँ आए'"],
    options_en: ["'We have lived here since time immemorial'", "'We purchased this land'", "'This is a government grant'", "'We migrated here in 1947'"],
    correct: 0,
    explanation_hi: "मूलवासी अपने दावे के समर्थन में कहते हैं कि 'हम यहाँ अनंत काल से रहते चले आ रहे हैं' (since time immemorial)।",
    explanation_en: "Indigenous groups universally emphasize their ancestral continuity: 'We have lived here since time immemorial'."
  },
  {
    id: 100,
    q_hi: "1975 में मूलवासियों के अधिकारों के लिए गठित अंतरराष्ट्रीय संगठन का क्या नाम था, जिसे UN में परामर्शदायी दर्जा मिला?",
    q_en: "What was the international indigenous body established in 1975 that obtained consultative status at the UN?",
    options_hi: ["वर्ल्ड काउंसिल ऑफ इंडिजिनस पीपल (World Council of Indigenous Peoples)", "एमनेस्टी इंटरनेशनल", "ग्रीनपीस", "क्लब ऑफ रोम"],
    options_en: ["World Council of Indigenous Peoples (WCIP)", "Amnesty International", "Greenpeace", "Club of Rome"],
    correct: 0,
    explanation_hi: "1975 में 'वर्ल्ड काउंसिल ऑफ इंडिजिनस पीपल' (WCIP) का गठन हुआ, जिसे संयुक्त राष्ट्र में परामर्शदायी परिषद का दर्जा मिला।",
    explanation_en: "The World Council of Indigenous Peoples was founded in 1975 and granted UN consultative status."
  }
];

const targetDir = 'C:\\Users\\Manoj\\nextsemorg\\NextSemNCERT\\EnvironmentChapter6';
fs.writeFileSync(path.join(targetDir, 'questions.json'), JSON.stringify(questions, null, 2), 'utf8');
console.log(`Successfully generated and saved ${questions.length} bilingual questions to questions.json`);
