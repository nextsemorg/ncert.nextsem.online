const fs = require('fs');

const workbookData = [
  {
    id: "sec-1",
    pageNum: 1,
    titleEn: "1. Framing India's Neighbourhood & The Indian Ocean",
    titleHi: "१. भारत के पड़ोस की रूपरेखा एवं हिंद महासागर",
    badge: "Pages 29–32",
    summaryEn: "Defines land vs. maritime neighbours. Emphasizes the Indian Ocean as the world's third-largest ocean carrying over 50% of global container traffic and oil transit. India sits at its crown, connecting East and West since antiquity.",
    summaryHi: "स्थलीय और समुद्री पड़ोसियों की परिभाषा। हिंद महासागर दुनिया का तीसरा सबसे बड़ा महासागर है, जिससे दुनिया का 50% से अधिक कंटेनर व्यापार और कच्चा तेल गुजरता है। भारत इसकी शीर्ष स्थिति पर स्थित है।",
    mcq: {
      qEn: "Which of the following is considered a direct MARITIME neighbour of India rather than a land-bordering one?",
      qHi: "निम्नलिखित में से किसे भारत का सीधा समुद्री पड़ोसी माना जाता है, न कि स्थलीय सीमा वाला?",
      optionsEn: ["Nepal", "Maldives", "Bhutan", "Afghanistan"],
      optionsHi: ["नेपाल", "मालदीव", "भूटान", "अफगानिस्तान"],
      ans: 1,
      expEn: "Maldives and Sri Lanka share maritime Exclusive Economic Zones (EEZ) across the Indian Ocean without sharing physical land borders.",
      expHi: "मालदीव और श्रीलंका भारत के प्रमुख समुद्री पड़ोसी हैं जो हिंद महासागर में स्थित हैं।"
    },
    fill: {
      qEn: "The Indian Ocean is the ________ largest ocean in the world, vital for global sea lines of communication.",
      qHi: "हिंद महासागर विश्व का ________ सबसे बड़ा महासागर है जो अंतरराष्ट्रीय व्यापार का प्रमुख केंद्र है।",
      ans: "third / 3rd / तीसरा",
      hintEn: "Rank among Pacific, Atlantic, etc."
    },
    thought: {
      qEn: "Why is the Indian Ocean named after India, and how does its geographic location benefit Indian trade?",
      qHi: "हिंद महासागर का नाम भारत के नाम पर क्यों पड़ा और इसकी भौगोलिक स्थिति भारतीय व्यापार को कैसे लाभ पहुँचाती है?",
      ansEn: "India possesses the longest central coastline protruding into the ocean, commanding crucial east-west maritime trade choke-points connecting Europe/Middle East to East Asia.",
      ansHi: "भारत की लंबी प्रायद्वीपीय तटरेखा हिंद महासागर के केंद्र में स्थित है, जो यूरोप और पश्चिम एशिया से पूर्वी एशिया को जोड़ने वाले व्यस्ततम समुद्री व्यापारिक मार्गों पर नियंत्रण रखती है।"
    }
  },
  {
    id: "sec-2",
    pageNum: 5,
    titleEn: "2. India & China: Ancient Silk Route & Modern Trade",
    titleHi: "२. भारत और चीन: प्राचीन रेशम मार्ग एवं आधुनिक व्यापार",
    badge: "Pages 33–34",
    summaryEn: "Chronicles spiritual and commercial interactions between the world's two oldest continuous civilizations: Indian monks (Bodhidharma, Kumarajiva) introducing Chan/Zen Buddhism to China, Chinese pilgrims (Faxian, Xuanzang) studying at Nalanda, ancient tea-horse/silk routes, and modern trillion-rupee trade.",
    summaryHi: "दो प्राचीन सभ्यताओं के ऐतिहासिक संबंध: भारतीय भिक्षुओं (बोधिसत्व, कुमारजीव) द्वारा चीन में बौद्ध धर्म का प्रचार, चीनी यात्रियों (फाह्यान, ह्वेनसांग) की नालंदा यात्रा और रेशम मार्ग के माध्यम से व्यापार।",
    mcq: {
      qEn: "Which renowned Chinese Buddhist traveler studied for many years at the ancient Nalanda University in India during King Harshavardhana's reign?",
      qHi: "राजा हर्षवर्धन के शासनकाल में किस प्रसिद्ध चीनी बौद्ध यात्री ने भारत के प्राचीन नालंदा विश्वविद्यालय में कई वर्षों तक अध्ययन किया था?",
      optionsEn: ["Marco Polo", "Xuanzang (ह्वेनसांग)", "Ibn Battuta", "Vasco da Gama"],
      optionsHi: ["मार्को पोलो", "ह्वेनसांग (Xuanzang)", "इब्न बतूता", "वास्को डि गामा"],
      ans: 1,
      expEn: "Xuanzang travelled the hazardous Silk Road to India in the 7th century CE, spending years collecting Sanskrit manuscripts at Nalanda.",
      expHi: "ह्वेनसांग ने 7वीं शताब्दी में नालंदा में रहकर बौद्ध दर्शन और संस्कृत ग्रंथों का गहन अध्ययन किया था।"
    },
    fill: {
      qEn: "The martial arts tradition of Shaolin Temple in China is traditionally attributed to the Indian monk ________.",
      qHi: "चीन के शाओलिन मंदिर की मार्शल आर्ट और ध्यान परंपरा का श्रेय भारतीय बौद्ध भिक्षु ________ को दिया जाता है।",
      ans: "Bodhidharma / बोधिधर्म",
      hintEn: "Founder of Chan/Zen meditation"
    },
    thought: {
      qEn: "What major goods did ancient India and China exchange along the Silk Road?",
      qHi: "प्राचीन काल में रेशम मार्ग के माध्यम से भारत और चीन के बीच किन मुख्य वस्तुओं का आदान-प्रदान होता था?",
      ansEn: "India exported fine cotton textiles, spices, precious stones, ivory, and Buddhist philosophy, while importing raw silk, porcelain, paper, and medicinal herbs from China.",
      ansHi: "भारत से सूती वस्त्र, मसाले, रत्न, हाथीदांत और बौद्ध दर्शन जाते थे; जबकि चीन से रेशम, चीनी मिट्टी के बर्तन, कागज और औषधियाँ आती थीं।"
    }
  },
  {
    id: "sec-3",
    pageNum: 7,
    titleEn: "3. India & Pakistan: Indus Heritage & Kartarpur Corridor",
    titleHi: "३. भारत और पाकिस्तान: सिंधु सभ्यता एवं करतारपुर गलियारा",
    badge: "Pages 35–36",
    summaryEn: "Examines shared historical roots rooted in the Harappan civilization, shared rivers (Indus Water Treaty), literature, and cuisine. Highlights the historic visa-free Kartarpur Sahib Corridor inaugurated in 2019 connecting Dera Baba Nanak in Punjab to Gurdwara Darbar Sahib where Guru Nanak spent his final 18 years.",
    summaryHi: "सिंधु घाटी सभ्यता की साझा विरासत, साझा नदियाँ और संस्कृति। 2019 में खोला गया करतारपुर साहिब गलियारा जो भारतीय श्रद्धालुओं को बिना वीजा श्री गुरु नानक देव जी की पावन तपोभूमि के दर्शन की सुविधा देता है।",
    mcq: {
      qEn: "The Kartarpur Sahib Corridor enables Indian pilgrims to visit the historic Gurdwara located across the Ravi river without needing a:",
      qHi: "करतारपुर साहिब गलियारा भारतीय तीर्थयात्रियों को रावी नदी के पार स्थित ऐतिहासिक गुरुद्वारे के दर्शन बिना किसकी आवश्यकता के करने की सुविधा देता है?",
      optionsEn: ["Passport", "Visa (वीजा)", "Ticket", "Guide"],
      optionsHi: ["पासपोर्ट", "वीजा (Visa)", "टिकट", "गाइड"],
      ans: 1,
      expEn: "The corridor allows visa-free access to Indian citizens using an Electronic Travel Authorization card.",
      expHi: "करतारपुर कॉरिडोर भारतीय तीर्थयात्रियों को बिना पाकिस्तानी वीजा के सीधे गुरुद्वारा साहिब जाने की विशेष सुविधा प्रदान करता है।"
    },
    fill: {
      qEn: "Guru Nanak Dev Ji spent the last 18 years of his earthly life farming and preaching at ________ Sahib.",
      qHi: "श्री गुरु नानक देव जी ने अपने जीवन के अंतिम 18 वर्ष खेती करते और उपदेश देते हुए ________ साहिब में व्यतीत किए थे।",
      ans: "Kartarpur / करतारपुर",
      hintEn: "Located in Narowal district"
    },
    thought: {
      qEn: "How does the Kartarpur Corridor symbolize cultural diplomacy and people-to-people connection?",
      qHi: "करतारपुर गलियारा सांस्कृतिक कूटनीति और जन-जन के आपसी जुड़ाव का प्रतीक कैसे है?",
      ansEn: "It proves that deep shared spiritual, linguistic, and historical bonds can bridge geopolitical boundaries and bring peace to millions of devotees across borders.",
      ansHi: "यह दर्शाता है कि साझा धार्मिक और सांस्कृतिक आस्था राजनीतिक सीमाओं से कहीं ऊपर है और दोनों देशों के लोगों के बीच सद्भाव का मार्ग प्रशस्त करती है।"
    }
  },
  {
    id: "sec-4",
    pageNum: 9,
    titleEn: "4. India, Bangladesh & Nepal: Sundarbans & Sacred Himalayas",
    titleHi: "४. भारत, बांग्लादेश एवं नेपाल: सुंदरबन एवं हिमालयी तीर्थ",
    badge: "Pages 37–39",
    summaryEn: "Focuses on shared natural ecosystems: the Sundarbans (world's largest delta and mangrove forest, home of Royal Bengal Tiger protecting coastlines from cyclones), joint river basins, and open-border ties with Nepal (Pashupatinath, Janakpur, Lumbini birth of Buddha).",
    summaryHi: "साझा प्राकृतिक तंत्र: सुंदरबन डेल्टा (विश्व का सबसे बड़ा मैंग्रोव वन जो चक्रवातों से तटीय सुरक्षा करता है), साझा नदियाँ, और नेपाल के साथ खुली सीमा व सांस्कृतिक संबंध (पशुपतिनाथ, जनकपुर और भगवान बुद्ध की जन्मस्थली लुम्बिनी)।",
    mcq: {
      qEn: "Why is the Sundarbans mangrove delta critical for both India and Bangladesh's ecological security?",
      qHi: "सुंदरबन मैंग्रोव डेल्टा भारत और बांग्लादेश दोनों की पारिस्थितिक सुरक्षा के लिए क्यों महत्वपूर्ण है?",
      optionsEn: ["It has silver mines", "It serves as a natural bio-shield absorbing the ferocious fury of tropical cyclones", "It blocks ships", "It freezes in winter"],
      optionsHi: ["यहाँ चाँदी की खदानें हैं", "यह उष्णकटिबंधीय चक्रवातों और समुद्री तूफानों की तीव्रता को सोखने वाली प्राकृतिक ढाल का कार्य करता है", "यह जहाजों को रोकता है", "यह सर्दियों में जम जाता है"],
      ans: 1,
      expEn: "Dense mangrove roots trap sediment, buffer tidal surges, and dissipate storm surge energy, saving coastal millions from devastation.",
      expHi: "मैंग्रोव वन तूफानी समुद्री लहरों की गति को धीमा कर देते हैं और चक्रवातों से करोड़ों तटीय निवासियों के जीवन की रक्षा करते हैं।"
    },
    fill: {
      qEn: "The famous Hindu pilgrimage temple in Kathmandu, Nepal dedicated to Lord Shiva is ________.",
      qHi: "नेपाल के काठमांडू में भगवान शिव को समर्पित विश्व प्रसिद्ध तीर्थ मंदिर ________ है।",
      ans: "Pashupatinath / पशुपतिनाथ",
      hintEn: "UNESCO World Heritage Site on Bagmati river"
    },
    thought: {
      qEn: "Why are open borders and the 1950 Treaty of Peace and Friendship unique in India-Nepal relations?",
      qHi: "भारत और नेपाल के संबंधों में खुली सीमा और 1950 की शांति व मित्रता संधि किस प्रकार अद्वितीय हैं?",
      ansEn: "Citizens of both nations can cross borders freely without passports, live, work, purchase property, and participate in social and familial life seamlessly.",
      ansHi: "दोनों देशों के नागरिक बिना पासपोर्ट-वीजा के एक-दूसरे के यहाँ आ-जा सकते हैं, काम कर सकते हैं और दोनों में रोटी-बेटी का गहरा सांस्कृतिक संबंध है।"
    }
  },
  {
    id: "sec-5",
    pageNum: 12,
    titleEn: "5. Bhutan (Drukyul): Thunder Dragon & Gross National Happiness",
    titleHi: "५. भूटान (द्रुकयुल): वज्र ड्रैगन की भूमि एवं सकल राष्ट्रीय प्रसन्नता",
    badge: "Pages 40–42",
    summaryEn: "Features Bhutan's vibrant Vajrayana Buddhist culture established by Guru Padmasambhava, the cliffside Tiger's Nest monastery (Paro Taktsang), zero-carbon environmental pledge, and the pioneering metric of Gross National Happiness (GNH) prioritizing emotional wellbeing over pure GDP.",
    summaryHi: "गुरु पद्मसंभव द्वारा स्थापित भूटान की बौद्ध परंपरा, चट्टान पर स्थित पारो तख्तसांग (टाइगर्स नेस्ट) मठ, कार्बन-नेगेटिव पर्यावरण, और केवल जीडीपी के बजाय नागरिक खुशी को मापने वाला सकल राष्ट्रीय प्रसन्नता (GNH) का दर्शन।",
    mcq: {
      qEn: "Instead of measuring national progress only by Gross Domestic Product (GDP), Bhutan famously pioneered:",
      qHi: "केवल सकल घरेलू उत्पाद (GDP) से प्रगति नापने के बजाय भूटान ने दुनिया को कौन सा नया पैमाना दिया?",
      optionsEn: ["Gross Military Power", "Gross National Happiness (GNH - सकल राष्ट्रीय प्रसन्नता)", "Gross Gold Storage", "Gross Concrete Index"],
      optionsHi: ["सकल सैन्य शक्ति", "सकल राष्ट्रीय प्रसन्नता (GNH)", "सकल स्वर्ण भंडार", "सकल कंक्रीट सूचकांक"],
      ans: 1,
      expEn: "GNH measures progress through 4 pillars: sustainable development, environmental conservation, cultural preservation, and good governance.",
      expHi: "सकल राष्ट्रीय प्रसन्नता (GNH) में नागरिकों के मानसिक स्वास्थ्य, प्रकृति संरक्षण और सुशासन को आर्थिक धन से अधिक महत्व दिया जाता है।"
    },
    fill: {
      qEn: "The native name for Bhutan used by its people is 'Drukyul', which means 'Land of the ________ Dragon'.",
      qHi: "भूटानी भाषा में भूटान को 'द्रुकयुल' कहा जाता है, जिसका अर्थ '________ ड्रैगन की भूमि' है।",
      ans: "Thunder / वज्र / मेघ",
      hintEn: "Fierce mountain storms"
    },
    thought: {
      qEn: "How do India and Bhutan benefit from mutual cooperation in clean hydroelectric power generation?",
      qHi: "स्वच्छ जलविद्युत उत्पादन में भारत और भूटान के आपसी सहयोग से दोनों देशों को क्या लाभ होता है?",
      ansEn: "India assists Bhutan in constructing run-of-the-river hydroelectric plants (Chukha, Tala, Mangdechhu); Bhutan exports surplus green power to India, earning revenue while providing clean energy to Indian industries.",
      ansHi: "भारत की तकनीकी सहायता से भूटान अपनी नदियों पर स्वच्छ पनबिजली संयंत्र बनाता है, अतिरिक्त बिजली भारत को बेचकर राजस्व कमाता है और भारत को हरित ऊर्जा मिलती है।"
    }
  },
  {
    id: "sec-6",
    pageNum: 15,
    titleEn: "6. Myanmar & Afghanistan: Gateway to ASEAN & Strategic Crossroads",
    titleHi: "६. म्यांमार एवं अफगानिस्तान: आसियान का प्रवेश द्वार एवं रणनीतिक चौराहा",
    badge: "Pages 43–45",
    summaryEn: "Examines Myanmar as India's land bridge to Southeast Asia (Kaladan Multi-Modal Project, trilateral highway), and landlocked Afghanistan's historical links (Gandhara art, Bamiyan, Kabuliwala, Salma Dam built by India, and humanitarian grain aid via Chabahar port).",
    summaryHi: "म्यांमार भारत का आसियान देशों के लिए स्थलीय प्रवेश द्वार है (कलादान मल्टी-मोडल प्रोजेक्ट)। अफगानिस्तान के साथ ऐतिहासिक रिश्ते (गांधार कला, बामियान, सलमा बाँध और चाबहार बंदरगाह के जरिए मानवीय सहायता)।",
    mcq: {
      qEn: "Which landmark infrastructure project connects India's Kolkata port to Sittwe port in Myanmar to provide transit to northeast Indian states?",
      qHi: "भारत के कोलकाता बंदरगाह को म्यांमार के सितवे बंदरगाह से जोड़कर पूर्वोत्तर राज्यों को सीधा मार्ग देने वाली परियोजना कौन सी है?",
      optionsEn: ["Suez Canal", "Kaladan Multi-Modal Transit Project", "Panama Canal", "Bosphorus Bridge"],
      optionsHi: ["स्वेज नहर", "कलादान मल्टी-मोडल ट्रांजिट परियोजना", "पनामा नहर", "बोस्फोरस ब्रिज"],
      ans: 1,
      expEn: "Kaladan connects Kolkata to Sittwe port by sea, then goes upriver and by highway into Mizoram, drastically cutting freight distance.",
      expHi: "कलादान परियोजना से पूर्वोत्तर भारत के मिजोरम राज्य को समुद्र तक एक नया वैकल्पिक और सुगम मार्ग प्राप्त होता है।"
    },
    fill: {
      qEn: "The major friendship dam built by India in Herat province of Afghanistan to provide irrigation and electricity is the ________ Dam.",
      qHi: "अफगानिस्तान के हेरात प्रांत में सिंचाई और बिजली के लिए भारत द्वारा निर्मित प्रसिद्ध मित्रता बाँध का नाम ________ बाँध है।",
      ans: "Salma / सलमा",
      hintEn: "Also known as Afghan-India Friendship Dam"
    },
    thought: {
      qEn: "Why is Myanmar considered the vital anchor of India's 'Act East' foreign policy?",
      qHi: "म्यांमार को भारत की 'एक्ट ईस्ट' विदेश नीति का सबसे महत्वपूर्ण आधार क्यों माना जाता है?",
      ansEn: "Myanmar is the only ASEAN nation sharing both a 1,600 km land border and maritime boundary with India, serving as the indispensable physical bridge connecting India to Thailand, Vietnam, and Malaysia.",
      ansHi: "म्यांमार एकमात्र आसियान देश है जिसकी भारत के साथ स्थलीय व समुद्री सीमा मिलती है, जिससे वह भारत को दक्षिण-पूर्व एशिया से जोड़ने वाला भौतिक पुल बनता है।"
    }
  },
  {
    id: "sec-7",
    pageNum: 18,
    titleEn: "7. Sri Lanka & Maldives: Island Jewels of the Indian Ocean",
    titleHi: "७. श्रीलंका एवं मालदीव: हिंद महासागर के द्वीपीय रत्न",
    badge: "Pages 46–49",
    summaryEn: "Covers spiritual links to Sri Lanka (Emperor Ashoka sending his son Mahendra and daughter Sanghamitra with the sacred Bodhi tree sapling to Anuradhapura in 3rd century BCE; Ramayana bridge), and Maldives as an archipelago of 1,192 coral atolls facing acute sea-level rise from global climate change.",
    summaryHi: "श्रीलंका के साथ आध्यात्मिक संबंध (सम्राट अशोक द्वारा 3री सदी ई.पू. में अपने पुत्र महेंद्र व पुत्री संघमित्रा को पवित्र बोधि वृक्ष की शाखा देकर भेजना; रामायण सेतु)। मालदीव के 1,192 प्रवाल द्वीप और ग्लोबल वार्मिंग से समुद्र स्तर बढ़ने का संकट।",
    mcq: {
      qEn: "Who introduced Buddhism and the sacred Bodhi tree sapling to Sri Lanka during Emperor Ashoka's reign?",
      qHi: "सम्राट अशोक के शासनकाल में श्रीलंका में बौद्ध धर्म और पवित्र बोधि वृक्ष की शाखा लेकर कौन गए थे?",
      optionsEn: ["Alexander and Porus", "Mahendra and Sanghamitra (महेंद्र एवं संघमित्रा)", "Kautilya and Chandragupta", "Harsha and Banabhatta"],
      optionsHi: ["सिकंदर और पोरस", "महेंद्र एवं संघमित्रा", "कौटिल्य और चंद्रगुप्त", "हर्ष और बाणभट्ट"],
      ans: 1,
      expEn: "Emperor Ashoka sent his royal children as peace ambassadors, planting the Bodhi tree at Anuradhapura where it thrives to this day.",
      expHi: "सम्राट अशोक के पुत्र महेंद्र और पुत्री संघमित्रा ने श्रीलंका में बौद्ध धर्म का प्रचार किया और अनुराधापुरा में बोधि वृक्ष लगाया।"
    },
    fill: {
      qEn: "The low-lying nation of Maldives is composed of 26 natural ring-shaped coral reefs called ________.",
      qHi: "मालदीव देश 26 प्राकृतिक अंगूठी के आकार की मूँगा चट्टानों से मिलकर बना है, जिन्हें ________ कहा जाता है।",
      ans: "Atolls / एटोल / प्रवाल द्वीप",
      hintEn: "Ring-shaped coral formations"
    },
    thought: {
      qEn: "Why is climate change and global sea-level rise an existential threat for the Maldives?",
      qHi: "जलवायु परिवर्तन और समुद्र का बढ़ता जलस्तर मालदीव के अस्तित्व के लिए सबसे बड़ा खतरा क्यों है?",
      ansEn: "Over 80% of Maldives' coral islands sit less than 1 meter above sea level. Even moderate sea-level rise threatens to submerge islands, erode beaches, and contaminate fresh groundwater lenses.",
      ansHi: "मालदीव के 80% से अधिक द्वीप समुद्र तल से केवल 1 मीटर ऊँचे हैं। समुद्र का थोड़ा सा भी बढ़ना पूरे द्वीपों को जलमग्न कर सकता है और पीने के मीठे पानी को खारा बना सकता है।"
    }
  },
  {
    id: "sec-8",
    pageNum: 22,
    titleEn: "8. Southeast Asia: Thailand, Malaysia & Singapore (Act East)",
    titleHi: "८. दक्षिण-पूर्व एशिया: थाईलैंड, मलेशिया एवं सिंगापुर (एक्ट ईस्ट)",
    badge: "Pages 50–55",
    summaryEn: "Surveys profound cultural footprints in Southeast Asia: Thailand's national epic 'Ramakien' (derived from Valmiki Ramayana) and Sanskrit roots in names (Ayutthaya from Ayodhya), Malaysia's vibrant Indian diaspora and Batu Caves Murugan shrine, and Singapore as a premier global maritime trade gateway where Tamil is one of four official national languages.",
    summaryHi: "दक्षिण-पूर्व एशिया में भारतीय संस्कृति के गहरे प्रभाव: थाईलैंड का राष्ट्रीय महाकाव्य 'रामाकिएन' और अयोध्या से प्रेरित अयुध्या; मलेशिया में भारतीय समुदाय और प्रसिद्ध बाटू गुफाएं; तथा सिंगापुर का विश्वस्तरीय बंदरगाह जहाँ तमिल देश की चार आधिकारिक भाषाओं में से एक है।",
    mcq: {
      qEn: "In Singapore, which Indian language holds the constitutional status of being one of the four official national languages?",
      qHi: "सिंगापुर में किस भारतीय भाषा को चार आधिकारिक राष्ट्रीय भाषाओं में से एक का संवैधानिक दर्जा प्राप्त है?",
      optionsEn: ["Hindi", "Tamil (तमिल)", "Bengali", "Sanskrit"],
      optionsHi: ["हिन्दी", "तमिल (Tamil)", "बंगाली", "संस्कृत"],
      ans: 1,
      expEn: "Singapore's 4 official languages are English, Malay, Mandarin Chinese, and Tamil, reflecting its multicultural history.",
      expHi: "सिंगापुर में अंग्रेजी, मलय, मंदारिन और तमिल को राजभाषा का सम्मान प्राप्त है।"
    },
    fill: {
      qEn: "Thailand's national epic based on the Indian Ramayana is called the ________.",
      qHi: "रामायण पर आधारित थाईलैंड का राष्ट्रीय महाकाव्य ________ कहलाता है।",
      ans: "Ramakien / रामाकिएन",
      hintEn: "Glory of Rama in Thai"
    },
    thought: {
      qEn: "What historical proof illustrates how Indian culture spread peacefully through trade and ideas to Southeast Asia without military conquest?",
      qHi: "कौन से ऐतिहासिक प्रमाण दर्शाते हैं कि दक्षिण-पूर्व एशिया में भारतीय संस्कृति सैन्य विजय के बिना केवल व्यापार और विचारों से शांतिपूर्वक फैली?",
      ansEn: "Indian merchants, scholars, and monks sailed on monsoon trade winds. Southeast Asian rulers willingly embraced Sanskrit inscriptions, Hindu-Buddhist temple architecture (Angkor Wat, Borobudur), and epics without any Indian armies ever invading the region.",
      ansHi: "भारतीय व्यापारी और भिक्षु समुद्री हवाओं के साथ व्यापार करने गए। वहाँ के राजाओं ने बिना किसी युद्ध के स्वेच्छा से संस्कृत, रामायण और वास्तुकला को अपनाया।"
    }
  },
  {
    id: "sec-9",
    pageNum: 27,
    titleEn: "9. Indonesia: Archipelago, Borobudur & Pacific Ring of Fire",
    titleHi: "९. इंडोनेशिया: द्वीप समूह, बोरोबुदुर एवं रिंग ऑफ फायर",
    badge: "Pages 56–57",
    summaryEn: "Explores the world's largest island archipelago (over 17,000 islands): the magnificent 9th-century Buddhist Borobudur temple and Hindu Prambanan complex in Java, Garuda as the national emblem, and coexistence with geological volcanic hazards along the Pacific Ring of Fire.",
    summaryHi: "17,000 से अधिक द्वीपों वाले दुनिया के सबसे बड़े द्वीप समूह का अध्ययन: जावा के 9वीं सदी के बोरोबुदुर बौद्ध मंदिर व प्रम्बानन शिव मंदिर, गरुड़ राष्ट्रीय प्रतीक, और प्रशांत महासागर के 'रिंग ऑफ फायर' के भूकंप व ज्वालामुखियों के बीच जीवन।",
    mcq: {
      qEn: "Which mythical bird from Indian tradition serves as the proud national emblem and airline name of Indonesia?",
      qHi: "भारतीय परंपरा का कौन सा पौराणिक पक्षी इंडोनेशिया का राष्ट्रीय प्रतीक और उसकी राष्ट्रीय एयरलाइन का नाम है?",
      optionsEn: ["Peacock", "Garuda (गरुड़)", "Swan", "Falcon"],
      optionsHi: ["मोर", "गरुड़ (Garuda)", "हंस", "बाज"],
      ans: 1,
      expEn: "Garuda Pancasila is the official coat of arms of Indonesia, symbolizing power, freedom, and deep ancient civilizational kinship.",
      expHi: "इंडोनेशिया का राष्ट्रीय प्रतीक 'गरुड़ पंचशीला' है, जो प्राचीन सांस्कृतिक संबंधों को दर्शाता है।"
    },
    fill: {
      qEn: "The largest Buddhist monument in the world, built in Java, Indonesia during the Sailendra dynasty, is ________.",
      qHi: "जावा, इंडोनेशिया में शैलेंद्र राजवंश के समय निर्मित विश्व का सबसे विशाल बौद्ध स्तूप स्मारक ________ है।",
      ans: "Borobudur / बोरोबुदुर",
      hintEn: "UNESCO World Heritage stepped pyramid monument"
    },
    thought: {
      qEn: "Why does Indonesia experience such frequent volcanic eruptions, earthquakes, and tsunamis?",
      qHi: "इंडोनेशिया में बार-बार ज्वालामुखी विस्फोट, भूकंप और सुनामी क्यों आते हैं?",
      ansEn: "Indonesia is situated directly on the Pacific 'Ring of Fire' where multiple tectonic plates (Indo-Australian, Eurasian, Pacific) collide, creating deep subduction trenches and hundreds of active volcanoes.",
      ansHi: "इंडोनेशिया प्रशांत महासागर के 'रिंग ऑफ फायर' पर स्थित है जहाँ कई टेक्टोनिक प्लेटें आपस में टकराती हैं, जिससे अत्यधिक भूकंप और ज्वालामुखी बनते हैं।"
    }
  },
  {
    id: "sec-10",
    pageNum: 29,
    titleEn: "10. Oman & The Arabian Gulf: The Land of Copper & Defence Ally",
    titleHi: "१०. ओमान एवं अरब की खाड़ी: तांबे की भूमि एवं रक्षा साझेदार",
    badge: "Pages 58–59",
    summaryEn: "Traces over 5,000 years of Indo-Omani ties: Indus Valley (Meluhha) merchants trading with Magan (ancient Oman) for copper ingots and frankincense, Dhow shipbuilders of Sur, and modern strategic defence partnership with India's navy in the Arabian Sea.",
    summaryHi: "भारत और ओमान के 5,000 वर्ष पुराने संबंध: सिंधु घाटी के व्यापारी प्राचीन ओमान (मगन) से तांबे की सिल्लियाँ और लोबान खरीदते थे, और वर्तमान में अरब सागर में भारत का करीबी नौसैनिक व रक्षा साझेदार।",
    mcq: {
      qEn: "In ancient Mesopotamian and Harappan trade records, Oman was famously known as 'Magan', celebrated as the land of:",
      qHi: "प्राचीन मेसोपोटामिया और हड़प्पा व्यापारिक अभिलेखों में ओमान को 'मगन' के रूप में किस धातु की भूमि कहा गया था?",
      optionsEn: ["Gold", "Copper (तांबा)", "Iron", "Platinum"],
      optionsHi: ["सोना", "तांबा (Copper)", "लोहा", "प्लैटिनम"],
      ans: 1,
      expEn: "Oman possessed abundant copper deposits; 5000-year-old copper ingots matching Omani ore composition have been found at Harappan sites.",
      expHi: "प्राचीन ओमान में उच्च कोटि का तांबा मिलता था, जिसकी सिल्लियाँ हड़प्पा के शहरों में भी पाई गई हैं।"
    },
    fill: {
      qEn: "The aromatic tree resin harvested in Oman and traded for millennia across Indian Ocean trade routes is ________.",
      qHi: "ओमान के पेड़ों से प्राप्त होने वाला सुगंधित गोंद/राल जो सदियों से पूजा और औषधियों में व्यापार होता रहा है, ________ कहलाता है।",
      ans: "Frankincense / Luban / लोबान",
      hintEn: "Precious natural incense"
    },
    thought: {
      qEn: "How does India's maritime defence partnership with Oman ensure peace in the western Indian Ocean and Gulf of Aden?",
      qHi: "ओमान के साथ भारत की नौसैनिक साझेदारी पश्चिमी हिंद महासागर और अदन की खाड़ी में सुरक्षा कैसे सुनिश्चित करती है?",
      ansEn: "Oman grants logistics and berthing access (such as at Duqm Port) to the Indian Navy, enabling continuous anti-piracy patrols, securing crude oil tankers, and protecting international shipping lanes.",
      ansHi: "ओमान के दुक्म बंदरगाह पर भारतीय नौसेना को रसद और ठहराव की सुविधा मिलती है, जिससे समुद्री डाकुओं से सुरक्षा और भारत के कच्चे तेल के जहाजों की रक्षा होती है।"
    }
  },
  {
    id: "sec-11",
    pageNum: 32,
    titleEn: "11. Textbook Review, SAGAR Doctrine & Inquiry Projects",
    titleHi: "११. अभ्यास प्रश्न, 'सागर' (SAGAR) सिद्धांत एवं प्रोजेक्ट कार्य",
    badge: "Pages 60",
    summaryEn: "Synthesizes the chapter's master takeaways: distinguishing land from maritime neighbours, evaluating India's SAGAR doctrine (Security And Growth for All in the Region), geopolitical map plotting, and classroom debate topics.",
    summaryHi: "अध्याय का समग्र सार: स्थलीय व समुद्री पड़ोसियों का वर्गीकरण, भारत का 'सागर' (SAGAR - क्षेत्र में सभी की सुरक्षा और विकास) सिद्धांत, और मानचित्र आधारित परियोजनाएं।",
    mcq: {
      qEn: "What is the primary message of India's vision of 'SAGAR' in the Indian Ocean region?",
      qHi: "हिंद महासागर क्षेत्र में भारत के 'सागर' (SAGAR) दृष्टिकोण का मुख्य संदेश क्या है?",
      optionsEn: ["Conquering foreign islands", "Security And Growth for All in the Region through cooperative partnership", "Stopping all commercial fishing", "Building a wall across the ocean"],
      optionsHi: ["विदेशी द्वीपों को जीतना", "सहयोगात्मक साझेदारी द्वारा क्षेत्र में सभी की सुरक्षा और समग्र विकास (Security And Growth for All in the Region)", "व्यापारिक मछली पकड़ने पर रोक", "समुद्र में दीवार बनाना"],
      ans: 1,
      expEn: "SAGAR emphasizes mutual respect, open seas, humanitarian disaster assistance, and collaborative economic growth for all Indian Ocean littoral states.",
      expHi: "सागर सिद्धांत का उद्देश्य सभी पड़ोसी देशों के साथ मिलकर समुद्री सुरक्षा, आपदा राहत और आर्थिक समृद्धि को बढ़ावा देना है।"
    },
    fill: {
      qEn: "The famous Sanskrit philosophical phrase 'Vasudhaiva Kutumbakam' translates to 'The World is One ________'.",
      qHi: "प्रसिद्ध संस्कृत सूक्ति 'वसुधैव कुटुम्बकम्' का अर्थ है 'संपूर्ण विश्व एक ________ है'।",
      ans: "Family / परिवार",
      hintEn: "Ancient Indian universal outlook"
    },
    thought: {
      qEn: "If you were appointed a student cultural ambassador, what project would you propose to build closer friendships between school students in India and her neighbours?",
      qHi: "यदि आपको एक छात्र सांस्कृतिक दूत बनाया जाए, तो भारत और उसके पड़ोसियों के स्कूली बच्चों के बीच मित्रता बढ़ाने के लिए आप क्या प्रस्ताव देंगे?",
      ansEn: "A digital youth cultural exchange festival featuring joint online storytelling, regional folk music and dance exchanges, collaborative environmental climate-action clubs, and shared student science fairs across borders.",
      ansHi: "एक साझा डिजिटल सांस्कृतिक उत्सव जिसमें दोनों देशों के बच्चे लोककथाओं, संगीत, चित्रकला, जलवायु संरक्षण और विज्ञान प्रोजेक्ट्स पर मिलकर काम करें।"
    }
  }
];

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>Class 7 SST Part 2 Ch 2: India and Her Neighbours — Complete In-Situ PDF Split-Studio & Workbook (Bilingual)</title>
  <meta name="description" content="NCERT Class 7 Social Science Exploring Society Part 2 Chapter 2: India and Her Neighbours (भारत और उसके पड़ोसी) — In-Situ PDF Split Screen Studio with live embedded textbook on the left and interactive bilingual workbook on the right.">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌏</text></svg>">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />

  <style>
    :root {
      --bg-primary: #06111e;
      --bg-surface: #0b1a2d;
      --bg-card: #10243d;
      --bg-card-hover: #162f4e;
      --border-color: rgba(56, 189, 248, 0.2);
      --border-glow: rgba(56, 189, 248, 0.45);
      --text-main: #f0f9ff;
      --text-muted: #bae6fd;
      --text-dim: #7dd3fc;
      --accent-blue: #0284c7;
      --accent-sky: #38bdf8;
      --accent-cyan: #06b6d4;
      --accent-emerald: #10b981;
      --accent-gold: #f59e0b;
      --accent-red: #ef4444;
      --shadow-sm: 0 4px 12px rgba(0,0,0,0.3);
      --shadow-glow: 0 0 25px rgba(56, 189, 248, 0.2);
    }

    [data-theme="light"] {
      --bg-primary: #f0f9ff;
      --bg-surface: #ffffff;
      --bg-card: #e0f2fe;
      --bg-card-hover: #bae6fd;
      --border-color: rgba(2, 132, 199, 0.2);
      --border-glow: rgba(2, 132, 199, 0.45);
      --text-main: #0c4a6e;
      --text-muted: #0369a1;
      --text-dim: #0284c7;
      --shadow-sm: 0 2px 8px rgba(12, 74, 110, 0.1);
      --shadow-glow: 0 0 20px rgba(2, 132, 199, 0.15);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', -apple-system, sans-serif;
      background-color: var(--bg-primary);
      color: var(--text-main);
      height: 100vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* Top Sticky Header */
    .top-header {
      height: 56px;
      flex-shrink: 0;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      padding: 0 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      z-index: 100;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }

    .brand-icon {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4);
    }

    .brand-titles {
      display: flex;
      flex-direction: column;
    }

    .brand-h1 {
      font-size: 0.95rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.2;
    }

    .brand-sub {
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--accent-sky);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .header-ctrls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-tool {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      color: var(--text-main);
      padding: 6px 12px;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .btn-tool:hover {
      background: var(--bg-card-hover);
      border-color: var(--accent-sky);
    }

    /* Main Split Screen Workspace */
    .split-workspace {
      flex: 1;
      display: flex;
      height: calc(100vh - 56px);
      overflow: hidden;
      position: relative;
    }

    /* Left Pane: PDF Viewer */
    .pdf-pane {
      flex: 1;
      height: 100%;
      background: #1e293b;
      display: flex;
      flex-direction: column;
      border-right: 2px solid var(--border-color);
      position: relative;
    }

    .pdf-pane iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: #1e293b;
    }

    .pdf-bar {
      height: 40px;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      padding: 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 700;
    }

    .pdf-page-jumpers {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* Right Pane: Interactive Workbook */
    .workbook-pane {
      width: 520px;
      flex-shrink: 0;
      height: 100%;
      background: var(--bg-primary);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    @media (max-width: 900px) {
      .split-workspace {
        flex-direction: column;
      }
      .pdf-pane {
        height: 45vh;
        border-right: none;
        border-bottom: 2px solid var(--border-color);
      }
      .workbook-pane {
        width: 100%;
        height: 55vh;
      }
    }

    /* Workbook Inner Header */
    .workbook-header {
      padding: 12px 16px;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }

    .wb-title {
      font-size: 0.95rem;
      font-weight: 800;
      color: var(--text-main);
    }

    .wb-subtitle {
      font-size: 0.74rem;
      color: var(--accent-sky);
    }

    /* Section Navigation Scroller */
    .sections-nav-bar {
      padding: 8px 12px;
      background: var(--bg-card);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      gap: 6px;
      overflow-x: auto;
      flex-shrink: 0;
      scrollbar-width: thin;
    }

    .sec-tab-btn {
      padding: 5px 12px;
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 9999px;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--text-muted);
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
    }

    .sec-tab-btn:hover {
      color: var(--text-main);
      border-color: var(--accent-sky);
    }

    .sec-tab-btn.active {
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border-color: #38bdf8;
      box-shadow: 0 2px 8px rgba(2, 132, 199, 0.4);
    }

    /* Scrollable Workbook Content */
    .workbook-content-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      scroll-behavior: smooth;
    }

    /* Workbook Section Card */
    .wb-card {
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: 14px;
      padding: 16px;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 12px;
      scroll-margin-top: 10px;
      transition: all 0.25s ease;
    }

    .wb-card:hover {
      border-color: var(--border-glow);
    }

    .wb-card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }

    .wb-card-title-en {
      font-size: 1.05rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.3;
    }

    .wb-card-title-hi {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--accent-sky);
      line-height: 1.3;
    }

    .wb-badge {
      background: rgba(56, 189, 248, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: var(--accent-sky);
      font-size: 0.72rem;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 6px;
      white-space: nowrap;
    }

    .btn-sync-pdf {
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.35);
      color: #34d399;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.74rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }

    .btn-sync-pdf:hover {
      background: rgba(16, 185, 129, 0.25);
    }

    .wb-summary-box {
      background: var(--bg-card);
      border-left: 3px solid var(--accent-sky);
      padding: 10px 12px;
      border-radius: 0 8px 8px 0;
      font-size: 0.85rem;
    }

    .wb-summary-en {
      color: var(--text-main);
      margin-bottom: 4px;
    }

    .wb-summary-hi {
      color: var(--text-muted);
      font-size: 0.82rem;
    }

    /* Question Item Inside Section */
    .q-box {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .q-tag {
      font-size: 0.68rem;
      font-weight: 800;
      padding: 2px 6px;
      border-radius: 4px;
      align-self: flex-start;
      text-transform: uppercase;
    }

    .tag-mcq { background: rgba(56, 189, 248, 0.2); color: #38bdf8; }
    .tag-fill { background: rgba(245, 158, 11, 0.2); color: #f59e0b; }
    .tag-thought { background: rgba(168, 85, 247, 0.2); color: #c084fc; }

    .q-label-en {
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--text-main);
    }

    .q-label-hi {
      font-size: 0.82rem;
      color: var(--text-dim);
    }

    /* MCQ Grid */
    .mcq-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 6px;
      margin-top: 4px;
    }

    .btn-mcq-opt {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 8px 10px;
      text-align: left;
      font-size: 0.82rem;
      color: var(--text-main);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 2px;
      transition: all 0.2s ease;
    }

    .btn-mcq-opt:hover {
      background: var(--bg-card-hover);
      border-color: var(--accent-sky);
    }

    .btn-mcq-opt.correct {
      background: rgba(16, 185, 129, 0.2) !important;
      border-color: #10b981 !important;
      color: #34d399 !important;
    }

    .btn-mcq-opt.wrong {
      background: rgba(239, 68, 68, 0.2) !important;
      border-color: #ef4444 !important;
      color: #fca5a5 !important;
    }

    .mcq-exp {
      margin-top: 6px;
      padding: 8px 10px;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.3);
      border-radius: 6px;
      font-size: 0.78rem;
      display: none;
    }

    .mcq-exp.show { display: block; }

    /* Fill in Blank */
    .fill-row {
      display: flex;
      gap: 6px;
      margin-top: 4px;
    }

    .fill-inp {
      flex: 1;
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 6px 10px;
      color: var(--text-main);
      font-size: 0.82rem;
      outline: none;
    }

    .fill-inp:focus {
      border-color: var(--accent-sky);
    }

    .btn-check {
      background: var(--accent-blue);
      color: #ffffff;
      border: none;
      border-radius: 6px;
      padding: 6px 12px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }

    .fill-feedback {
      font-size: 0.8rem;
      font-weight: 700;
      margin-top: 4px;
      display: none;
    }

    .fill-feedback.show { display: block; }

    /* Thought Accordion */
    .btn-toggle-thought {
      background: transparent;
      border: 1px dashed var(--border-color);
      color: var(--accent-sky);
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .thought-body {
      padding: 8px 10px;
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      font-size: 0.8rem;
      display: none;
      margin-top: 4px;
    }

    .thought-body.show { display: block; }
  </style>
</head>
<body data-theme="dark">

  <!-- Top Navigation Header -->
  <header class="top-header">
    <a href="/?class=7" class="brand-group">
      <div class="brand-icon">🌏</div>
      <div class="brand-titles">
        <span class="brand-h1">StudyGuide In-Situ PDF Studio</span>
        <span class="brand-sub">NCERT Class 7 SST • Part 2 Ch 2</span>
      </div>
    </a>

    <div class="header-ctrls">
      <button class="btn-tool" onclick="toggleTheme()" title="Toggle Theme">
        <span class="material-symbols-outlined" style="font-size:16px;">dark_mode</span>
        <span id="theme-text">Light Mode</span>
      </button>
      <button class="btn-tool" onclick="window.print()" title="Print Workbook Sheet">
        <span class="material-symbols-outlined" style="font-size:16px;">print</span>
        <span>Print Sheet</span>
      </button>
      <a href="/gees202.pdf" target="_blank" class="btn-tool" style="background:rgba(2,132,199,0.25); border-color:#38bdf8;">
        <span class="material-symbols-outlined" style="font-size:16px;">open_in_new</span>
        <span>Open Raw PDF</span>
      </a>
    </div>
  </header>

  <!-- Workspace: PDF on Left, Workbook on Right -->
  <div class="split-workspace">

    <!-- Left Pane: Native PDF Stream -->
    <div class="pdf-pane">
      <div class="pdf-bar">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="material-symbols-outlined" style="color:var(--accent-sky); font-size:18px;">picture_as_pdf</span>
          <span>NCERT Textbook PDF: 2 – India and Her Neighbours (gees202.pdf)</span>
        </div>
        <div class="pdf-page-jumpers">
          <span style="font-size:0.75rem; color:var(--text-muted);">Quick Jump:</span>
          <button class="btn-tool" style="padding:2px 8px; font-size:0.72rem;" onclick="jumpPdfPage(1)">P.29</button>
          <button class="btn-tool" style="padding:2px 8px; font-size:0.72rem;" onclick="jumpPdfPage(5)">P.33</button>
          <button class="btn-tool" style="padding:2px 8px; font-size:0.72rem;" onclick="jumpPdfPage(7)">P.35</button>
          <button class="btn-tool" style="padding:2px 8px; font-size:0.72rem;" onclick="jumpPdfPage(12)">P.40</button>
          <button class="btn-tool" style="padding:2px 8px; font-size:0.72rem;" onclick="jumpPdfPage(18)">P.46</button>
          <button class="btn-tool" style="padding:2px 8px; font-size:0.72rem;" onclick="jumpPdfPage(32)">P.60</button>
        </div>
      </div>
      <iframe id="pdf-frame" src="/gees202.pdf#page=1&view=FitH" title="NCERT Class 7 SST Part 2 Chapter 2 PDF"></iframe>
    </div>

    <!-- Right Pane: Interactive Workbook on the PDF itself -->
    <div class="workbook-pane">
      <div class="workbook-header">
        <div>
          <div class="wb-title">Interactive Chapter Workbook &amp; Notes</div>
          <div class="wb-subtitle">Aligned Page-by-Page with Left PDF • Bilingual (EN / हिन्दी)</div>
        </div>
        <span class="wb-badge" style="background:#10b981; color:#fff; border:none;">11 Modules</span>
      </div>

      <!-- Module Navigation Pills -->
      <div class="sections-nav-bar" id="sec-nav-pills">
        <!-- Injected via JS -->
      </div>

      <!-- Scrollable Workbook Items -->
      <div class="workbook-content-scroll" id="workbook-content">
        <!-- Injected via JS -->
      </div>
    </div>

  </div>

  <script>
    const data = ${JSON.stringify(workbookData)};

    function renderNav() {
      const bar = document.getElementById('sec-nav-pills');
      bar.innerHTML = '';
      data.forEach((s, idx) => {
        const btn = document.createElement('button');
        btn.className = 'sec-tab-btn' + (idx === 0 ? ' active' : '');
        btn.id = 'tab-' + s.id;
        btn.innerText = s.titleEn.split(':')[0].replace(/\\d+\\.\\s*/, '');
        btn.onclick = () => {
          document.querySelectorAll('.sec-tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const target = document.getElementById(s.id);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
          jumpPdfPage(s.pageNum);
        };
        bar.appendChild(btn);
      });
    }

    function renderCards() {
      const container = document.getElementById('workbook-content');
      container.innerHTML = '';

      data.forEach(s => {
        const card = document.createElement('div');
        card.className = 'wb-card';
        card.id = s.id;

        card.innerHTML = \`
          <div class="wb-card-head">
            <div>
              <div class="wb-card-title-en">\${s.titleEn}</div>
              <div class="wb-card-title-hi">\${s.titleHi}</div>
              <button class="btn-sync-pdf" onclick="jumpPdfPage(\${s.pageNum})">
                <span class="material-symbols-outlined" style="font-size:14px;">sync</span>
                Sync PDF to Page \${s.pageNum + 28}
              </button>
            </div>
            <span class="wb-badge">\${s.badge}</span>
          </div>

          <div class="wb-summary-box">
            <div class="wb-summary-en">\${s.summaryEn}</div>
            <div class="wb-summary-hi">\${s.summaryHi}</div>
          </div>

          <!-- MCQ -->
          <div class="q-box">
            <span class="q-tag tag-mcq">Concept Check MCQ</span>
            <div class="q-label-en">\${s.mcq.qEn}</div>
            <div class="q-label-hi">\${s.mcq.qHi}</div>
            <div class="mcq-grid">
              \${s.mcq.optionsEn.map((opt, i) => \`
                <button class="btn-mcq-opt" onclick="checkMcq('\${s.id}', \${i}, \${s.mcq.ans})">
                  <strong>\${String.fromCharCode(65 + i)}. \${opt}</strong>
                  <span style="opacity:0.85; font-size:0.76rem;">\${s.mcq.optionsHi[i]}</span>
                </button>
              \`).join('')}
            </div>
            <div class="mcq-exp" id="exp-\${s.id}">
              <strong>Answer:</strong> \${s.mcq.optionsEn[s.mcq.ans]}<br>
              <div>\${s.mcq.expEn}</div>
              <div style="opacity:0.85; margin-top:2px;">\${s.mcq.expHi}</div>
            </div>
          </div>

          <!-- Fill in Blank -->
          <div class="q-box">
            <span class="q-tag tag-fill">Fill in the Blank</span>
            <div class="q-label-en">\${s.fill.qEn}</div>
            <div class="q-label-hi">\${s.fill.qHi}</div>
            <div class="fill-row">
              <input type="text" class="fill-inp" id="fill-inp-\${s.id}" placeholder="Type answer / उत्तर लिखें...">
              <button class="btn-check" onclick="checkFill('\${s.id}', '\${s.fill.ans.replace(/'/g, "\\\\'")}')">Check</button>
            </div>
            <div class="fill-feedback" id="feed-\${s.id}"></div>
          </div>

          <!-- Thought Question -->
          <div class="q-box">
            <span class="q-tag tag-thought">Critical Inquiry</span>
            <div class="q-label-en">\${s.thought.qEn}</div>
            <div class="q-label-hi">\${s.thought.qHi}</div>
            <button class="btn-toggle-thought" onclick="toggleThought('\${s.id}')">
              <span class="material-symbols-outlined" style="font-size:14px;">visibility</span>
              View Model Answer
            </button>
            <div class="thought-body" id="thought-\${s.id}">
              <div style="font-weight:700; color:var(--accent-sky); margin-bottom:4px;">Conceptual Explanation:</div>
              <div style="margin-bottom:4px;">\${s.thought.ansEn}</div>
              <div style="opacity:0.9;">\${s.thought.ansHi}</div>
            </div>
          </div>
        \`;

        container.appendChild(card);
      });
    }

    function jumpPdfPage(pageNum) {
      const frame = document.getElementById('pdf-frame');
      frame.src = '/gees202.pdf#page=' + pageNum + '&view=FitH';
    }

    function checkMcq(secId, chosen, correct) {
      const card = document.getElementById(secId);
      const btns = card.querySelectorAll('.btn-mcq-opt');
      btns.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correct) btn.classList.add('correct');
        else if (idx === chosen) btn.classList.add('wrong');
      });
      const exp = document.getElementById('exp-' + secId);
      if (exp) exp.classList.add('show');
    }

    function checkFill(secId, rawAns) {
      const inp = document.getElementById('fill-inp-' + secId);
      const feed = document.getElementById('feed-' + secId);
      const val = (inp.value || '').trim().toLowerCase();
      const parts = rawAns.toLowerCase().split(/[/,]/).map(s => s.trim());
      const isMatch = parts.some(p => val.includes(p) || p.includes(val) && val.length > 2);

      feed.className = 'fill-feedback show';
      if (isMatch && val.length > 0) {
        feed.style.color = '#34d399';
        feed.innerHTML = '🎉 Correct! Answer: <strong>' + rawAns + '</strong>';
      } else {
        feed.style.color = '#f87171';
        feed.innerHTML = '💡 Official Answer: <strong>' + rawAns + '</strong>';
      }
    }

    function toggleThought(secId) {
      const body = document.getElementById('thought-' + secId);
      if (body) body.classList.toggle('show');
    }

    function toggleTheme() {
      const cur = document.body.getAttribute('data-theme') || 'dark';
      const nxt = cur === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', nxt);
      localStorage.setItem('studyguide_theme', nxt);
      document.getElementById('theme-text').innerText = nxt === 'dark' ? 'Light Mode' : 'Dark Mode';
    }

    window.addEventListener('DOMContentLoaded', () => {
      const savedTheme = localStorage.getItem('studyguide_theme');
      if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
        document.getElementById('theme-text').innerText = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
      }
      renderNav();
      renderCards();
    });
  </script>
</body>
</html>
`;

fs.writeFileSync('public/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html', html);
console.log('Successfully written public/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html, Size:', html.length);
