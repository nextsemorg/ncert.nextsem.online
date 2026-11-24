const fs = require('fs');

const workbookPages = [
  {
    page: 1,
    titleEn: "Introduction & Ancient Wisdom of Farming",
    titleHi: "प्रस्तावना एवं कृषि की प्राचीन परंपरा",
    theme: "Heritage & Foundations",
    summaryEn: "Introduces farming as the lifeblood of Indian civilization. Highlights the ancient text Kṛṣiparāśara and its profound message: 'A farmer who looks after the welfare of his cattle and crops thrives; without agriculture, society cannot exist.'",
    summaryHi: "भारतीय सभ्यता में कृषि को जीवन का आधार बताया गया है। प्राचीन ग्रंथ 'कृषिपराशर' के सूत्र पर प्रकाश डाला गया है: जो किसान अपने पशुओं और फसलों की देखभाल करता है वह समृद्ध होता है; कृषि के बिना समाज का अस्तित्व संभव नहीं है।",
    keyConcepts: [
      { term: "Kṛṣiparāśara (कृषिपराशर)", defEn: "Ancient Sanskrit treatise composed by Sage Parashara on agriculture, weather forecasting, and farm management.", defHi: "ऋषि पराशर द्वारा रचित प्राचीन संस्कृत ग्रंथ जो कृषि, मौसम पूर्वानुमान और कृषि प्रबंधन पर आधारित है।" },
      { term: "Agrarian Society (कृषि प्रधान समाज)", defEn: "A society whose economy and sustenance rely fundamentally on agricultural production.", defHi: "ऐसा समाज जिसकी अर्थव्यवस्था और आजीविका मुख्य रूप से कृषि उत्पादन पर टिकी हो।" }
    ],
    questions: [
      {
        id: "p1-q1",
        type: "mcq",
        qEn: "According to the ancient sage Parashara in 'Kṛṣiparāśara', what is the foundation of prosperity?",
        qHi: "'कृषिपराशर' में ऋषि पराशर के अनुसार समृद्धि का मूल आधार क्या है?",
        optionsEn: ["Trade and commerce", "Looking after cattle, land, and crops with care", "Building stone monuments", "Military conquests"],
        optionsHi: ["व्यापार और वाणिज्य", "पशुओं, भूमि और फसलों की यत्नपूर्वक देखभाल", "पाषाण स्मारकों का निर्माण", "सैन्य विजय"],
        answer: 1,
        explanationEn: "Kṛṣiparāśara emphasizes that a farmer who respects and cares for cattle, land, and crops secures abundant food and long-lasting prosperity.",
        explanationHi: "कृषिपराशर में स्पष्ट कहा गया है कि जो किसान अपने पशुधन, भूमि और फसलों की भली-भांति रक्षा करता है, वही वास्तविक समृद्धि प्राप्त करता है।"
      },
      {
        id: "p1-q2",
        type: "fill",
        qEn: "The ancient text that gives rich insights into Indian farming, meteorology, and cattle care is called ________.",
        qHi: "भारतीय कृषि, मौसम विज्ञान और पशु देखभाल की विस्तृत जानकारी देने वाले प्राचीन ग्रंथ का नाम ________ है।",
        answer: "Krishiparashara / Kṛṣiparāśara / कृषिपराशर",
        hintEn: "Authored by Sage Parashara",
        hintHi: "ऋषि पराशर द्वारा रचित"
      },
      {
        id: "p1-q3",
        type: "thought",
        qEn: "Why was agriculture considered the noblest occupation in ancient India compared to just gathering wild food?",
        qHi: "प्राचीन भारत में केवल कंद-मूल इकट्ठा करने की तुलना में कृषि को सर्वाधिक श्रेष्ठ व्यवसाय क्यों माना गया?",
        modelAnswerEn: "Farming allowed humans to settle in permanent communities, produce surplus food, develop art, science, governance, and culture, and end the daily uncertainty of hunting and foraging.",
        modelAnswerHi: "कृषि ने मानव को स्थायी रूप से बसने, अतिरिक्त खाद्यान्न उत्पादन करने, कला, विज्ञान, शासन और संस्कृति विकसित करने में सक्षम बनाया और शिकार की दैनिक अनिश्चितता को समाप्त किया।"
      }
    ]
  },
  {
    page: 2,
    titleEn: "India's Agricultural Landscape & Historical Roots",
    titleHi: "भारत का कृषि परिदृश्य एवं ऐतिहासिक पृष्ठभूमि",
    theme: "Origins & Transition",
    summaryEn: "Traces humanity's pivotal shift from hunting-gathering to settled farming around 10,000–12,000 years ago. Discusses Mehrgarh (Balochistan) as one of the earliest agricultural settlements in South Asia where barley, wheat, and cattle rearing were practiced.",
    summaryHi: "लगभग 10,000-12,000 वर्ष पूर्व शिकारी-संग्राहक जीवन से स्थायी खेती की ओर हुए ऐतिहासिक बदलाव का वर्णन। मेहरगढ़ (बलूचिस्तान) का उल्लेख जहाँ जौ, गेहूँ और पशुपालन के प्राचीनतम साक्ष्य मिले हैं।",
    keyConcepts: [
      { term: "Neolithic Revolution (नवपाषाण क्रांति)", defEn: "The wide-scale transition of many human cultures from hunting-gathering to agriculture and settlement.", defHi: "मानव इतिहास का वह क्रांतिकारी दौर जब लोगों ने भोजन जुटाने के स्थान पर भोजन उगाना और स्थायी निवास करना शुरू किया।" },
      { term: "Mehrgarh (मेहरगढ़)", defEn: "Archaeological site in Balochistan providing evidence of early agriculture (barley, wheat) dating back to 7000 BCE.", defHi: "बलूचिस्तान का पुरातात्विक स्थल जहाँ 7000 ईसा पूर्व के जौ, गेहूँ की खेती और पशुपालन के प्रमाण मिले हैं।" }
    ],
    questions: [
      {
        id: "p2-q1",
        type: "mcq",
        qEn: "Which early archaeological site in South Asia has yielded some of the earliest evidence of wheat and barley farming?",
        qHi: "दक्षिण एशिया के किस प्राचीन पुरातात्विक स्थल से गेहूँ और जौ की खेती के प्राचीनतम प्रमाण मिले हैं?",
        optionsEn: ["Harappa", "Mehrgarh", "Lothal", "Mohenjo-daro"],
        optionsHi: ["हड़प्पा", "मेहरगढ़", "लोथल", "मोहनजोदड़ो"],
        answer: 1,
        explanationEn: "Mehrgarh, located on the Kachi plain of Balochistan, shows settled farming evidence dating back to roughly 7000 BCE.",
        explanationHi: "बलूचिस्तान के मेहरगढ़ में लगभग 7000 ईसा पूर्व की गेहूँ और जौ की खेती के स्पष्ट प्रमाण मिले हैं।"
      },
      {
        id: "p2-q2",
        type: "fill",
        qEn: "The transition from hunting and gathering to farming is known historically as the ________ Revolution.",
        qHi: "शिकारी-संग्राहक जीवन से कृषि की ओर होने वाले ऐतिहासिक परिवर्तन को ________ क्रांति कहा जाता है।",
        answer: "Neolithic / Agricultural / नवपाषाण",
        hintEn: "New Stone Age transition",
        hintHi: "नए पाषाण युग का बदलाव"
      },
      {
        id: "p2-q3",
        type: "thought",
        qEn: "How did the shift to agriculture change human social structures and family life?",
        qHi: "कृषि की शुरुआत ने मानव सामाजिक संरचना और पारिवारिक जीवन को किस प्रकार बदल दिया?",
        modelAnswerEn: "Settled farming required permanent homes near fertile fields, leading to the formation of villages, division of labor, storage of grains, property rights, and cooperative community traditions.",
        modelAnswerHi: "खेती के लिए उपजाऊ खेतों के पास स्थायी घरों की आवश्यकता थी, जिससे गाँवों का निर्माण, श्रम-विभाजन, अन्न भंडारण, संपत्ति की अवधारणा और सामुदायिक सहयोग का विकास हुआ।"
      }
    ]
  },
  {
    page: 3,
    titleEn: "Domestication of Crops & Archaeological Evidence",
    titleHi: "फसलों का पालतूकरण एवं पुरातात्विक साक्ष्य",
    theme: "Crops & Origins",
    summaryEn: "Explores the indigenous domestication of rice in India, particularly at Lahuradewa in Uttar Pradesh dating back to ~7000 BCE. Highlights the transition from wild grains to cultivated staples across river valleys.",
    summaryHi: "भारत में धान (चावल) के स्वदेशी पालतूकरण का अध्ययन, विशेषकर उत्तर प्रदेश के लहुरादेवा में लगभग 7000 ईसा पूर्व के चावल के साक्ष्य। नदी घाटियों में जंगली अनाजों से कृत्रिम कृषि की ओर यात्रा।",
    keyConcepts: [
      { term: "Lahuradewa (लहुरादेवा)", defEn: "Site in Sant Kabir Nagar (UP) proving indigenous rice cultivation dating back to circa 7000–6000 BCE.", defHi: "उत्तर प्रदेश के संत कबीर नगर में स्थित स्थल जहाँ लगभग 7000-6000 ईसा पूर्व से चावल की खेती के पुख्ता प्रमाण मिले हैं।" },
      { term: "Crop Domestication (फसल पालतूकरण)", defEn: "Process of adapting wild plants for human use through artificial selection and selective breeding.", defHi: "जंगली पौधों को मानव उपभोग हेतु चयनित कर उनकी सुनियोजित खेती करने की प्रक्रिया।" }
    ],
    questions: [
      {
        id: "p3-q1",
        type: "mcq",
        qEn: "At which site in Uttar Pradesh has ancient evidence of rice cultivation dating to around 7000 BCE been unearthed?",
        qHi: "उत्तर प्रदेश के किस स्थल पर लगभग 7000 ईसा पूर्व के धान (चावल) की खेती के साक्ष्य मिले हैं?",
        optionsEn: ["Varanasi", "Lahuradewa", "Hastinapur", "Ayodhya"],
        optionsHi: ["वाराणसी", "लहुरादेवा", "हस्तिनापुर", "अयोध्या"],
        answer: 1,
        explanationEn: "Archaeological excavations at Lahuradewa in eastern UP revealed carbonized rice grains and phytoliths proving very early rice farming.",
        explanationHi: "पूर्वी उत्तर प्रदेश के लहुरादेवा में की गई खुदाई से साबित हुआ कि भारत में धान की खेती स्वतंत्र रूप से 7000 ईसा पूर्व के आसपास शुरू हुई थी।"
      },
      {
        id: "p3-q2",
        type: "fill",
        qEn: "Domesticating wild crops enabled farmers to select grains with non-shattering ________ so seeds wouldn't scatter on the ground.",
        qHi: "जंगली फसलों के पालतूकरण से किसानों ने ऐसे पौधे चुने जिनकी बालियाँ पकने पर ज़मीन पर बिखरे बिना ________ से जुड़ी रहें।",
        answer: "stalks / rachis / तने / डंठल",
        hintEn: "The part connecting grain to stem",
        hintHi: "दाने को पौधे से जोड़ने वाला भाग"
      },
      {
        id: "p3-q3",
        type: "thought",
        qEn: "Why is rice cultivation especially suited to the humid, river-fed plains of northern and eastern India?",
        qHi: "उत्तर और पूर्वी भारत के आर्द्र, नदी तटीय मैदानों के लिए धान की खेती विशेष रूप से उपयुक्त क्यों है?",
        modelAnswerEn: "Rice requires abundant standing water, high humidity, warm temperatures, and deep alluvial clayey soils that retain moisture—conditions naturally provided by monsoons and rivers like the Ganga and Brahmaputra.",
        modelAnswerHi: "धान को प्रचुर मात्रा में रुके हुए पानी, उच्च आर्द्रता, गर्म तापमान और चिकनी दोमट मिट्टी की आवश्यकता होती है, जो गंगा-ब्रह्मपुत्र जैसी नदियों और मानसूनी वर्षा द्वारा स्वाभाविक रूप से उपलब्ध कराई जाती है।"
      }
    ]
  },
  {
    page: 4,
    titleEn: "Kalibangan Furrows & Harappan Agrarian Engineering",
    titleHi: "कालीबंगा के हल-रेखाएँ एवं हड़प्पा कालीन कृषि तकनीक",
    theme: "Technology & Planning",
    summaryEn: "Features the extraordinary discovery at Kalibangan (Rajasthan, ~2800 BCE) showing criss-cross ploughed furrows for intercropping (mustard and gram), terracotta toy plows, and massive granaries for food security.",
    summaryHi: "कालीबंगा (राजस्थान, लगभग 2800 ईसा पूर्व) में मिले दोहरे हल की जुताई के निशान जो सरसों और चने की मिश्रित खेती (इंटरक्रॉपिंग) दर्शाते हैं, मिट्टी के खिलौना हल और विशाल अन्नागार।",
    keyConcepts: [
      { term: "Intercropping (मिश्रित/सह-खेती)", defEn: "Growing two or more crops simultaneously on the same field to optimize space, nutrients, and risk.", defHi: "एक ही खेत में एक साथ दो या अधिक फसलें उगाना जिससे भूमि, जल और पोषक तत्वों का सर्वोत्तम उपयोग हो सके।" },
      { term: "Granary (अन्नागार)", defEn: "Well-ventilated civic building designed in Harappan cities to store surplus grains against droughts and floods.", defHi: "हड़प्पा सभ्यता के शहरों में अनाज को नमी और कीड़ों से सुरक्षित रखने के लिए बनाए गए विशाल हवादार भंडार गृह।" }
    ],
    questions: [
      {
        id: "p4-q1",
        type: "mcq",
        qEn: "What remarkable agricultural practice did the ploughed field discovered at Kalibangan (Rajasthan) prove?",
        qHi: "कालीबंगा (राजस्थान) में खोजे गए जुते हुए खेत से किस अनूठी कृषि पद्धति का प्रमाण मिलता है?",
        optionsEn: ["Chemical pesticide spraying", "Intercropping with perpendicular furrow lines (mustard and gram)", "Deep borewell irrigation", "Monoculture wheat farming"],
        optionsHi: ["रासायनिक कीटनाशकों का छिड़काव", "परस्पर लंबवत हल-रेखाओं द्वारा मिश्रित खेती (सरसों और चना)", "गहरे बोरवेल से सिंचाई", "केवल गेहूँ की एकल खेती"],
        answer: 1,
        explanationEn: "The criss-cross furrows at Kalibangan allowed short crops (like gram) to grow in narrower furrows and tall crops (like mustard) in wider furrows without shading each other.",
        explanationHi: "कालीबंगा में एक-दूसरे को समकोण पर काटती हल की रेखाएँ साबित करती हैं कि 2800 ईसा पूर्व भी भारतीय किसान एक ही खेत में एक साथ दो फसलें (जैसे सरसों और चना) कुशलतापूर्वक उगाते थे।"
      },
      {
        id: "p4-q2",
        type: "fill",
        qEn: "Clay models of ________ found at Banawali and Cholistan prove that Harappan farmers used draught animals for tilling fields.",
        qHi: "बनावली और चोलिस्तान से मिले मिट्टी के खिलौना ________ इस बात का प्रमाण हैं कि हड़प्पा के किसान खेतों को जोतने के लिए पशुओं का उपयोग करते थे।",
        answer: "ploughs / plows / हल",
        hintEn: "Tilling tool",
        hintHi: "खेत जोतने का औजार"
      },
      {
        id: "p4-q3",
        type: "thought",
        qEn: "Why was storing surplus grain in large city granaries critical for the Harappan urban civilization?",
        qHi: "हड़प्पा जैसी नगरीय सभ्यता के लिए विशाल अन्नागारों में अतिरिक्त अनाज का भंडारण करना क्यों अत्यंत आवश्यक था?",
        modelAnswerEn: "Urban citizens like artisans, metalworkers, traders, and administrators did not grow their own food. Granaries ensured steady food supplies for non-farming urban populations and safeguarded cities during droughts and crop failures.",
        modelAnswerHi: "शिल्पकार, धातुकर्मी, व्यापारी और अधिकारी स्वयं भोजन नहीं उगाते थे। अन्नागारों ने शहरों की गैर-कृषक आबादी के लिए खाद्यान्न सुरक्षा सुनिश्चित की और सूखे या बाढ़ जैसी आपात स्थितियों में अन्न की कमी से बचाया।"
      }
    ]
  },
  {
    page: 5,
    titleEn: "Domestication of Animals & Pastoral Symbiosis",
    titleHi: "पशुपालन एवं कृषक-पशुपालक पारस्परिक संबंध",
    theme: "Livestock & Ecology",
    summaryEn: "Explores the domestication of cattle (the humpbacked Zebu, Bos indicus), buffaloes, sheep, and goats. Highlights the reciprocal relationship between pastoral nomads and settled farmers (manure for crops, crop residue for animal feed).",
    summaryHi: "कूबड़ वाले भारतीय बैल (ज़ेबू), भैंस, भेड़ और बकरियों के पालन का विवरण। घुमंतू पशुपालकों और स्थायी किसानों के बीच का पारस्परिक सहयोग (खेतों को जैविक खाद और पशुओं को चारा)।",
    keyConcepts: [
      { term: "Zebu Cattle (ज़ेबू मवेशी / भारतीय बैल)", defEn: "Humpted cattle species indigenous to the Indian subcontinent, well-adapted to tropical heat and arid conditions.", defHi: "भारतीय उपमहाद्वीप की कूबड़ वाली देशी गोवंश प्रजाति जो अत्यधिक गर्मी, रोगों और सूखे के प्रति अत्यधिक सहनशील है।" },
      { term: "Pastoral Symbiosis (पशुपालक सहजीविता)", defEn: "Mutual support where herders fold animals on harvested fields to enrich soil with manure while animals graze on stubble.", defHi: "किसानों और पशुपालकों के बीच का आपसी सहयोग जहाँ पशुओं के गोबर से खेत उपजाऊ बनते हैं और पशुओं को फसल अवशेष का चारा मिलता है।" }
    ],
    questions: [
      {
        id: "p5-q1",
        type: "mcq",
        qEn: "Which indigenous humpbacked cattle breed originated in the Indian subcontinent and became the backbone of Indian agriculture?",
        qHi: "भारतीय उपमहाद्वीप में विकसित कौन सा कूबड़ वाला देशी गोवंश भारतीय कृषि की रीढ़ बना?",
        optionsEn: ["Holstein Friesian", "Zebu (Bos indicus)", "Jersey cattle", "Angus cattle"],
        optionsHi: ["होल्स्टीन फ़्रिजियन", "ज़ेबू (बॉस इंडिकस)", "जर्सी गाय", "एंगस मवेशी"],
        answer: 1,
        explanationEn: "Zebu cattle (Bos indicus) were revered and bred for draught power, rich A2 milk, and nitrogen-rich dung for natural fertilization.",
        explanationHi: "ज़ेबू भारतीय देशी कूबड़ वाला गोवंश है, जो जुताई, बोझा ढोने और जैविक खाद के लिए प्राचीन काल से सर्वाधिक उपयुक्त रहा है।"
      },
      {
        id: "p5-q2",
        type: "fill",
        qEn: "Allowing grazing animals to rest overnight in harvested farm fields deposits rich natural ________ into the soil.",
        qHi: "फसल कटाई के बाद खेतों में रात को पशुओं को ठहराने से मिट्टी में प्रचुर मात्रा में प्राकृतिक ________ प्राप्त होती है।",
        answer: "manure / dung / खाद / गोबर",
        hintEn: "Organic fertilizer",
        hintHi: "प्राकृतिक उर्वरक"
      },
      {
        id: "p5-q3",
        type: "thought",
        qEn: "Explain why animal husbandry and crop farming are described as two sides of the same coin in traditional Indian farming.",
        qHi: "पारंपरिक भारतीय कृषि में पशुपालन और फसल उत्पादन को एक ही सिक्के के दो पहलू क्यों कहा गया है?",
        modelAnswerEn: "Crops produce straw and husk to feed animals, while animals provide draught power for ploughing and transport, plus dung and urine which form essential organic nutrients for soil vitality.",
        modelAnswerHi: "फसलों से पशुओं के लिए भूसा और चारा मिलता है, बदले में पशु जुताई व ढुलाई के लिए श्रम देते हैं तथा उनका गोबर-गोमूत्र मिट्टी की उर्वरता बनाए रखने वाली सर्वोत्तम खाद बनते हैं।"
      }
    ]
  },
  {
    page: 6,
    titleEn: "Climate, Seasons, and Crops: What Grows Where and When?",
    titleHi: "जलवायु, ऋतुएँ और फसलें: कहाँ और कब क्या उगता है?",
    theme: "Agro-Climatic Zones",
    summaryEn: "India's immense geographic diversity creates distinct agro-climatic zones—from snow-fed Himalayan valleys to sun-drenched southern coasts. Farmers adapt their crops strictly to local temperature, rainfall, and sunshine hours.",
    summaryHi: "भारत की विशाल भौगोलिक विविधता विभिन्न कृषि-जलवायु क्षेत्रों का निर्माण करती है। हिमालय की घाटियों से लेकर दक्षिण के तटीय मैदानों तक किसान तापमान, वर्षा और धूप के अनुसार फसलों का चयन करते हैं।",
    keyConcepts: [
      { term: "Agro-Climatic Zone (कृषि-जलवायु क्षेत्र)", defEn: "A land unit in terms of major climate suitable for a certain range of crops and cultivars.", defHi: "मौसम, मिट्टी और वर्षा की समानता के आधार पर निर्धारित भू-भाग जो विशिष्ट फसलों की खेती के लिए अनुकूल होता है।" },
      { term: "Monsoon Dependency (मानसून पर निर्भरता)", defEn: "Reliance of Indian agriculture on seasonal south-west monsoon rains for irrigating over half of cultivated land.", defHi: "भारत के 50% से अधिक कृषि क्षेत्र का अपनी सिंचाई आवश्यकताओं के लिए मानसूनी वर्षा पर निर्भर होना।" }
    ],
    questions: [
      {
        id: "p6-q1",
        type: "mcq",
        qEn: "Why can't the same crop (such as apples or saffron) be grown equally across all states of India?",
        qHi: "पूरे भारत में एक ही फसल (जैसे सेब या केसर) सभी राज्यों में क्यों नहीं उगाई जा सकती?",
        optionsEn: ["All states have identical soil", "Differences in temperature, rainfall, elevation, and climate across regions", "Government bans moving seeds", "Farmers speak different languages"],
        optionsHi: ["सभी राज्यों में एक जैसी मिट्टी है", "विभिन्न क्षेत्रों में तापमान, वर्षा, ऊँचाई और जलवायु की विविधता", "सरकार द्वारा बीज ले जाने पर प्रतिबंध", "किसान अलग-अलग भाषाएं बोलते हैं"],
        answer: 1,
        explanationEn: "Crops require specific photoperiods, temperature ranges, and moisture levels; apples need cold temperate weather, whereas rice needs tropical warmth and water.",
        explanationHi: "प्रत्येक फसल की विशिष्ट जलवायु आवश्यकताएं होती हैं; सेब और केसर को शीतोष्ण ठंड चाहिए, जबकि धान और गन्ने को गर्म और आर्द्र जलवायु।"
      },
      {
        id: "p6-q2",
        type: "fill",
        qEn: "The seasonal wind pattern that brings life-giving rain across the Indian subcontinent between June and September is the South-West ________.",
        qHi: "जून से सितंबर के बीच भारतीय उपमहाद्वीप में जीवनदायिनी वर्षा लाने वाली मौसमी पवनों को दक्षिण-पश्चिम ________ कहा जाता है।",
        answer: "Monsoon / मानसून",
        hintEn: "Seasonal rain system",
        hintHi: "ऋतु चक्र वर्षा"
      },
      {
        id: "p6-q3",
        type: "thought",
        qEn: "How does elevation and topography affect what crops a farmer can cultivate in mountainous areas versus coastal plains?",
        qHi: "पर्वतीय क्षेत्रों और तटीय मैदानों में ऊँचाई और भू-आकृति फसलों की खेती को किस प्रकार प्रभावित करती है?",
        modelAnswerEn: "Higher elevations experience cooler temperatures and steep slopes, favoring terraced cultivation of tea, apples, and barley; low-lying coastal plains provide warm temperatures, alluvial soils, and abundant water suited for paddy, coconuts, and spices.",
        modelAnswerHi: "पर्वतों पर ठंड और ढलानदार भूमि के कारण सीढ़ीदार खेतों में चाय, सेब और जौ उगाए जाते हैं; जबकि तटीय मैदानों में उष्ण जलवायु और जलोढ़ मिट्टी धान, नारियल और मसालों के लिए आदर्श होती है।"
      }
    ]
  },
  {
    page: 7,
    titleEn: "Agricultural Calendars & Nakshatra Wisdom",
    titleHi: "कृषि पंचांग एवं नक्षत्र आधारित मौसम ज्ञान",
    theme: "Indigenous Science",
    summaryEn: "Indian farmers have historically synchronized agricultural operations with celestial calendars, lunar tithis, and the 27 Nakshatras (lunar mansions). Sowing during specific nakshatras (like Rohini, Ardra, Magha) corresponds to precise climatic changes.",
    summaryHi: "भारतीय किसान प्राचीन काल से ही नक्षत्रों (जैसे रोहिणी, आर्द्रा, मघा) और पंचांग के अनुसार बुवाई-कटाई का समय तय करते आए हैं। यह खगोलीय अवलोकन सटीक मौसमी चक्रों का दर्पण है।",
    keyConcepts: [
      { term: "Nakshatra Agriculture (नक्षत्र आधारित कृषि)", defEn: "Tracking the 27 lunar mansions to anticipate rain bursts, humidity shifts, and optimal sowing windows.", defHi: "27 नक्षत्रों की स्थिति के आधार पर वर्षा की संभावना और फसलों की बुवाई के सर्वोत्तम समय का पारंपरिक आकलन।" },
      { term: "Ardra Nakshatra (आर्द्रा नक्षत्र)", defEn: "The onset of intense monsoon showers in June-July, traditionally marking the optimum time for transplanting paddy.", defHi: "जून-जुलाई में मानसूनी वर्षा की शुरुआत का प्रतीक नक्षत्र, जिसे धान रोपाई के लिए सबसे शुभ और उपयुक्त माना जाता है।" }
    ],
    questions: [
      {
        id: "p7-q1",
        type: "mcq",
        qEn: "Why did traditional Indian farmers rely on lunar mansions (Nakshatras) for planning agricultural tasks?",
        qHi: "पारंपरिक भारतीय किसान कृषि कार्यों की योजना के लिए नक्षत्रों पर क्यों निर्भर रहते थे?",
        optionsEn: ["They didn't want to work during daylight", "Nakshatras matched recurring seasonal weather patterns and monsoon arrival with remarkable precision", "They were required by foreign kings", "To count the number of seeds"],
        optionsHi: ["वे दिन के उजाले में काम नहीं करना चाहते थे", "नक्षत्र मौसमी मौसम चक्र और मानसून के आगमन से अत्यंत सटीक रूप से मेल खाते थे", "विदेशी राजाओं का आदेश था", "बीजों की संख्या गिनने के लिए"],
        answer: 1,
        explanationEn: "Centuries of empirical observation linked specific Nakshatras to shifts in wind direction, temperature, and rainfall probability.",
        explanationHi: "सदियों के व्यावहारिक अनुभव ने सिद्ध किया था कि विशेष नक्षत्रों के दौरान वर्षा, हवा और नमी के विशेष बदलाव होते हैं जो बुवाई के लिए उत्तम होते हैं।"
      },
      {
        id: "p7-q2",
        type: "fill",
        qEn: "The traditional farmer's almanac combining seasonal wisdom, weather forecasts, and calendar dates is called a ________.",
        qHi: "ऋतु ज्ञान, मौसम के अनुमान और तिथियों को दर्शाने वाले पारंपरिक भारतीय कैलेंडर को ________ कहा जाता है।",
        answer: "Panchang / Panchangam / पंचांग",
        hintEn: "Five limbs of Hindu calendar",
        hintHi: "पाँच अंगों वाला पंचांग"
      },
      {
        id: "p7-q3",
        type: "thought",
        qEn: "Can traditional observational weather wisdom (like bird behavior and ant movements) complement modern satellite meteorology today?",
        qHi: "क्या पारंपरिक मौसम ज्ञान (जैसे पक्षियों का व्यवहार या चींटियों की हलचल) आज के उपग्रह मौसम विज्ञान का पूरक बन सकता है?",
        modelAnswerEn: "Yes, localized natural bio-indicators provide real-time hyper-local cues on humidity and impending storms that help smallholder farmers make immediate field decisions alongside satellite radar forecasts.",
        modelAnswerHi: "हाँ, स्थानीय जैविक संकेतक (जैसे चींटियों द्वारा अंडों को ऊँचे स्थान पर ले जाना) अत्यधिक स्थानीय नमी और तात्कालिक मौसम बदलाव की सूचना देते हैं, जो उपग्रह पूर्वानुमान के साथ मिलकर किसानों को तुरंत निर्णय लेने में मदद करते हैं।"
      }
    ]
  },
  {
    page: 8,
    titleEn: "The Rhythm of Seasons: Kharif, Rabi, and Zaid",
    titleHi: "ऋतुओं का चक्र: खरीफ, रबी और जायद फसलें",
    theme: "Cropping Seasons",
    summaryEn: "Detailed study of India's three core agricultural seasons: Kharif (monsoon crops sown June-July, harvested Sept-Oct: rice, maize, cotton, jowar), Rabi (winter crops sown Oct-Dec, harvested April-May: wheat, mustard, gram, barley), and Zaid (summer bridge crops: watermelon, cucumber, fodder).",
    summaryHi: "भारत की तीन प्रमुख कृषि ऋतुओं का अध्ययन: खरीफ (मानसून फसलें: धान, मक्का, कपास), रबी (शीतकालीन फसलें: गेहूँ, सरसों, चना), और जायद (ग्रीष्मकालीन फसलें: तरबूज, खीरा, चारा)।",
    keyConcepts: [
      { term: "Kharif Season (खरीफ ऋतु)", defEn: "Monsoon cropping season from June to October requiring substantial rainfall and warm conditions.", defHi: "जून से अक्टूबर तक की मानसूनी कृषि ऋतु जिसे प्रचुर जल और गर्म तापमान की आवश्यकता होती है।" },
      { term: "Rabi Season (रबी ऋतु)", defEn: "Winter cropping season from October to April requiring moderate cool weather for growth and warm sunshine for ripening.", defHi: "अक्टूबर से अप्रैल तक की शीतकालीन फसल ऋतु जिसमें वृद्धि के लिए ठंड और पकने के लिए खिली धूप चाहिए।" },
      { term: "Zaid Season (जायद ऋतु)", defEn: "Short transitional summer season between March and June specializing in fast-growing cucurbits and vegetables.", defHi: "मार्च से जून तक की छोटी ग्रीष्मकालीन ऋतु जिसमें मुख्य रूप से बेलदार फल व सब्जियाँ उगाई जाती हैं।" }
    ],
    questions: [
      {
        id: "p8-q1",
        type: "mcq",
        qEn: "Which of the following pairs correctly matches a crop with its primary agricultural season?",
        qHi: "निम्नलिखित में से कौन सा जोड़ा फसल और उसकी प्रमुख कृषि ऋतु का सही मेल है?",
        optionsEn: ["Wheat — Kharif", "Watermelon — Zaid", "Mustard — Zaid", "Cotton — Rabi"],
        optionsHi: ["गेहूँ — खरीफ", "तरबूज — जायद", "सरसों — जायद", "कपास — रबी"],
        answer: 1,
        explanationEn: "Watermelon is a classic Zaid crop grown during the short summer window between Rabi and Kharif.",
        explanationHi: "तरबूज, ककड़ी और खीरा जायद की प्रमुख ग्रीष्मकालीन फसलें हैं जो मार्च से जून के बीच तैयार होती हैं।"
      },
      {
        id: "p8-q2",
        type: "fill",
        qEn: "Wheat, barley, mustard, and gram are primary examples of ________ season crops in India.",
        qHi: "गेहूँ, जौ, सरसों और चना भारत में ________ ऋतु की प्रमुख फसलें हैं।",
        answer: "Rabi / रबी",
        hintEn: "Winter crops harvested in spring",
        hintHi: "शीतकालीन फसलें"
      },
      {
        id: "p8-q3",
        type: "thought",
        qEn: "Why is the Zaid season crucial for increasing a farmer's annual income and soil health?",
        qHi: "जायद ऋतु किसान की वार्षिक आय और मिट्टी के स्वास्थ्य को बढ़ाने के लिए क्यों महत्वपूर्ण है?",
        modelAnswerEn: "Zaid allows farmers to utilize otherwise fallow land during summer, provides immediate cash flow through quick-selling fruits and vegetables, and legume fodder crops fix nitrogen to rejuvenate soil for the upcoming Kharif.",
        modelAnswerHi: "जायद खाली पड़ी जमीन का सदुपयोग करता है, फल-सब्जियों की त्वरित बिक्री से नकद आय देता है और मूंग व चारे जैसी दलहनी फसलें मिट्टी में नाइट्रोजन जोड़कर उसे अगली खरीफ के लिए उपजाऊ बनाती हैं।"
      }
    ]
  },
  {
    page: 9,
    titleEn: "Traditional Indigenous Names Before Arabic Terms",
    titleHi: "अरबी शब्दों से पूर्व के पारंपरिक भारतीय नाम",
    theme: "Linguistic Heritage",
    summaryEn: "Reveals that before the terms Kharif and Rabi were popularized during the Mughal era, Indian texts referred to crops by indigenous calendar months: Ashadhi (sown in Ashadha, Kharif), Kartiki/Haimanta (harvested in Kartika/winter), and Vaisakhi/Chaitee (harvested in spring).",
    summaryHi: "मुगल काल में खरीफ और रबी शब्दों के प्रचलन से पूर्व भारतीय किसान फसलों को अपने पारंपरिक महीनों से जानते थे: आषाढ़ी (खरीफ), कार्तिकी/हैमंत (शरदकालीन), और चैती/वैशाखी (रबी/वसंतकालीन)।",
    keyConcepts: [
      { term: "Ashadhi (आषाढ़ी फसल)", defEn: "Ancient Indian name for monsoon crops sown in the lunar month of Ashadha (June-July).", defHi: "आषाढ़ मास में मानसूनी वर्षा के साथ बोई जाने वाली फसलों (खरीफ) का पारंपरिक नाम।" },
      { term: "Vaisakhi / Chaitee (वैशाखी / चैती फसल)", defEn: "Indigenous designation for the spring-harvested winter crops in the months of Chaitra and Vaisakha.", defHi: "चैत्र और वैशाख (मार्च-अप्रैल) में काटी जाने वाली शीतकालीन फसलों (रबी) का प्राचीन नाम।" }
    ],
    questions: [
      {
        id: "p9-q1",
        type: "mcq",
        qEn: "Before terms like Kharif and Rabi became widely used, what was the monsoon crop traditionally called in northern India?",
        qHi: "खरीफ और रबी जैसे शब्दों के लोकप्रिय होने से पूर्व उत्तरी भारत में मानसूनी फसल को पारंपरिक रूप से क्या कहा जाता था?",
        optionsEn: ["Kartiki", "Ashadhi (आषाढ़ी)", "Chaitee", "Shishira"],
        optionsHi: ["कार्तिकी", "आषाढ़ी", "चैती", "शिशिर"],
        answer: 1,
        explanationEn: "It was called Ashadhi because sowing aligned with the onset of rains in the Hindu month of Ashadha.",
        explanationHi: "इसे आषाढ़ी कहा जाता था क्योंकि इसकी बुवाई आषाढ़ के महीने में पहली मानसूनी फुहारों के साथ शुरू होती थी।"
      },
      {
        id: "p9-q2",
        type: "fill",
        qEn: "The harvest festival celebrated in Punjab in mid-April to celebrate the ripening of the winter (Rabi) harvest is called ________.",
        qHi: "पंजाब में अप्रैल के मध्य में शीतकालीन (रबी) फसल के पकने की खुशी में मनाया जाने वाला प्रमुख त्योहार ________ कहलाता है।",
        answer: "Baisakhi / Vaisakhi / बैसाखी",
        hintEn: "Spring festival of joy and dance",
        hintHi: "वसंत ऋतु का फसल उत्सव"
      },
      {
        id: "p9-q3",
        type: "thought",
        qEn: "Why is harvest time almost universally celebrated with festivals (like Pongal, Bihu, Makar Sankranti, Baisakhi) across all Indian communities?",
        qHi: "भारत के सभी समुदायों में फसल कटाई के समय को पोंगल, बीहू, मकर संक्रांति और बैसाखी जैसे त्योहारों के रूप में क्यों मनाया जाता है?",
        modelAnswerEn: "Harvest festivals mark the culmination of months of grueling labor in the fields. Reaping abundant grain brings relief from hunger, economic security, and shared gratitude to nature, the sun, rain, and livestock.",
        modelAnswerHi: "फसल कटाई महीनों के कड़े परिश्रम का सुखद परिणाम होती है। अन्न के घर आने से भुखमरी का भय समाप्त होता है, आर्थिक सुरक्षा मिलती है और प्रकृति, सूर्य, वर्षा व पशुओं के प्रति कृतज्ञता व्यक्त की जाती है।"
      }
    ]
  },
  {
    page: 10,
    titleEn: "Arthashastra & Kautilya's Principles of State Agriculture",
    titleHi: "अर्थशास्त्र एवं कौटिल्य के कृषि प्रशासन के सिद्धांत",
    theme: "Governance & Planning",
    summaryEn: "Examines Kautilya's Arthashastra (~300 BCE) which had detailed provisions for agriculture: the Sitadhyaksha (Superintendent of Agriculture), state-built irrigation reservoirs (Setubandha), accurate rainfall gauges (Aradhani), and strict punishments for damaging crops.",
    summaryHi: "कौटिल्य के अर्थशास्त्र (300 ईसा पूर्व) में कृषि प्रशासन के नियम: सीताध्यक्ष (कृषि निदेशक), राजकीय जलाशय (सेतुबंध), वर्षा मापक यंत्र (अराधनी), और फसलों को नुकसान पहुँचाने पर कड़े दंड।",
    keyConcepts: [
      { term: "Sitadhyaksha (सीताध्यक्ष)", defEn: "High-ranking official in Mauryan administration responsible for state agriculture, seed quality, and yields.", defHi: "मौर्यकालीन प्रशासन में राजकीय कृषि भूमि, उत्तम बीजों और फसल उत्पादन की निगरानी करने वाला सर्वोच्च अधिकारी।" },
      { term: "Setubandha (सेतुबंध)", defEn: "State-assisted construction of dams, dykes, and irrigation water reservoirs.", defHi: "राजकीय सहयोग से निर्मित बाँध, तटबंध और कृत्रिम सिंचाई जलाशय।" }
    ],
    questions: [
      {
        id: "p10-q1",
        type: "mcq",
        qEn: "In Kautilya's 'Arthashastra', who was the royal official responsible for managing crown agricultural lands and seeds?",
        qHi: "कौटिल्य के 'अर्थशास्त्र' में राजकीय कृषि भूमि और बीजों की देखभाल के लिए जिम्मेदार अधिकारी कौन था?",
        optionsEn: ["Samaharta", "Sitadhyaksha (सीताध्यक्ष)", "Senapati", "Purohita"],
        optionsHi: ["समाहर्ता", "सीताध्यक्ष", "सेनापति", "पुरोहित"],
        answer: 1,
        explanationEn: "The Sitadhyaksha managed cultivation on state lands, maintained seed stocks, regulated irrigation, and monitored seasonal rainfall.",
        explanationHi: "सीताध्यक्ष राजकीय खेतों में समय पर बुवाई, उन्नत बीजों के संग्रह और श्रमिकों के प्रबंधन के लिए उत्तरदायी था।"
      },
      {
        id: "p10-q2",
        type: "fill",
        qEn: "The Arthashastra records that ancient Indian kingdoms measured seasonal rainfall using cylindrical rain gauges called ________.",
        qHi: "अर्थशास्त्र के अनुसार प्राचीन भारतीय राज्यों में मौसमी वर्षा को नापने के लिए प्रयुक्त वर्षामापी पात्र को ________ कहा जाता था।",
        answer: "Aradhani / Kunda / अराधनी",
        hintEn: "Vessel used to measure rainfall depth",
        hintHi: "वर्षामापी बर्तन"
      },
      {
        id: "p10-q3",
        type: "thought",
        qEn: "What does the existence of the post of Sitadhyaksha tell us about the Mauryan Empire's economic priorities?",
        qHi: "सीताध्यक्ष के पद का होना मौर्य साम्राज्य की आर्थिक प्राथमिकताओं के बारे में क्या दर्शाता है?",
        modelAnswerEn: "It demonstrates that the state viewed agriculture not just as private work, but as the critical foundation of the kingdom's treasury, defense, public welfare, and food security that demanded scientific state support.",
        modelAnswerHi: "यह सिद्ध करता है कि मौर्य प्रशासन कृषि को केवल किसानों का निजी काम नहीं, बल्कि राज्य के खजाने, जन-कल्याण, सेना के भरण-पोषण और खाद्य सुरक्षा की अनिवार्य रीढ़ मानता था।"
      }
    ]
  },
  {
    page: 11,
    titleEn: "Soils of India: Alluvial and Black Soils",
    titleHi: "भारत की मृदा: जलोढ़ एवं काली मिट्टी",
    theme: "Soil Science",
    summaryEn: "Surveys India's primary fertile soils. Alluvial Soil (deposited by Indus, Ganga, Brahmaputra; rich in potash, humus; divided into Khadar and Bhangar) and Black Soil / Regur (volcanic lava origin, clayey, self-ploughing cracks, moisture retentive; ideal for cotton and sugarcane).",
    summaryHi: "भारत की प्रमुख उपजाऊ मिट्टियों का अध्ययन। जलोढ़ मिट्टी (सिंधु-गंगा-ब्रह्मपुत्र द्वारा निक्षेपित; खादर व बांगर में विभाजित) और काली मिट्टी / रेगुर (ज्वालामुखी लावा निर्मित; कपास व गन्ने के लिए सर्वोत्तम)।",
    keyConcepts: [
      { term: "Alluvial Soil (जलोढ़ मिट्टी)", defEn: "Fertile river-deposited soil covering northern plains and deltas, categorized into new silt (Khadar) and older alluvium (Bhangar).", defHi: "नदियों द्वारा बहाकर लाई गई अत्यंत उपजाऊ मिट्टी जो उत्तरी मैदानों में पाई जाती है; इसे खादर और बांगर में बांटा जाता है।" },
      { term: "Black Soil / Regur (काली मिट्टी / रेगुर)", defEn: "Moisture-retaining clayey soil formed from weathered Deccan trap basalt rock, world-famous for cotton cultivation.", defHi: "दक्कन के लावा पठार से निर्मित चिकनी मिट्टी जिसमें नमी सोखने की अद्भुत क्षमता होती है; कपास की खेती के लिए प्रसिद्ध।" }
    ],
    questions: [
      {
        id: "p11-q1",
        type: "mcq",
        qEn: "Which soil type is renowned for developing deep cracks during hot weather that facilitate aeration ('self-ploughing')?",
        qHi: "कौन सी मिट्टी गर्मी के दिनों में गहरी दरारें विकसित करने के लिए जानी जाती है, जिससे उसमें हवा का संचार ('स्वयं जुताई') होता है?",
        optionsEn: ["Desert sand", "Black soil (Regur)", "Laterite soil", "Mountain gravel"],
        optionsHi: ["रेगिस्तानी रेत", "काली मिट्टी (रेगुर)", "लेटराइट मिट्टी", "पर्वतीय कंकड़"],
        answer: 1,
        explanationEn: "Black soil shrinks and develops wide deep fissures upon drying, which helps in natural aeration and self-tilling.",
        explanationHi: "काली मिट्टी सूखने पर सिकुड़कर गहरी दरारें बना लेती है, जिससे हवा गहराई तक पहुँचती है। इसे प्राकृतिक स्वतः जुताई कहा जाता है।"
      },
      {
        id: "p11-q2",
        type: "fill",
        qEn: "The newly deposited, highly fertile flood-plain alluvium is called ________, while older alluvium higher up is Bhangar.",
        qHi: "बाढ़ के मैदानों में प्रतिवर्ष नई निक्षेपित होने वाली अत्यधिक उपजाऊ जलोढ़ मिट्टी को ________ कहा जाता है।",
        answer: "Khadar / खादर",
        hintEn: "New river silt",
        hintHi: "नई उपजाऊ मिट्टी"
      },
      {
        id: "p11-q3",
        type: "thought",
        qEn: "Why are the Indo-Gangetic plains the most densely populated agricultural region of India?",
        qHi: "सिंधु-गंगा के मैदानी भाग भारत के सबसे घनी आबादी वाले कृषि क्षेत्र क्यों हैं?",
        modelAnswerEn: "The deep, perpetually replenished fertile alluvial soil, flat topography, network of perennial snow-fed rivers, and abundant groundwater provide ideal conditions for multi-cropping that can feed millions.",
        modelAnswerHi: "गहरी उपजाऊ जलोढ़ मिट्टी, समतल मैदान, सदाबहार नदियों का जाल और प्रचुर भूजल यहाँ वर्ष भर कई फसलें उगाने की सुविधा देते हैं, जिससे घनी आबादी का भरण-पोषण संभव होता है।"
      }
    ]
  },
  {
    page: 12,
    titleEn: "Red, Laterite, Mountain & Desert Soils",
    titleHi: "लाल, लेटराइट, पर्वतीय एवं मरुस्थलीय मिट्टी",
    theme: "Soil Classification",
    summaryEn: "Explores specialized soils: Red soil (iron oxide diffusion, porous), Laterite soil (formed under heavy tropical leaching; bricks, cashew, coffee), Mountain/Forest soil (peaty, acidic, rich in humus), and Arid/Desert soil (sandy, saline, needs drip irrigation).",
    summaryHi: "विशिष्ट मिट्टियों का अध्ययन: लाल मिट्टी (आयरन ऑक्साइड के कारण लाल), लेटराइट मिट्टी (अत्यधिक निक्षालन से निर्मित, काजू व कॉफी के लिए उपयुक्त), पर्वतीय मिट्टी (ह्यूमस युक्त) और मरुस्थलीय मिट्टी (रेतीली व क्षारीय)।",
    keyConcepts: [
      { term: "Laterite Soil (लेटराइट मिट्टी)", defEn: "Soil rich in iron and aluminum formed by intense leaching due to heavy tropical rainfall; hardens like brick when exposed.", defHi: "भारी वर्षा वाले क्षेत्रों में निक्षालन (लीचिंग) से बनी मिट्टी जो सूखने पर ईंट जैसी कठोर हो जाती है; काजू और चाय के लिए अनुकूल।" },
      { term: "Leaching (निक्षालन)", defEn: "Process where heavy rains wash water-soluble plant nutrients down beyond the reach of roots.", defHi: "अत्यधिक वर्षा के कारण मिट्टी के ऊपरी घुलनशील पोषक तत्वों का रिसकर नीचे की परतों में चले जाने की प्रक्रिया।" }
    ],
    questions: [
      {
        id: "p12-q1",
        type: "mcq",
        qEn: "The characteristic reddish color of red soils across peninsular India is primarily due to the wide diffusion of:",
        qHi: "प्रायद्वीपीय भारत में लाल मिट्टी का लाल रंग मुख्य रूप से किस तत्व के फैलाव के कारण होता है?",
        optionsEn: ["Calcium carbonate", "Iron compounds (Ferric oxides)", "Excessive nitrogen", "Magnesium sulfate"],
        optionsHi: ["कैल्शियम कार्बोनेट", "लोहा (फेरिक ऑक्साइड यौगिक)", "अत्यधिक नाइट्रोजन", "मैग्नीशियम सल्फेट"],
        answer: 1,
        explanationEn: "Diffusion of iron in crystalline and metamorphic rocks gives red soil its tint; it looks yellow when hydrated.",
        explanationHi: "रूपांतरित और आग्नेय चट्टानों में लोहे के यौगिकों के विस्तृत फैलाव के कारण इसका रंग लाल होता है।"
      },
      {
        id: "p12-q2",
        type: "fill",
        qEn: "The soil type commonly found in Western Ghats used for tea, coffee, and cashew nuts is ________ soil.",
        qHi: "पश्चिमी घाट में पाई जाने वाली मिट्टी जो चाय, कॉफी और काजू की खेती के लिए प्रसिद्ध है, ________ मिट्टी कहलाती है।",
        answer: "Laterite / लेटराइट",
        hintEn: "Derived from Latin word for brick (Later)",
        hintHi: "ईंट जैसा कठोर बनने वाली मिट्टी"
      },
      {
        id: "p12-q3",
        type: "thought",
        qEn: "How can farmers in Rajasthan grow crops in sandy arid soil where surface water is scarce?",
        qHi: "राजस्थान के किसान रेतीली मरुस्थलीय मिट्टी में जहाँ सतही जल कम है, फसलें कैसे उगा पाते हैं?",
        modelAnswerEn: "By cultivating drought-resilient crops like pearl millet (bajra), cluster beans (guar), utilizing the Indira Gandhi Canal network, deploying water-conserving drip irrigation, and applying organic mulch to stop evaporation.",
        modelAnswerHi: "सूखा सहन करने वाली फसलों जैसे बाजरा और ग्वार की खेती करके, इंदिरा गांधी नहर के पानी का उपयोग करके, बूंद-बूंद सिंचाई (ड्रिप) अपनाकर और नमी बचाने के लिए जैविक मल्चिंग का प्रयोग करके।"
      }
    ]
  },
  {
    page: 13,
    titleEn: "Soil Profile: Horizons from Topsoil to Bedrock",
    titleHi: "मृदा परिच्छेदिका: ऊपरी मिट्टी से आधार शैल तक की परतें",
    theme: "Earth Structure",
    summaryEn: "Breaks down a vertical cross-section of soil (soil profile): Horizon O (organic leaf litter), Horizon A (Topsoil with rich dark humus and living organisms), Horizon B (Subsoil with clays and minerals), Horizon C (Weathered parent rock fragments), and Horizon R (Solid unweathered Bedrock).",
    summaryHi: "मिट्टी की विभिन्न परतों का अध्ययन: O संस्तर (जैविक कचरा), A संस्तर (ह्यूमस युक्त ऊपरी उपजाऊ मिट्टी), B संस्तर (उप-मृदा, खनिज व चिकनी मिट्टी), C संस्तर (टूटी हुई मूल चट्टान) और R संस्तर (अखंड आधार शैल)।",
    keyConcepts: [
      { term: "Soil Horizon (मृदा संस्तर)", defEn: "Distinct horizontal layer of soil characterized by different physical, chemical, and biological properties.", defHi: "मिट्टी की विशिष्ट क्षैतिज परत जिसके भौतिक, रासायनिक और जैविक गुण एक-दूसरे से भिन्न होते हैं।" },
      { term: "Humus (ह्यूमस)", defEn: "Dark, decomposed organic matter in topsoil providing essential nutrients and moisture retention capacity.", defHi: "ऊपरी मिट्टी में मौजूद गहरे रंग का सड़ा-गला जैविक पदार्थ जो पौधों को पोषक तत्व और नमी धारण क्षमता देता है।" }
    ],
    questions: [
      {
        id: "p13-q1",
        type: "mcq",
        qEn: "In which soil horizon does the majority of plant root growth, microbial life, and nutrient absorption occur?",
        qHi: "पौधों की अधिकांश जड़ों की वृद्धि, सूक्ष्मजीव जीवन और पोषक तत्वों का अवशोषण किस मृदा संस्तर में होता है?",
        optionsEn: ["Horizon R (Bedrock)", "Horizon A (Topsoil)", "Horizon C (Rock fragments)", "Deep ocean floor"],
        optionsHi: ["R संस्तर (आधार शैल)", "A संस्तर (ऊपरी मृदा / टॉपसॉइल)", "C संस्तर (चट्टानी टुकड़े)", "गहरा समुद्री तल"],
        answer: 1,
        explanationEn: "Horizon A (topsoil) contains the highest concentration of organic matter, humus, and soil organisms essential for crop roots.",
        explanationHi: "A संस्तर यानी ऊपरी मिट्टी में सबसे अधिक ह्यूमस और पोषक तत्व होते हैं जहाँ पौधों की जड़ें भोजन प्राप्त करती हैं।"
      },
      {
        id: "p13-q2",
        type: "fill",
        qEn: "The dark organic material in soil produced by the decomposition of plant and animal residues is called ________.",
        qHi: "पौधों और मृत जीवों के सड़ने से बनने वाले गहरे रंग के जैविक पदार्थ को ________ कहा जाता है।",
        answer: "Humus / ह्यूमस",
        hintEn: "Organic life-giving soil substance",
        hintHi: "मिट्टी का जैविक सार"
      },
      {
        id: "p13-q3",
        type: "thought",
        qEn: "Why does it take nature hundreds of years to build just one inch of fertile topsoil?",
        qHi: "प्रकृति को केवल एक इंच उपजाऊ ऊपरी मिट्टी बनाने में सैकड़ों वर्ष क्यों लग जाते हैं?",
        modelAnswerEn: "Soil formation requires slow mechanical weathering of hard rocks by wind, rain, and temperature changes, gradual colonization by lichens and mosses, accumulation of decomposing organic matter, and intricate chemical breakdown by microscopic organisms over centuries.",
        modelAnswerHi: "चट्टानों के टूटने, हवा-पानी द्वारा बारीक कण बनने, काई और जीवाणुओं द्वारा जैविक पदार्थों के अपघटन और जटिल रासायनिक परिवर्तनों की यह प्रक्रिया अत्यंत धीमी गति से सैकड़ों वर्षों में पूरी होती है।"
      }
    ]
  },
  {
    page: 14,
    titleEn: "Nurturing the Soil & Living Underground Ecosystem",
    titleHi: "मृदा का पोषण एवं भूमिगत जीवंत पारिस्थितिकी तंत्र",
    theme: "Soil Ecology & Health",
    summaryEn: "Healthy soil is alive: a single teaspoon contains billions of bacteria, fungi, protozoa, and earthworms ('farmer's best friend'). Explores green manuring, vermicomposting, cover crops, and warning against synthetic chemical abuse that kills soil microbiology.",
    summaryHi: "स्वस्थ मिट्टी एक जीवंत तंत्र है: एक चम्मच मिट्टी में अरबों सूक्ष्मजीव और केंचुए होते हैं। हरी खाद, केंचुआ खाद (वर्मीकम्पोस्ट), और रासायनिक उर्वरकों के अंधाधुंध उपयोग से होने वाले नुकसान की चर्चा।",
    keyConcepts: [
      { term: "Earthworm Castings (केंचुआ खाद / वर्मीकम्पोस्ट)", defEn: "Nutrient-rich, biologically active organic matter excreted by earthworms that conditions and fertilizes soil.", defHi: "केंचुओं द्वारा जैविक कचरे को पचाकर बनाया गया पोषक तत्वों से भरपूर प्राकृतिक उर्वरक जो मिट्टी की संरचना सुधारता है।" },
      { term: "Green Manuring (हरी खाद)", defEn: "Growing fast-growing legume plants (like Sunn hemp or Dhaincha) and ploughing them into soil while green to enrich nitrogen.", defHi: "सनई या ढैंचा जैसी फलीदार फसलों को उगाकर फूल आने से पहले खेत में ही जोत देना ताकि मिट्टी को प्रचुर नाइट्रोजन मिले।" }
    ],
    questions: [
      {
        id: "p14-q1",
        type: "mcq",
        qEn: "Why are earthworms universally celebrated as the 'farmer's best friend'?",
        qHi: "केंचुओं को सर्वसम्मति से 'किसान का सच्चा मित्र' क्यों माना जाता है?",
        optionsEn: ["They eat the crops at night", "They burrow channels that aerate soil, improve water infiltration, and excrete nutrient-rich vermicast", "They scare away birds", "They produce chemical pesticides"],
        optionsHi: ["वे रात में फसलों को खा जाते हैं", "वे मिट्टी में सुरंगें बनाकर हवा व पानी का संचार बढ़ाते हैं और पोषक तत्वों से भरपूर खाद छोड़ते हैं", "वे पक्षियों को डराते हैं", "वे रासायनिक दवाइयाँ बनाते हैं"],
        answer: 1,
        explanationEn: "Earthworms continuously till the soil naturally, ingest mineral and organic matter, and produce castings rich in available nitrogen, phosphorus, and potassium.",
        explanationHi: "केंचुए भूमि को पोला बनाकर उसमें हवा और पानी का आवागमन बढ़ाते हैं और उनका मल मिट्टी के लिए सर्वोत्तम जैविक खाद बनता है।"
      },
      {
        id: "p14-q2",
        type: "fill",
        qEn: "The practice of growing nitrogen-fixing plants like Dhaincha and tilling them back into the wet field is called ________ manuring.",
        qHi: "ढैंचा जैसी फलीदार फसलों को उगाकर गीले खेत में पलटकर दबाने की विधि को ________ खाद कहा जाता है।",
        answer: "Green / हरी खाद",
        hintEn: "Plant-based field fertilizer",
        hintHi: "पौधों वाली प्राकृतिक खाद"
      },
      {
        id: "p14-q3",
        type: "thought",
        qEn: "What happens to the soil's natural biology when synthetic chemical fertilizers are used excessively for many years?",
        qHi: "जब कई वर्षों तक अत्यधिक रासायनिक उर्वरकों का उपयोग किया जाता है तो मिट्टी के प्राकृतिक जीव-जगत पर क्या प्रभाव पड़ता है?",
        modelAnswerEn: "Excessive chemicals increase soil acidity/salinity, kill beneficial earthworms and mycorrhizal fungi, deplete natural organic carbon, and harden the soil structure into an infertile lifeless crust.",
        modelAnswerHi: "अत्यधिक रसायन मिट्टी को अम्लीय या क्षारीय बना देते हैं, मित्र कीटों और केंचुओं को नष्ट कर देते हैं, जैविक कार्बन खत्म हो जाता है और मिट्टी सख्त व बंजर होने लगती है।"
      }
    ]
  },
  {
    page: 15,
    titleEn: "Water: Rain-Fed vs. Irrigated Agriculture",
    titleHi: "जल: वर्षा-आधारित बनाम सिंचित कृषि",
    theme: "Hydrology & Agriculture",
    summaryEn: "Compares India's vast rain-fed agriculture (dependent on unpredictable monsoon showers, cultivating millets and pulses) with irrigated agriculture (canals, tube-wells, borewells). Discusses the alarming depletion of underground water tables.",
    summaryHi: "भारत की वर्षा-आधारित बारानी खेती (बाजरा, दालें) और सिंचित खेती (नहरें, ट्यूबवेल) की तुलना। भूजल स्तर के तेजी से गिरने की गंभीर समस्या पर प्रकाश।",
    keyConcepts: [
      { term: "Rain-fed Agriculture (वर्षा-आधारित / बारानी खेती)", defEn: "Farming where crops receive water exclusively from natural precipitation without artificial irrigation.", defHi: "ऐसी खेती जिसमें फसलों को कृत्रिम साधनों के बजाय केवल प्राकृतिक बारिश से ही पानी मिलता है।" },
      { term: "Groundwater Depletion (भूजल दोहन)", defEn: "Pumping underground aquifers faster than natural monsoon recharge, leading to falling water tables.", defHi: "वर्षा द्वारा प्राकृतिक पुनर्भरण की तुलना में जमीन के नीचे से अत्यधिक पानी खींचना जिससे जलस्तर लगातार गिरता जा रहा है।" }
    ],
    questions: [
      {
        id: "p15-q1",
        type: "mcq",
        qEn: "What is a major vulnerability faced by farmers who practice purely rain-fed agriculture?",
        qHi: "केवल वर्षा पर निर्भर खेती करने वाले किसानों के सामने सबसे बड़ा जोखिम क्या होता है?",
        optionsEn: ["Too many cold storages", "Erratic rainfall, delayed monsoons, and droughts causing crop failure", "Excess canal fees", "Lack of sunshine"],
        optionsHi: ["बहुत अधिक कोल्ड स्टोरेज होना", "अनियमित बारिश, मानसून में देरी और सूखे के कारण फसल का नष्ट होना", "अत्यधिक नहर शुल्क", "धूप की कमी"],
        answer: 1,
        explanationEn: "Without canal or well backup, a monsoon dry spell of just 2-3 weeks can decimate standing rain-fed crops.",
        explanationHi: "बिना सिंचाई के साधन के, यदि मानसून में 2-3 हफ्ते की देरी हो जाए तो खड़ी फसलें सूख जाती हैं।"
      },
      {
        id: "p15-q2",
        type: "fill",
        qEn: "The underground geological layer of permeable rock or sand that holds groundwater is called an ________.",
        qHi: "जमीन के नीचे स्थित चट्टानों या रेत की वह परत जिसमें भूजल संचित रहता है, ________ कहलाती है।",
        answer: "Aquifer / जलभृत",
        hintEn: "Underground water-bearing formation",
        hintHi: "भूजल का प्राकृतिक भंडार"
      },
      {
        id: "p15-q3",
        type: "thought",
        qEn: "Why is growing water-guzzling crops like sugarcane and paddy in dry regions with deep borewells unsustainable?",
        qHi: "कम वर्षा वाले क्षेत्रों में गहरे बोरवेल से गन्ने और धान जैसी अत्यधिक पानी चाहने वाली फसलें उगाना टिकाऊ क्यों नहीं है?",
        modelAnswerEn: "Deep borewells suck out ancient fossil water faster than annual rains can recharge. Over time, aquifers run dry, water turns saline, pumping costs skyrocket, and the region faces severe drinking water crises.",
        modelAnswerHi: "गहरे बोरवेल जमीन का सदियों पुराना पानी खींच लेते हैं जो बारिश से दोबारा नहीं भर पाता। इससे जलस्तर पाताल में चला जाता है, पानी खारा हो जाता है और भविष्य के लिए पीने के पानी का संकट खड़ा हो जाता है।"
      }
    ]
  },
  {
    page: 16,
    titleEn: "Traditional Water Harvesting Heritage",
    titleHi: "पारंपरिक जल संचयन की गौरवशाली विरासत",
    theme: "Indigenous Water Systems",
    summaryEn: "India possesses one of the world's most sophisticated traditional water harvesting cultures: Stepwells (Baolis) of Gujarat and Rajasthan, Johads (earthen check dams) revived by water warriors, and community tank systems.",
    summaryHi: "भारत में जल संचयन की अद्भुत परंपरा रही है: गुजरात और राजस्थान की सीढ़ीदार बावड़ियाँ, मिट्टी के जोहड़, और सामुदायिक तालाब जो भूजल को रिचार्ज करते थे।",
    keyConcepts: [
      { term: "Baoli / Stepwell (बावड़ी / सीढ़ीदार कुआँ)", defEn: "Architectural subterranean stone wells with steps descending to water level, combining water storage with cool communal spaces.", defHi: "पत्थर से निर्मित सीढ़ीदार कुएँ जहाँ पानी के स्तर तक जाने के लिए सीढ़ियाँ होती थीं; जल भंडारण और सामाजिक केंद्र दोनों का कार्य करते थे।" },
      { term: "Johad (जोहड़)", defEn: "Traditional crescent-shaped earthen check dam constructed across natural slopes to capture rainwater and recharge dried aquifers.", defHi: "ढलान पर मिट्टी से बनाया जाने वाला अर्धचंद्राकार कच्चा बाँध जो वर्षा जल को रोककर भूजल को पुनर्जीवित करता है।" }
    ],
    questions: [
      {
        id: "p16-q1",
        type: "mcq",
        qEn: "What is the primary function of a traditional 'Johad' built across seasonal streams in Rajasthan?",
        qHi: "राजस्थान में मौसमी नालों पर बनाए जाने वाले पारंपरिक 'जोहड़' का मुख्य कार्य क्या है?",
        optionsEn: ["To wash clothes using machines", "To harvest rainwater runoff and recharge local underground wells", "To generate hydro-electric power", "To dispose of industrial sewage"],
        optionsHi: ["मशीनों से कपड़े धोना", "वर्षा के बहते पानी को रोककर स्थानीय कुओं और भूजल को रिचार्ज करना", "पनबिजली उत्पन्न करना", "औद्योगिक कचरा बहाना"],
        answer: 1,
        explanationEn: "Johads slow down rain runoff, allowing water to percolate deeply into parched aquifers, reviving dried village wells within seasons.",
        explanationHi: "जोहड़ बारिश के पानी को रोकते हैं जिससे वह धीरे-धीरे रिसकर जमीन के अंदर जाता है और सूखे कुओं में पानी लौट आता है।"
      },
      {
        id: "p16-q2",
        type: "fill",
        qEn: "The famous architectural water structures with descending staircases found in western India are called Stepwells or ________.",
        qHi: "पश्चिमी भारत में सीढ़ियों वाले जल स्थापत्य को स्टेपवेल या ________ कहा जाता है।",
        answer: "Baolis / Baori / बावड़ी",
        hintEn: "Staircase water well",
        hintHi: "सीढ़ियों वाला कुआँ"
      },
      {
        id: "p16-q3",
        type: "thought",
        qEn: "How did traditional community-managed water structures prevent water disputes among ancient villagers?",
        qHi: "पारंपरिक सामुदायिक जल संरचनाओं ने प्राचीन काल में ग्रामीणों के बीच जल विवादों को कैसे रोका?",
        modelAnswerEn: "Water was treated as a sacred collective commons rather than private property. Village councils set strict equitable allocation rules, desilted canals together before monsoons, and prioritized drinking water for humans and cattle.",
        modelAnswerHi: "पानी को निजी संपत्ति नहीं बल्कि पवित्र साझा धरोहर माना जाता था। ग्राम सभाएं पानी वितरण के समान नियम बनाती थीं और मानसून से पहले सभी मिलकर तालाबों व नालों की सफाई करते थे।"
      }
    ]
  },
  {
    page: 17,
    titleEn: "Regional Water Systems: Kull, Kund, Ahar-Pyne, Khadin",
    titleHi: "क्षेत्रीय जल प्रणालियाँ: कुल्ह, कुंड, आहर-पाइन, खदीन",
    theme: "Regional Engineering",
    summaryEn: "Detailed look at geography-specific water engineering: Himachal's glacial canal 'Kull', Rajasthan's rooftop plaster 'Kund' and farming basin 'Khadin', Bihar's flood-diversion 'Ahar-Pyne', and Karnataka's interconnected 'Kere' cascade tanks.",
    summaryHi: "क्षेत्र-विशिष्ट जल प्रबंधन: हिमाचल की हिमनद नहरें 'कुल्ह', राजस्थान के 'कुंड' व 'खदीन', बिहार की बाढ़ प्रबंधन प्रणाली 'आहर-पाइन', और कर्नाटक के 'केरे' तालाब श्रृंखला।",
    keyConcepts: [
      { term: "Khadin (खदीन)", defEn: "Ingenious agrarian runoff water-harvesting system in Jaisalmer where an embankment traps silt and water for winter rabi crops.", defHi: "जैसलमेर की अनूठी तकनीक जहाँ ढलान पर बाँध बनाकर बारिश का पानी व उपजाऊ मिट्टी रोकी जाती है और पानी सूखने पर उसमें फसल बोई जाती है।" },
      { term: "Ahar-Pyne (आहर-पाइन)", defEn: "Traditional floodwater harvesting network in South Bihar combining diversion canals (Pynes) and retaining reservoirs (Ahars).", defHi: "दक्षिण बिहार की पारंपरिक नहर (पाइन) और जलाशय (आहर) प्रणाली जो नदी की बाढ़ के पानी को खेतों तक पहुँचाती है।" }
    ],
    questions: [
      {
        id: "p17-q1",
        type: "mcq",
        qEn: "In the desert region of Jaisalmer (Rajasthan), what is a 'Khadin' specifically used for?",
        qHi: "जैसलमेर (राजस्थान) के मरुस्थलीय क्षेत्र में 'खदीन' का उपयोग विशेष रूप से किसके लिए किया जाता है?",
        optionsEn: ["Boat racing", "Trapping rainwater on farmland so crops can be grown on the moisture-rich soil after water dries", "Melting glacier ice", "Storing petroleum"],
        optionsHi: ["नौका दौड़", "खेत में बारिश का पानी रोककर रखना ताकि पानी सूखने पर बची नमी और गाद में फसल उगाई जा सके", "ग्लेशियर पिघलाना", "पेट्रोलियम का भंडारण"],
        answer: 1,
        explanationEn: "In a Khadin, rainwater saturates the soil and deposits fertile silt. When the water drains or evaporates by winter, wheat or gram is cultivated on the residual moisture without further irrigation.",
        explanationHi: "खदीन में पानी जमा होने से मिट्टी में नमी और नई उपजाऊ गाद जम जाती है, जिससे सर्दी के मौसम में बिना अतिरिक्त सिंचाई के गेहूँ या चना उगाया जाता है।"
      },
      {
        id: "p17-q2",
        type: "fill",
        qEn: "The mountain irrigation channels that divert glacial meltwater across steep valleys in Himachal Pradesh are called ________.",
        qHi: "हिमाचल प्रदेश में ग्लेशियर के पिघलते पानी को खड़ी घाटियों में खेतों तक ले जाने वाली पहाड़ी नहरों को ________ कहा जाता है।",
        answer: "Kuhl / Kull / कुल्ह",
        hintEn: "Himalayan stream canal",
        hintHi: "पहाड़ी जलधारा"
      },
      {
        id: "p17-q3",
        type: "thought",
        qEn: "Why is local indigenous water architecture more climate-resilient than gigantic concrete mega-dams in many regions?",
        qHi: "कई क्षेत्रों में बड़े कंक्रीट बाँधों की तुलना में स्थानीय पारंपरिक जल संरचनाएं जलवायु परिवर्तन के प्रति अधिक लचीली और सुरक्षित क्यों हैं?",
        modelAnswerEn: "Indigenous systems are decentralized, built with local eco-friendly materials, have zero submergence displacement of villages, recharge hyper-local aquifers evenly, and are maintained autonomously by the villagers themselves.",
        modelAnswerHi: "पारंपरिक प्रणालियाँ विकेंद्रीकृत होती हैं, स्थानीय सामग्री से बनती हैं, इनमें गाँव नहीं डूबते, हर गाँव का भूजल समान रूप से बढ़ता है और ग्रामीण स्वयं इनकी मरम्मत आसानी से कर लेते हैं।"
      }
    ]
  },
  {
    page: 18,
    titleEn: "Modern Micro-Irrigation: Drip and Sprinkler Precision",
    titleHi: "आधुनिक सूक्ष्म सिंचाई: ड्रिप एवं स्प्रिंकलर तकनीक",
    theme: "Water Conservation Tech",
    summaryEn: "Introduces precision micro-irrigation systems. Drip irrigation delivers water drop-by-drop straight to plant roots (saving 50–70% water and preventing weeds), while sprinkler systems mimic natural rainfall on undulating terrain.",
    summaryHi: "आधुनिक सूक्ष्म सिंचाई का परिचय। टपक सिंचाई (ड्रिप) पौधों की जड़ों तक बूंद-बूंद पानी पहुँचाती है (50-70% पानी की बचत), जबकि फव्वारा (स्प्रिंकलर) प्रणाली असमान भूमि पर वर्षा की तरह सिंचाई करती है।",
    keyConcepts: [
      { term: "Drip Irrigation (ड्रिप / टपक सिंचाई)", defEn: "Perforated pipe network delivering water drop-by-drop directly to the root zone, virtually eliminating evaporation losses.", defHi: "पाइपों का वह जाल जो सीधे पौधे की जड़ में बूंद-बूंद पानी पहुँचाता है, जिससे वाष्पीकरण और पानी की बर्बादी शून्य हो जाती है।" },
      { term: "Fertigation (फर्टिगेशन)", defEn: "Injecting water-soluble fertilizers directly through the drip irrigation tubing alongside water.", defHi: "ड्रिप सिंचाई के पानी के साथ ही घुलनशील पोषक तत्वों को सीधे पौधों की जड़ों तक पहुँचाने की आधुनिक तकनीक।" }
    ],
    questions: [
      {
        id: "p18-q1",
        type: "mcq",
        qEn: "How does drip irrigation achieve up to 70% water savings compared to traditional flood irrigation?",
        qHi: "पारंपरिक बाढ़ सिंचाई (खुला पानी छोड़ने) की तुलना में ड्रिप सिंचाई से 70% तक पानी की बचत कैसे होती है?",
        optionsEn: ["By using saltwater", "By delivering water drop-by-drop directly to the roots, preventing evaporation and weed growth", "By watering crops only in winter", "By boiling the water first"],
        optionsHi: ["खारे पानी का उपयोग करके", "सीधे पौधों की जड़ों में बूंद-बूंद पानी देकर जिससे वाष्पीकरण और खरपतवार नहीं होते", "केवल सर्दियों में पानी देकर", "पानी को पहले उबालकर"],
        answer: 1,
        explanationEn: "Drip irrigation targets only the root zone at low pressure, avoiding wetting the entire soil surface or inter-row weeds.",
        explanationHi: "ड्रिप तकनीक में केवल पौधे की जड़ वाले हिस्से को ही सींचा जाता है, जिससे खुले मैदान से पानी भाप बनकर नहीं उड़ता और खरपतवार भी नहीं पनपते।"
      },
      {
        id: "p18-q2",
        type: "fill",
        qEn: "The irrigation method that sprays water into the air through pressurized nozzles simulating gentle rainfall is called ________ irrigation.",
        qHi: "दबावयुक्त नोजल के माध्यम से हवा में फुहार मारकर वर्षा जैसा प्रभाव पैदा करने वाली सिंचाई को ________ सिंचाई कहते हैं।",
        answer: "Sprinkler / स्प्रिंकलर / फव्वारा",
        hintEn: "Spray system for sandy soils",
        hintHi: "फुहारदार सिंचाई"
      },
      {
        id: "p18-q3",
        type: "thought",
        qEn: "What is 'More Crop Per Drop' and why is it essential for India's agricultural future?",
        qHi: "'प्रति बूँद अधिक फसल' (More Crop Per Drop) क्या है और यह भारत के कृषि भविष्य के लिए क्यों अनिवार्य है?",
        modelAnswerEn: "'More Crop Per Drop' means maximizing agricultural yield per unit of water consumed. As India houses 18% of world population with only 4% of freshwater, conserving every drop via micro-irrigation is vital for food and drinking water security.",
        modelAnswerHi: "'प्रति बूँद अधिक फसल' का अर्थ है पानी की एक-एक बूँद से अधिकतम उपज प्राप्त करना। भारत में विश्व की 18% आबादी है किंतु केवल 4% ताजा पानी, इसलिए सूक्ष्म सिंचाई द्वारा जल बचाना भविष्य की खाद्य सुरक्षा के लिए अनिवार्य है।"
      }
    ]
  },
  {
    page: 19,
    titleEn: "ICAR & Scientific Agricultural Research in India",
    titleHi: "आईसीएआर एवं भारत में वैज्ञानिक कृषि अनुसंधान",
    theme: "Institutions & Science",
    summaryEn: "Covers the Indian Council of Agricultural Research (ICAR), premier state agricultural universities, and grassroots Krishi Vigyan Kendras (KVKs). Explains how scientists breed drought-tolerant, pest-resistant, and climate-resilient crop varieties.",
    summaryHi: "भारतीय कृषि अनुसंधान परिषद (ICAR), कृषि विश्वविद्यालयों और कृषि विज्ञान केंद्रों (KVK) की भूमिका। सूखा-रोधी, रोग-प्रतिरोधी और जलवायु-अनुकूल बीजों का विकास।",
    keyConcepts: [
      { term: "ICAR (भारतीय कृषि अनुसंधान परिषद)", defEn: "Apex national autonomous organization coordinating agricultural research and education across India.", defHi: "भारत में कृषि अनुसंधान, शिक्षा और प्रसार गतिविधियों का समन्वय करने वाली सर्वोच्च राष्ट्रीय संस्था।" },
      { term: "Krishi Vigyan Kendra - KVK (कृषि विज्ञान केंद्र)", defEn: "District-level agricultural knowledge centers that test technologies in fields and train local farmers directly.", defHi: "जिला स्तर पर स्थित कृषि प्रसार केंद्र जो नई तकनीकों का खेतों में परीक्षण करते हैं और किसानों को प्रत्यक्ष प्रशिक्षण देते हैं।" }
    ],
    questions: [
      {
        id: "p19-q1",
        type: "mcq",
        qEn: "What is the primary role of a Krishi Vigyan Kendra (KVK) at the district level?",
        qHi: "जिला स्तर पर कृषि विज्ञान केंद्र (KVK) की प्राथमिक भूमिका क्या है?",
        optionsEn: ["Selling tractors", "Transferring agricultural science directly to farmers through field trials and hands-on training", "Collecting farm taxes", "Exporting food overseas"],
        optionsHi: ["ट्रैक्टर बेचना", "खेतों में परीक्षण और व्यावहारिक प्रशिक्षण के माध्यम से कृषि विज्ञान को सीधे किसानों तक पहुँचाना", "कृषि कर वसूलना", "विदेशों में भोजन निर्यात करना"],
        answer: 1,
        explanationEn: "KVKs act as the vital bridge between agricultural laboratory scientists and grassroots farmers, demonstrating latest varieties and techniques.",
        explanationHi: "कृषि विज्ञान केंद्र प्रयोगशाला के वैज्ञानिकों और खेत के किसानों के बीच सेतु का कार्य करते हैं, जहाँ किसान नई तकनीकें सीखते हैं।"
      },
      {
        id: "p19-q2",
        type: "fill",
        qEn: "The apex body responsible for coordinating, guiding, and managing agricultural research in India is ________.",
        qHi: "भारत में कृषि अनुसंधान और शिक्षा का समन्वय व मार्गदर्शन करने वाली सर्वोच्च संस्था ________ है।",
        answer: "ICAR / भारतीय कृषि अनुसंधान परिषद",
        hintEn: "Indian Council of Agricultural Research",
        hintHi: "आईसीएआर"
      },
      {
        id: "p19-q3",
        type: "thought",
        qEn: "How do agricultural scientists develop seeds that can withstand changing climate conditions like flash droughts?",
        qHi: "कृषि वैज्ञानिक ऐसे बीज कैसे विकसित करते हैं जो अचानक आए सूखे जैसी जलवायु चुनौतियों को सहन कर सकें?",
        modelAnswerEn: "Scientists identify resilient wild crop relatives with deep rooting traits and water-use efficiency genes, cross-breed them with high-yielding commercial varieties, and rigorously test their endurance across climate chambers and trial plots.",
        modelAnswerHi: "वैज्ञानिक फसलों की जंगली प्रजातियों से गहरी जड़ों और सूखा सहन करने वाले जीनों की पहचान करते हैं, उनका अधिक उपज देने वाली किस्मों के साथ संकरण कराते हैं और विभिन्न जलवायु परिस्थितियों में परीक्षण करके उत्तम बीज बनाते हैं।"
      }
    ]
  },
  {
    page: 20,
    titleEn: "Traditional Farming Systems: Diversity & Multi-Cropping",
    titleHi: "पारंपरिक कृषि प्रणालियाँ: विविधता एवं बहु-फसली पद्धति",
    theme: "Agro-Ecology & Biodiversity",
    summaryEn: "Highlights traditional polyculture models like Baranaja (twelve crops in the Garhwal Himalayas) and mixed cropping. Traditional systems rely on synergistic plant interactions, indigenous cow-based bio-enhancers (Jeevāmrit, Beejāmrit), and neem-based pest repellents.",
    summaryHi: "पारंपरिक जैव-विविधता मॉडल जैसे गढ़वाल का 'बारहनाजा' (एक साथ 12 फसलें)। पौधों का पारस्परिक सहयोग, देसी गाय आधारित जीवामृत/बीजामृत, और नीम आधारित प्राकृतिक कीटनाशक।",
    keyConcepts: [
      { term: "Baranaja (बारहनाजा)", defEn: "Traditional Himalayan biodiverse farming system of intercropping twelve mutualistic food and pulse crops simultaneously.", defHi: "उत्तराखंड के गढ़वाल की पारंपरिक पद्धति जहाँ एक ही खेत में 12 विभिन्न फसलें (दालें, अनाज, तिलहन) एक साथ उगाई जाती हैं।" },
      { term: "Jeevamrit (जीवामृत)", defEn: "Fermented liquid organic bio-enhancer made of fresh cow dung, urine, jaggery, pulse flour, and fertile soil to spark soil microbes.", defHi: "गोबर, गोमूत्र, गुड़, बेसन और सजीव मिट्टी से तैयार किया गया प्राकृतिक घोल जो जमीन में सूक्ष्मजीवों की संख्या तेजी से बढ़ाता है।" }
    ],
    questions: [
      {
        id: "p20-q1",
        type: "mcq",
        qEn: "In the 'Baranaja' system of Uttarakhand, what is the key ecological advantage of growing twelve mixed crops together?",
        qHi: "उत्तराखंड की 'बारहनाजा' प्रणाली में एक साथ 12 फसलें उगाने का सबसे बड़ा पारिस्थितिक लाभ क्या है?",
        optionsEn: ["Only one harvest per decade", "Total food security, resilience against climate shocks, and natural pest balancing without chemicals", "Requires 100 tractors", "Only grows flowers"],
        optionsHi: ["प्रति दशक केवल एक फसल", "संपूर्ण खाद्य सुरक्षा, मौसम की मार से सुरक्षा और रसायनों के बिना कीटों का प्राकृतिक संतुलन", "100 ट्रैक्टरों की आवश्यकता", "केवल फूल उगते हैं"],
        answer: 1,
        explanationEn: "Baranaja ensures that even if erratic weather destroys one crop (like wheat), hardy millets or pulses survive, ensuring the family never starves.",
        explanationHi: "बारहनाजा में विभिन्न प्रकार की फसलें होने से यदि सूखा किसी एक फसल को नुकसान पहुँचाए तो बाकी फसलें जीवित रहती हैं, जिससे किसान कभी भूखा नहीं रहता।"
      },
      {
        id: "p20-q2",
        type: "fill",
        qEn: "The traditional fermented bio-fertilizer made from desi cow dung, urine, jaggery, and gram flour is known as ________.",
        qHi: "देसी गाय के गोबर, गोमूत्र, गुड़ और बेसन के किण्वन से तैयार प्राकृतिक खाद को ________ कहा जाता है।",
        answer: "Jeevamrit / Jeevamrutha / जीवामृत",
        hintEn: "Nectar for soil life",
        hintHi: "मिट्टी का अमृत"
      },
      {
        id: "p20-q3",
        type: "thought",
        qEn: "How do companion plants (like planting marigolds near vegetables or pulses with cereals) naturally repel pests?",
        qHi: "सह-फसलें (जैसे सब्जियों के पास गेंदा लगाना या अनाज के साथ दालें बोना) प्राकृतिक रूप से कीटों को कैसे रोकती हैं?",
        modelAnswerEn: "Marigold roots secrete natural nematicides that kill root parasites, while its pungent smell disorients insects. Pulses cover the soil to block weeds and provide nitrogen to companion cereals, creating a resilient pest-resilient microclimate.",
        modelAnswerHi: "गेंदे की जड़ें प्राकृतिक रसायन छोड़ती हैं जो मिट्टी के हानिकारक परजीवियों को मारते हैं और उसकी तीखी गंध कीटों को भटकाती है। दालें जमीन ढककर खरपतवार रोकती हैं और मुख्य फसल को पोषण देती हैं।"
      }
    ]
  },
  {
    page: 21,
    titleEn: "Homestead Gardens & Multi-Tier Agroforestry",
    titleHi: "गृह वाटिकाएं एवं बहु-स्तरीय कृषि वानिकी",
    theme: "Food Security & Permaculture",
    summaryEn: "Explores the world-renowned multi-tier home gardens of Kerala and the North-East. Tall coconut and arecanut palms form the top canopy, pepper vines climb trunks, bananas and papaya occupy the middle tier, while ginger, turmeric, and yams thrive on the shaded forest floor.",
    summaryHi: "केरल और पूर्वोत्तर की बहु-स्तरीय गृह वाटिकाएं (होम गार्डन)। ऊँचे नारियल-सुपारी के पेड़ ऊपरी छत्र बनाते हैं, काली मिर्च के तने पर चढ़ती है, केले बीच में और नीचे अदरक, हल्दी व रतालू उगते हैं।",
    keyConcepts: [
      { term: "Multi-Tier Cropping (बहु-स्तरीय फसल प्रणाली)", defEn: "Cultivating crops of different canopy heights simultaneously on the same plot to harness sunlight at multiple vertical levels.", defHi: "एक ही भूमि पर अलग-अलग ऊँचाई वाले पौधों को इस प्रकार उगाना कि सूर्य की रोशनी का विभिन्न स्तरों पर शत-प्रतिशत उपयोग हो सके।" },
      { term: "Agroforestry (कृषि वानिकी)", defEn: "Land-use system integrating trees and shrubs with agricultural crops and livestock for greater ecological and economic output.", defHi: "कृषि भूमि पर फसलों और पशुओं के साथ-साथ आर्थिक रूप से उपयोगी पेड़ों को लगाने की समन्वित प्रणाली।" }
    ],
    questions: [
      {
        id: "p21-q1",
        type: "mcq",
        qEn: "In the multi-tier homestead gardens of Kerala, which spice crop is traditionally trained to climb up coconut and arecanut trunks?",
        qHi: "केरल की बहु-स्तरीय गृह वाटिकाओं में नारियल और सुपारी के तनों पर किस मसाले की बेल को चढ़ाया जाता है?",
        optionsEn: ["Wheat grass", "Black Pepper (काली मिर्च)", "Mustard", "Sugarcane"],
        optionsHi: ["गेहूँ की घास", "काली मिर्च", "सरसों", "गन्ना"],
        answer: 1,
        explanationEn: "Black pepper vines utilize tree trunks as natural vertical supports without harming the palm, producing valuable high-value spice in vertical space.",
        explanationHi: "काली मिर्च की बेलें नारियल और सुपारी के मजबूत तनों पर चढ़ती हैं, जिससे बिना अतिरिक्त जमीन घेरे कीमती मसाले की उपज मिलती है।"
      },
      {
        id: "p21-q2",
        type: "fill",
        qEn: "Shade-loving crops like ginger and ________ are cultivated on the bottom floor of multi-tier gardens beneath palm trees.",
        qHi: "पेड़ों की छांव में पनपने वाली फसलें जैसे अदरक और ________ बहु-स्तरीय वाटिका के सबसे निचले तल पर उगाई जाती हैं।",
        answer: "Turmeric / हल्दी",
        hintEn: "Golden yellow rhizome spice",
        hintHi: "पीली औषधीय मसाला फसल"
      },
      {
        id: "p21-q3",
        type: "thought",
        qEn: "How does a traditional kitchen garden / homestead farm provide complete nutritional security for an Indian rural household?",
        qHi: "पारंपरिक पोषण वाटिका / गृह वाटिका एक ग्रामीण परिवार को संपूर्ण पोषण सुरक्षा कैसे प्रदान करती है?",
        modelAnswerEn: "A homestead farm produces a constant supply of diverse green vegetables, vitamin-rich fruits, medicinal herbs, spices, and fresh milk/eggs, preventing malnutrition and reducing grocery expenses without chemical residues.",
        modelAnswerHi: "गृह वाटिका से पूरे वर्ष ताजी हरी सब्जियाँ, विटामिन युक्त फल, औषधीय जड़ी-बूटियाँ और मसाले मिलते हैं, जिससे परिवार को बाजार पर निर्भर रहे बिना संतुलित आहार और उत्तम स्वास्थ्य प्राप्त होता है।"
      }
    ]
  },
  {
    page: 22,
    titleEn: "Chemical Farming Consequences & Shift to Natural Agriculture",
    titleHi: "रासायनिक खेती के दुष्प्रभाव एवं प्राकृतिक खेती की ओर वापसी",
    theme: "Sustainability & Health",
    summaryEn: "Critically evaluates the long-term unintended consequences of the Green Revolution: excessive chemical fertilizers and toxic pesticide sprays, groundwater contamination, loss of soil biodiversity, and surging rural health issues (cancer trains). Emphasizes the urgency of natural organic farming.",
    summaryHi: "हरित क्रांति के दीर्घकालिक दुष्प्रभावों की समीक्षा: अत्यधिक कीटनाशकों और उर्वरकों से मिट्टी का बंजर होना, भूजल का जहरीला होना और ग्रामीण क्षेत्रों में गंभीर बीमारियाँ। प्राकृतिक और जैविक खेती अपनाने की आवश्यकता।",
    keyConcepts: [
      { term: "Biomagnification (जैव-आवर्धन)", defEn: "Increasing concentration of toxic pesticide chemicals (like DDT) in tissues of organisms at each successive level of food chain.", defHi: "खाद्य श्रृंखला के प्रत्येक उच्च स्तर पर कीटनाशकों और विषैले रसायनों की सांद्रता में निरंतर वृद्धि होना।" },
      { term: "Natural / Organic Farming (प्राकृतिक / जैविक खेती)", defEn: "Ecological farming system eliminating synthetic chemical fertilizers, toxic sprays, and GMOs in favor of nature-positive cycles.", defHi: "सिंथेटिक रसायनों और दवाओं के बिना प्राकृतिक चक्रों, जैविक खाद और देशी बीजों पर आधारित खेती।" }
    ],
    questions: [
      {
        id: "p22-q1",
        type: "mcq",
        qEn: "What dangerous phenomenon occurs when non-biodegradable pesticides enter farm soil, water bodies, and the food chain?",
        qHi: "जब गैर-बायोडिग्रेडेबल कीटनाशक मिट्टी, जलस्रोतों और खाद्य श्रृंखला में प्रवेश करते हैं तो कौन सा गंभीर संकट पैदा होता है?",
        optionsEn: ["Soil becomes gold", "Biomagnification causing toxicity and serious chronic health illnesses in humans and animals", "Clouds stop raining", "Earth turns flat"],
        optionsHi: ["मिट्टी सोना बन जाती है", "जैव-आवर्धन जिसके कारण मानव और पशुओं के शरीर में विषैले तत्व जमा होकर गंभीर बीमारियाँ पैदा करते हैं", "बादल बरसना बंद कर देते हैं", "पृथ्वी चपटी हो जाती है"],
        answer: 1,
        explanationEn: "Pesticides cannot be broken down by animal metabolism; they accumulate in fatty tissues and increase in concentration at each trophic step up to humans.",
        explanationHi: "कीटनाशक रसायन शरीर में नष्ट नहीं होते और भोजन के माध्यम से मानव व पशुओं के अंगों में जमा होकर कैंसर जैसी घातक बीमारियाँ उत्पन्न करते हैं।"
      },
      {
        id: "p22-q2",
        type: "fill",
        qEn: "The process where excessive chemical fertilizer runoff causes explosive algae blooms and suffocates fish in ponds is called ________.",
        qHi: "खेतों से बहकर तालाबों में पहुँचे रासायनिक उर्वरकों के कारण शैवाल का अत्यधिक बढ़ना और जलीय जीवों का दम घुटना ________ कहलाता है।",
        answer: "Eutrophication / सुपोषण",
        hintEn: "Nutrient pollution of water bodies",
        hintHi: "जल प्रदूषण की प्रक्रिया"
      },
      {
        id: "p22-q3",
        type: "thought",
        qEn: "Why is natural farming not a step backward into the past, but rather a forward step into sophisticated modern ecological science?",
        qHi: "प्राकृतिक खेती अतीत में पीछे लौटना नहीं, बल्कि आधुनिक पारिस्थितिक विज्ञान का एक उन्नत कदम क्यों है?",
        modelAnswerEn: "Natural farming uses advanced understanding of the soil microbiome, mycorrhizal nutrient sharing, bio-fermentation, and pest predator dynamics to produce healthy chemical-free food sustainably without destroying planet Earth.",
        modelAnswerHi: "प्राकृतिक खेती मिट्टी के सूक्ष्मजीवों, जैव-किण्वन और मित्र कीटों के गहरे वैज्ञानिक नियमों का उपयोग करती है, जिससे पर्यावरण को नष्ट किए बिना शुद्ध व पौष्टिक अन्न का उत्पादन संभव होता है।"
      }
    ]
  },
  {
    page: 23,
    titleEn: "Specialty Crops, Saffron & Sikkim Organic Success",
    titleHi: "विशिष्ट फसलें, कश्मीरी केसर एवं सिक्किम की जैविक सफलता",
    theme: "Case Studies & GI Tags",
    summaryEn: "Spotlights India's unique geographic heritage: Kashmir's precious saffron (Crocus sativus grown in Karewa soils), Darjeeling tea, Basmati rice. Celebrates Sikkim as the world's first 100% certified organic state in 2016.",
    summaryHi: "भारत की विशिष्ट भौगोलिक फसलें: कश्मीर का विश्वप्रसिद्ध केसर (करेवा मिट्टी में उगने वाला क्रोकस सैटाइवस), दार्जिलिंग चाय, बासमती चावल। 2016 में दुनिया का पहला 100% जैविक राज्य बनने वाले सिक्किम की सफलता।",
    keyConcepts: [
      { term: "Saffron / Karewa (केसर / करेवा मिट्टी)", defEn: "World's most expensive spice harvested from the crimson stigmata of Crocus sativus grown in elevated lacustrine Karewa terraces of Kashmir.", defHi: "कश्मीर की करेवा मिट्टी की सीढ़ीदार भूमि पर उगने वाले क्रोकस फूल के लाल रेशे, जो विश्व का सबसे कीमती मसाला है।" },
      { term: "Sikkim 100% Organic State (सिक्किम जैविक राज्य)", defEn: "First state in the world to completely phase out chemical fertilizers and pesticides, awarded the UN Future Policy Gold Award.", defHi: "विश्व का पहला राज्य जिसने रासायनिक खादों पर पूर्ण प्रतिबंध लगाकर अपनी पूरी खेती को 100% जैविक बनाया।" },
      { term: "Geographical Indication - GI Tag (भौगोलिक उपदर्शन)", defEn: "Certification sign used on agricultural products possessing qualities or reputation originating strictly from a specific geographical location.", defHi: "किसी विशिष्ट क्षेत्र में पैदा होने वाले अनूठे कृषि उत्पाद को मिलने वाला कानूनी अधिकार व अंतरराष्ट्रीय पहचान।" }
    ],
    questions: [
      {
        id: "p23-q1",
        type: "mcq",
        qEn: "Which Indian state achieved the global milestone of becoming the world's very first 100% certified organic state?",
        qHi: "किस भारतीय राज्य ने विश्व का पहला 100% प्रमाणित जैविक राज्य बनने की ऐतिहासिक उपलब्धि हासिल की?",
        optionsEn: ["Punjab", "Sikkim", "Maharashtra", "Gujarat"],
        optionsHi: ["पंजाब", "सिक्किम", "महाराष्ट्र", "गुजरात"],
        answer: 1,
        explanationEn: "In 2016, Sikkim successfully transformed all 75,000 hectares of agricultural land into chemical-free organic farming, winning global UN accolades.",
        explanationHi: "2016 में सिक्किम ने अपनी पूरी कृषि भूमि को रासायनिक खादों और दवाओं से मुक्त करके दुनिया का पहला पूर्ण जैविक राज्य बनने का गौरव पाया।"
      },
      {
        id: "p23-q2",
        type: "fill",
        qEn: "The delicate crimson threads of Kashmir's saffron are harvested from the stigmas of the flower scientifically named Crocus ________.",
        qHi: "कश्मीरी केसर के सुगंधित लाल रेशे क्रोकस ________ नामक फूल के स्त्रीकेसर (स्टिग्मा) से चुने जाते हैं।",
        answer: "sativus / सैटाइवस",
        hintEn: "Botanical species name of saffron",
        hintHi: "केसर का वानस्पतिक नाम"
      },
      {
        id: "p23-q3",
        type: "thought",
        qEn: "How does a Geographical Indication (GI) tag help protect traditional farmers from fake commercial imitations?",
        qHi: "भौगोलिक उपदर्शन (GI टैग) पारंपरिक किसानों को नकली उत्पादों और अनुचित प्रतिस्पर्धा से कैसे बचाता है?",
        modelAnswerEn: "A GI tag legally certifies that only produce grown in that authentic region following traditional quality standards can use the brand name (e.g., Kashmir Saffron, Darjeeling Tea), fetching premium export prices for local growers.",
        modelAnswerHi: "GI टैग कानूनी रूप से यह सुनिश्चित करता है कि केवल उसी विशेष क्षेत्र में पारंपरिक तरीके से उपजाए गए उत्पाद को ही वह नाम दिया जा सकता है, जिससे किसानों को नकली माल से सुरक्षा और बाजार में ऊँचे दाम मिलते हैं।"
      }
    ]
  },
  {
    page: 24,
    titleEn: "The Role of Government: MSP, Subsidies & Farmer Welfare",
    titleHi: "सरकार की भूमिका: एमएसपी, सब्सिडी एवं किसान कल्याण",
    theme: "Policy & Economic Support",
    summaryEn: "Analyzes public safety nets for agrarian livelihoods: Minimum Support Price (MSP) announced before sowing, subsidised seeds and power, PM-KISAN direct income transfers, and PM Fasal Bima Yojana (crop insurance against natural calamities).",
    summaryHi: "किसानों के लिए सरकारी कल्याणकारी योजनाएं: बुवाई से पहले घोषित न्यूनतम समर्थन मूल्य (MSP), बीज व बिजली सब्सिडी, पीएम-किसान सम्मान निधि (प्रत्यक्ष नकद सहायता), और फसल बीमा योजना।",
    keyConcepts: [
      { term: "Minimum Support Price - MSP (न्यूनतम समर्थन मूल्य)", defEn: "Guaranteed floor price set by the government to purchase crops from farmers if market prices crash below production cost.", defHi: "सरकार द्वारा घोषित वह न्यूनतम गारंटीकृत मूल्य जिस पर सरकारी एजेंसियां किसानों की फसल खरीदती हैं ताकि बाजार भाव गिरने पर नुकसान न हो।" },
      { term: "PM Fasal Bima Yojana (प्रधानमंत्री फसल बीमा योजना)", defEn: "Government-subsidized comprehensive crop insurance covering non-preventable natural risks from pre-sowing to post-harvest.", defHi: "बाढ़, सूखा या ओलावृष्टि जैसी प्राकृतिक आपदाओं से फसल खराब होने पर किसानों को वित्तीय क्षतिपूर्ति देने वाली बीमा योजना।" }
    ],
    questions: [
      {
        id: "p24-q1",
        type: "mcq",
        qEn: "What is the primary objective of the government announcing a Minimum Support Price (MSP) before the cropping season?",
        qHi: "फसल के मौसम से पहले सरकार द्वारा न्यूनतम समर्थन मूल्य (MSP) घोषित करने का मुख्य उद्देश्य क्या है?",
        optionsEn: ["To tax the farmers heavily", "To guarantee a price safety net so farmers don't suffer losses during sharp market crashes", "To fix the retail cost of restaurant meals", "To close APMC mandis"],
        optionsHi: ["किसानों पर भारी कर लगाना", "एक निश्चित मूल्य सुरक्षा कवच देना ताकि बाजार में कीमतें गिरने पर भी किसानों को घाटा न हो", "होटलों में खाने की कीमत तय करना", "मंडियों को बंद करना"],
        answer: 1,
        explanationEn: "MSP assures farmers that government procurement agencies will buy their harvest at a remunerative benchmark price even if private traders dump prices.",
        explanationHi: "MSP किसानों को विश्वास दिलाता है कि यदि खुले बाजार में दाम गिर भी जाएं तो भी सरकार उनकी फसल तय मूल्य पर खरीदेगी।"
      },
      {
        id: "p24-q2",
        type: "fill",
        qEn: "The scheme providing direct financial income support of Rs. 6,000 per year into farmers' bank accounts in three equal installments is PM-________.",
        qHi: "किसानों के बैंक खातों में प्रतिवर्ष 6,000 रुपये की प्रत्यक्ष वित्तीय सहायता तीन किस्तों में पहुँचाने वाली योजना पीएम-________ है।",
        answer: "KISAN / किसान",
        hintEn: "Pradhan Mantri Kisan Samman Nidhi",
        hintHi: "पीएम किसान सम्मान निधि"
      },
      {
        id: "p24-q3",
        type: "thought",
        qEn: "Why is affordable crop insurance essential for preventing small and marginal farmers from falling into debt traps after extreme weather events?",
        qHi: "चरम मौसमी आपदाओं के बाद छोटे और सीमांत किसानों को कर्ज के जाल में फँसने से बचाने के लिए किफायती फसल बीमा क्यों आवश्यक है?",
        modelAnswerEn: "Small farmers often borrow money for seeds, fertilizer, and diesel. If unseasonal hailstorms or droughts ruin the harvest, crop insurance payouts compensate their input costs, allowing them to repay loans and plant again without turning to exploitative moneylenders.",
        modelAnswerHi: "छोटे किसान खाद-बीज के लिए अक्सर कर्ज लेते हैं। यदि ओले या सूखे से फसल नष्ट हो जाए तो बीमा राशि से वे अपने नुकसान की भरपाई कर पाते हैं और साहूकारों के भारी ब्याज वाले कर्ज के जाल में फँसने से बच जाते हैं।"
      }
    ]
  },
  {
    page: 25,
    titleEn: "Post-Harvest Supply Chain, Cold Storage & e-NAM Tech",
    titleHi: "फसल उपरांत आपूर्ति श्रृंखला, कोल्ड स्टोरेज एवं ई-नाम डिजिटल मंडी",
    theme: "Logistics & Digital Markets",
    summaryEn: "Investigates food loss solutions post-harvest: solar-powered cold storage units, food processing hubs, rural metal silos, and the electronic National Agriculture Market (e-NAM) connecting local mandis digitally so farmers can auction produce to buyers nationwide.",
    summaryHi: "फसल कटाई के बाद बर्बादी रोकने के उपाय: सौर ऊर्जा संचालित कोल्ड स्टोरेज, खाद्य प्रसंस्करण, और ई-नाम (e-NAM) डिजिटल पोर्टल जिसके द्वारा किसान अपनी उपज पूरे देश के व्यापारियों को ऑनलाइन बेच सकते हैं।",
    keyConcepts: [
      { term: "e-NAM (राष्ट्रीय कृषि बाजार)", defEn: "Pan-India electronic trading portal networking physical APMC mandis to create a unified national market for agricultural commodities.", defHi: "पूरे भारत की कृषि मंडियों को ऑनलाइन जोड़ने वाला डिजिटल पोर्टल जहाँ किसान अपनी फसल की ऑनलाइन बोली लगवा सकते हैं।" },
      { term: "Cold Chain (शीत गृह श्रृंखला)", defEn: "Temperature-controlled supply chain that prevents spoilage of perishable fruits, vegetables, and dairy from farm to consumer.", defHi: "खेत से रसोई तक फल, सब्जी और दूध को खराब होने से बचाने वाली तापमान-नियंत्रित भंडारण व परिवहन व्यवस्था।" }
    ],
    questions: [
      {
        id: "p25-q1",
        type: "mcq",
        qEn: "How does the digital e-NAM (National Agriculture Market) platform empower Indian farmers?",
        qHi: "डिजिटल ई-नाम (e-NAM) पोर्टल भारतीय किसानों को किस प्रकार सशक्त बनाता है?",
        optionsEn: ["It forces them to sell only to one local middleman", "It allows farmers to showcase transparent quality assaying and sell to buyers across India online for better prices", "It bans cold storages", "It replaces crops with video games"],
        optionsHi: ["यह उन्हें केवल एक स्थानीय बिचौलिए को बेचने के लिए मजबूर करता है", "यह किसानों को गुणवत्ता परीक्षण कराकर पूरे भारत के खरीदारों को ऑनलाइन बोली के जरिए बेहतर मूल्य पर बेचने की सुविधा देता है", "यह कोल्ड स्टोरेज पर रोक लगाता है", "यह फसलों की जगह गेम देता है"],
        answer: 1,
        explanationEn: "e-NAM removes geographical barriers and breaks local trader cartels by enabling transparent nation-wide online bidding for verified produce.",
        explanationHi: "ई-नाम बिचौलियों के एकाधिकार को तोड़ता है और किसानों को पूरे देश के व्यापारियों से सीधी प्रतिस्पर्धा में उनकी उपज का सबसे अच्छा दाम दिलवाता है।"
      },
      {
        id: "p25-q2",
        type: "fill",
        qEn: "Facilities that preserve perishable crops like tomatoes, apples, and potatoes in chilled humidity-controlled chambers are called ________ storages.",
        qHi: "टमाटर, सेब और आलू जैसी जल्दी सड़ने वाली फसलों को लंबे समय तक सुरक्षित रखने वाले वातानुकूलित गोदामों को ________ स्टोरेज कहा जाता है।",
        answer: "Cold / कोल्ड / शीत",
        hintEn: "Chilled refrigeration warehouses",
        hintHi: "शीत गृह"
      },
      {
        id: "p25-q3",
        type: "thought",
        qEn: "How does value addition (such as converting tomatoes into puree or mangoes into pulp) protect farmers during seasonal bumper harvest gluts?",
        qHi: "खाद्य प्रसंस्करण और मूल्य संवर्धन (जैसे टमाटर से प्यूरी या आम से पल्प बनाना) बंपर पैदावार के समय किसानों को कौड़ियों के भाव बिकने से कैसे बचाता है?",
        modelAnswerEn: "During bumper harvests, excess market arrivals cause prices to crash to pennies per kilo. Processing crops into shelf-stable pulp, pickles, or packaged goods preserves the food, creates rural jobs, and fetches higher profits months later.",
        modelAnswerHi: "जब बहुत ज्यादा फसल आ जाती है तो मंडियों में दाम एकदम गिर जाते हैं। यदि किसान उसी समय टमाटर की प्यूरी या आम का गूदा बना लें तो वे खराब नहीं होते और बाद में अच्छे दामों पर बिकते हैं।"
      }
    ]
  },
  {
    page: 26,
    titleEn: "Climate Change Challenges & The Resurgence of Millets (Shree Anna)",
    titleHi: "जलवायु परिवर्तन की चुनौतियाँ एवं श्री अन्न (मोटे अनाज) का पुनरोद्धार",
    theme: "Climate Resilience & Nutrition",
    summaryEn: "Addresses the threats of erratic climate change: unseasonal rains, extreme heatwaves, and droughts. Celebrates the global revival of climate-resilient nutritious indigenous Millets (Shree Anna: Jowar, Bajra, Ragi, Kodo, Kutki) requiring minimal water.",
    summaryHi: "जलवायु परिवर्तन की विभीषिका: बेमौसम बारिश, अत्यधिक लू और सूखा। इस संकट में कम पानी में उगने वाले सुपरफूड 'श्री अन्न' (मोटे अनाज: ज्वार, बाजरा, रागी, कोदो, कुटकी) के महत्व और पोषण का पुनर्जागरण।",
    keyConcepts: [
      { term: "Shree Anna / Millets (श्री अन्न / मोटे अनाज)", defEn: "Hardy small-seeded cereal grasses (Ragi, Bajra, Jowar) rich in iron, calcium, and dietary fiber that thrive on poor soils with minimal rainfall.", defHi: "प्राचीन पौष्टिक अनाज (रागी, बाजरा, ज्वार) जो कम पानी और बंजर भूमि में भी भरपूर पोषण (कैल्शियम, आयरन) पैदा करते हैं।" },
      { term: "Climate-Smart Agriculture (जलवायु-अनुकूल कृषि)", defEn: "An integrated approach to managing landscapes that sustainably increases productivity and builds resilience to climate shocks.", defHi: "खेती की वह तकनीक जो बदलती जलवायु और सूखे के प्रभाव को झेलते हुए पर्यावरण को सुरक्षित रखती है।" }
    ],
    questions: [
      {
        id: "p26-q1",
        type: "mcq",
        qEn: "Why have traditional Indian millets (Shree Anna like Ragi, Jowar, and Bajra) been recognized globally as climate-smart superfoods?",
        qHi: "पारंपरिक भारतीय मोटे अनाजों (श्री अन्न जैसे रागी, ज्वार, बाजरा) को विश्व भर में जलवायु-अनुकूल सुपरफूड क्यों माना गया है?",
        optionsEn: ["They require huge amounts of standing water and chemical sprays", "They grow in arid dry soils, withstand extreme heatwaves, consume 70% less water than rice, and are packed with vitamins and minerals", "They are made in factories", "They can only be grown in snow"],
        optionsHi: ["उन्हें बहुत अधिक पानी और रासायनिक दवाइयाँ चाहिए", "वे शुष्क भूमि में उगते हैं, तेज गर्मी सहते हैं, धान से 70% कम पानी लेते हैं और कैल्शियम व आयरन से भरपूर होते हैं", "वे कारखानों में बनते हैं", "वे केवल बर्फ में उग सकते हैं"],
        answer: 1,
        explanationEn: "Millets have deep roots, C4 photosynthetic efficiency to tolerate heat, low water footprints, and offer low glycemic index nutrition against diabetes.",
        explanationHi: "मोटे अनाज बहुत कम पानी में तपती गर्मी में भी तैयार हो जाते हैं और मधुमेह व कुपोषण से लड़ने के लिए सर्वोत्तम पोषक तत्व प्रदान करते हैं।"
      },
      {
        id: "p26-q2",
        type: "fill",
        qEn: "The finger millet rich in calcium and highly beneficial for bone health and infant nutrition is called ________.",
        qHi: "कैल्शियम से भरपूर वह मोटा अनाज जो हड्डियों के विकास और बच्चों के पोषण के लिए सर्वोत्तम है, ________ (फिंगर मिलेट) कहलाता है।",
        answer: "Ragi / Mandua / रागी / मडुआ",
        hintEn: "Brown small round millet grain",
        hintHi: "दक्षिण और पहाड़ों का पौष्टिक अनाज"
      },
      {
        id: "p26-q3",
        type: "thought",
        qEn: "How does diversifying a village's fields away from monoculture rice-wheat into millets strengthen ecological and nutritional resilience?",
        qHi: "केवल गेहूँ-धान की एकल खेती छोड़कर मोटे अनाजों को शामिल करने से गाँव की पारिस्थितिक और पोषण सुरक्षा कैसे मजबूत होती है?",
        modelAnswerEn: "It conserves precious groundwater, prevents soil nutrient exhaustion, protects farmers against total crop failure if monsoons fail, and provides local children with essential dietary iron, protein, and calcium directly from their fields.",
        modelAnswerHi: "इससे भूजल की बचत होती है, जमीन की उर्वरता बनी रहती है, सूखा पड़ने पर भी फसल सुरक्षित रहती है और गाँव के बच्चों को ताजे बाजरे व रागी से भरपूर प्राकृतिक पोषण मिलता है।"
      }
    ]
  },
  {
    page: 27,
    titleEn: "Milestones of Indian Farming: Ancient Harappa to Sustainable Future",
    titleHi: "भारतीय कृषि के महत्वपूर्ण पड़ाव: प्राचीन हड़प्पा से टिकाऊ भविष्य तक",
    theme: "Synthesis & Timeline",
    summaryEn: "Synthesizes the grand evolutionary timeline of Indian agriculture: from early domestication in Mehrgarh/Lahuradewa, Harappan engineering, Vedic and Mauryan statecraft, traditional polycultures, Green Revolution boost, to the modern fusion of digital AI tech and natural organic regenerative farming.",
    summaryHi: "भारतीय कृषि के गौरवशाली इतिहास का संपूर्ण सार: मेहरगढ़/लहुरादेवा से हड़प्पा की उन्नत तकनीक, मौर्य काल का सुव्यवस्थित प्रबंधन, हरित क्रांति, और अब डिजिटल तकनीक व प्राकृतिक जैविक खेती का अद्भुत संगम।",
    keyConcepts: [
      { term: "Regenerative Farming (पुनर्योजी कृषि)", defEn: "Holistic farming philosophy focusing on topsoil regeneration, biodiversity enhancement, and natural carbon sequestration.", defHi: "खेती का वह दृष्टिकोण जो भूमि की जैविक शक्ति को बहाल करने और पर्यावरण को पुनर्जीवित करने पर केंद्रित है।" },
      { term: "Precision Agri-Tech (सटीक कृषि तकनीक)", defEn: "Using satellite imaging, soil sensor probes, drone surveillance, and AI weather apps to optimize agricultural inputs.", defHi: "ड्रोन, उपग्रह और सेंसर तकनीक का उपयोग करके केवल आवश्यकतानुसार सटीक पानी और पोषक तत्व देने की आधुनिक प्रणाली।" }
    ],
    questions: [
      {
        id: "p27-q1",
        type: "mcq",
        qEn: "What represents the ideal vision for 21st-century Indian agriculture under NEP 2026 guidelines?",
        qHi: "NEP दिशा-निर्देशों के तहत 21वीं सदी की भारतीय कृषि का आदर्श दृष्टिकोण क्या है?",
        optionsEn: ["Flooding fields with toxic chemicals", "Combining timeless indigenous ecological wisdom with modern precision technology, sustainable natural inputs, and climate resilience", "Stopping farming entirely", "Cutting down all farm trees"],
        optionsHi: ["खेतों को जहरीले रसायनों से भरना", "प्राचीन देशी पारिस्थितिक ज्ञान और आधुनिक सटीक तकनीक, प्राकृतिक खादों व जलवायु लचीलेपन का संतुलित समन्वय", "खेती पूरी तरह बंद करना", "खेतों के सारे पेड़ काट देना"],
        answer: 1,
        explanationEn: "Sustainable progress unites time-tested bio-methods (compost, millets, multi-cropping) with scientific tools (drip systems, satellite alerts, solar energy).",
        explanationHi: "टिकाऊ प्रगति वही है जहाँ सदियों पुरानी जैविक परंपराएं और आधुनिक वैज्ञानिक साधन (जैसे ड्रिप, सौर ऊर्जा और उपग्रह मौसम पूर्वानुमान) हाथ मिलाकर चलें।"
      },
      {
        id: "p27-q2",
        type: "fill",
        qEn: "The modern farming approach that restores soil health, sequesters carbon from the air into earth, and avoids synthetic inputs is called ________ agriculture.",
        qHi: "मिट्टी के स्वास्थ्य को पुनः जीवित करने और कार्बन को जमीन में संचित करने वाली पद्धति को ________ कृषि कहा जाता है।",
        answer: "Regenerative / Natural / पुनर्योजी / प्राकृतिक",
        hintEn: "Restoring living systems",
        hintHi: "जीवन बहाल करने वाली खेती"
      },
      {
        id: "p27-q3",
        type: "thought",
        qEn: "Summarize in two sentences why farming is not merely an occupation, but the true cultural identity and heartbeat of India.",
        qHi: "दो वाक्यों में संक्षेप में समझाइए कि कृषि केवल एक आजीविका नहीं, बल्कि भारत की सांस्कृतिक पहचान और धड़कन क्यों है।",
        modelAnswerEn: "Indian culture, festivals, cuisine, seasonal rhythms, family values, and spiritual reverence for Mother Earth and cattle are all born from the sacred relationship between the farmer and the soil. Every citizen's daily meal connects them inextricably to the farmer's toil in the open fields.",
        modelAnswerHi: "भारत के सारे त्योहार, ऋतुएँ, खान-पान और प्रकृति पूजा का आधार किसान और उसकी मिट्टी का पवित्र रिश्ता है। देश के हर नागरिक की थाली का भोजन सीधे खेत में पसीना बहाते अन्नदाता के परिश्रम से जुड़ा हुआ है।"
      }
    ]
  },
  {
    page: 28,
    titleEn: "Textbook Exercises, Review Activities & Action Projects",
    titleHi: "अभ्यास प्रश्न, समीक्षा गतिविधियाँ एवं प्रोजेक्ट कार्य",
    theme: "Assessment & Projects",
    summaryEn: "Features the official textbook questions, creative exploratory projects, regional crop mapping, and hands-on school farm lab activities. Students synthesize key takeaways, evaluate sustainable policies, and connect with their local farming community.",
    summaryHi: "पाठ्यपुस्तक के मुख्य अभ्यास प्रश्न, प्रायोगिक परियोजनाएं, भारत के मानचित्र पर फसलों का अंकन और स्थानीय किसानों से संवाद की गतिविधियाँ। सीखे गए ज्ञान का समग्र मूल्यांकन।",
    keyConcepts: [
      { term: "Action Research Project (क्रियात्मक अनुसंधान)", defEn: "Hands-on student inquiry investigating local farm soils, kitchen composting, or interviewing local farmers.", defHi: "विद्यार्थियों द्वारा स्थानीय खेतों की मिट्टी का परीक्षण, खाद बनाना या किसानों से साक्षात्कार कर रिपोर्ट तैयार करना।" },
      { term: "Agro-Ecological Mapping (कृषि-पारिस्थितिक मानचित्रण)", defEn: "Plotting crops, rainfall zones, and soil types on an outline map of India to understand spatial distribution.", defHi: "भारत के मानचित्र पर विभिन्न मिट्टियों, वर्षा के क्षेत्रों और प्रमुख फसलों को दर्शाना।" }
    ],
    questions: [
      {
        id: "p28-q1",
        type: "mcq",
        qEn: "Which practical step can middle-school students take at home or school to support soil health and circular agriculture?",
        qHi: "मिडिल स्कूल के विद्यार्थी अपने घर या विद्यालय में मिट्टी के स्वास्थ्य और चक्रीय कृषि को बढ़ावा देने के लिए क्या व्यावहारिक कदम उठा सकते हैं?",
        optionsEn: ["Throwing plastic bags into school gardens", "Starting a kitchen bio-waste compost pit or vermicompost bin to generate natural fertilizer", "Pouring battery acid into flowerpots", "Buying plastic flowers"],
        optionsHi: ["स्कूल के बगीचे में प्लास्टिक फेंकना", "रसोई के गीले कचरे से कम्पोस्ट या केंचुआ खाद बनाकर पौधों में डालना", "गमलों में तेजाब डालना", "प्लास्टिक के फूल खरीदना"],
        answer: 1,
        explanationEn: "Composting kitchen fruit peels and vegetable scraps turns waste into rich organic humus, preventing landfill pollution and feeding soil microbes.",
        explanationHi: "रसोई के छिलकों और गीले कचरे से बनी कम्पोस्ट खाद मिट्टी को जीवन देती है और कचरे की समस्या को प्राकृतिक समाधान में बदल देती है।"
      },
      {
        id: "p28-q2",
        type: "fill",
        qEn: "An outline map exercise marking the major areas of alluvial, black, and red soils in India is an example of ________ mapping.",
        qHi: "भारत के मानचित्र पर जलोढ़, काली और लाल मिट्टी के क्षेत्रों को प्रदर्शित करना ________ मानचित्रण कहलाता है।",
        answer: "Soil / Agro-ecological / मृदा",
        hintEn: "Earth mapping",
        hintHi: "मिट्टी का नक्शा"
      },
      {
        id: "p28-q3",
        type: "thought",
        qEn: "What question would you ask an experienced local farmer during a school interview about the changes they have observed in monsoon rainfall over the past 30 years?",
        qHi: "पिछले 30 वर्षों में मानसूनी वर्षा में आए बदलावों के बारे में आप अपने क्षेत्र के किसी अनुभवी किसान से क्या मुख्य प्रश्न पूछेंगे?",
        modelAnswerEn: "'Baba / Kisaan ji, how has the timing, intensity, and duration of the rains changed compared to when you were young, and what traditional or new seed varieties are you now choosing to protect your crops from sudden dry spells or cloudbursts?'",
        modelAnswerHi: "'किसान भाई, आपके बचपन की तुलना में अब बारिश के समय और उसके बरसने के तरीके में क्या फर्क आया है, और अचानक सूखे या मूसलाधार बारिश से बचने के लिए आप कौन से नए या पुराने बीजों को प्राथमिकता दे रहे हैं?'"
      }
    ]
  }
];

fs.writeFileSync('src/data/class7_sst_part2_ch1_workbook_data.json', JSON.stringify(workbookPages, null, 2));
console.log('Successfully written src/data/class7_sst_part2_ch1_workbook_data.json with all 28 pages!');
