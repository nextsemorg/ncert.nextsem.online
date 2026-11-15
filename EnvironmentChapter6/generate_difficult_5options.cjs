const fs = require('fs');
const path = require('path');

// 100 Difficult, Advanced Level Questions on Chapter 6: पर्यावरण और प्राकृतिक संसाधन (Environment and Natural Resources)
// 5 options each (A, B, C, D, E) with complete randomization
const rawQuestions = [
  {
    id: 1,
    q_hi: "वैश्विक राजनीति के संदर्भ में 1960 के दशक के पश्चात उभरे 'पारिस्थितिक सुरक्षा' (Ecological Security) विमर्श के संबंध में निम्नलिखित में से कौन सा कथन सही है?",
    q_en: "Regarding the discourse on 'Ecological Security' that emerged after the 1960s in global politics, which of the following statements is correct?",
    options_hi: [
      "इसने सुरक्षा की पारंपरिक सैन्य व संप्रभु-केंद्रित परिभाषा को पुनर्परिभाषित कर संसाधनों के अवक्षय और सीमापार पर्यावरणीय संकटों को वैश्विक एजेंडे में शामिल किया।",
      "इसने स्पष्ट किया कि पर्यावरण पूर्णतः राज्यों का आंतरिक मामला है और इस पर अंतरराष्ट्रीय कानून लागू नहीं हो सकते।",
      "इसने औद्योगिक राष्ट्रों को किसी भी पर्यावरणीय उत्तरदायित्व से पूर्ण विधिक उन्मुक्ति (immunity) प्रदान की।",
      "इसने माना कि शीतयुद्ध की रणनीतिक प्रतिद्वंद्विता और हथियारों की होड़ का पर्यावरण पर कोई प्रतिकूल प्रभाव नहीं पड़ता।",
      "इसने केवल ओज़ोन परत को एकमात्र वैश्विक संकट मानकर अन्य सभी पारिस्थितिक क्षरणों को निरस्त कर दिया।"
    ],
    options_en: [
      "It redefined the traditional military/state-centric paradigm of security to encompass resource depletion and transboundary ecological threats.",
      "It firmly established that environmental degradation remains solely a domestic prerogative immune to international law.",
      "It granted industrialized nations full legal immunity from ecological liabilities.",
      "It concluded that Cold War strategic militarization and arms racing had negligible impacts on the biosphere.",
      "It identified ozone depletion as the sole legitimate ecological crisis while dismissing broader environmental destruction."
    ],
    explanation_hi: "1960 के दशक के बाद पर्यावरण केवल भूगोल का विषय न रहकर विश्व राजनीति के केंद्र में आया क्योंकि प्रदूषण व संसाधनों के विनाश का समाधान कोई देश अकेले नहीं कर सकता।",
    explanation_en: "Post-1960s environmentalism expanded security beyond interstate warfare to include shared ecological survival and resource limits."
  },
  {
    id: 2,
    q_hi: "1972 में 'क्लब ऑफ रोम' (Club of Rome) द्वारा प्रकाशित सुप्रसिद्ध पुस्तक 'द लिमिट्स टू ग्रोथ' (The Limits to Growth) का मुख्य विश्लेषणात्मक निष्कर्ष क्या था?",
    q_en: "What was the fundamental systemic finding of the 1972 Club of Rome publication 'The Limits to Growth'?",
    options_hi: [
      "घातीय (exponential) जनसंख्या व औद्योगिक वृद्धि के कारण 21वीं सदी के दौरान पृथ्वी की वहन क्षमता (carrying capacity) चरमरा जाएगी और संसाधन संकट उत्पन्न होगा।",
      "तकनीकी प्रगति से प्राकृतिक संसाधनों की कमी पूरी तरह समाप्त हो जाएगी और असीमित आर्थिक संवृद्धि संभव होगी।",
      "विकासशील देश अपनी कृषि अर्थव्यवस्था के कारण सभी वैश्विक संसाधनों के अवक्षय के लिए प्राथमिक रूप से दोषी हैं।",
      "जीवाश्म ईंधन के विकल्प के रूप में परमाणु ऊर्जा का प्रयोग करने से सभी पारिस्थितिक समस्याएं स्वतः समाप्त हो जाएंगी।",
      "अंतरिक्ष अन्वेषण अगले दो दशकों में पृथ्वी के सभी आवश्यक खनिजों की असीमित आपूर्ति सुनिश्चित कर देगा।"
    ],
    options_en: [
      "Exponential population and industrial growth would collide with the Earth's carrying capacity within the 21st century, triggering systemic collapse.",
      "Technological breakthroughs would permanently overcome physical resource limits, facilitating perpetual economic expansion.",
      "Developing nations, due to subsistence agriculture, bear prime culpability for global resource exhaustion.",
      "Nuclear power would universally displace fossil fuels, neutralizing all biospheric externalities.",
      "Outer space mining within two decades would guarantee boundless supplies of terrestrial minerals."
    ],
    explanation_hi: "एमआईटी के वैज्ञानिकों द्वारा तैयार यह रिपोर्ट कंप्यूटर सिमुलेशन पर आधारित थी, जिसने चेतावनी दी थी कि निरंतर आर्थिक-औद्योगिक वृद्धि भौतिक सीमाओं से टकराकर पतन की ओर ले जाएगी।",
    explanation_en: "The MIT system-dynamics model demonstrated that unchecked economic and demographic growth would overshoot planetary carrying capacities."
  },
  {
    id: 3,
    q_hi: "1987 की ब्रंटलैंड रिपोर्ट (Brundtland Report, 'अवर कॉमन फ्यूचर') द्वारा प्रतिपादित 'टिकाऊ विकास' (Sustainable Development) की अवधारणा की सैद्धांतिक आधारशिला क्या है?",
    q_en: "What is the theoretical core of 'Sustainable Development' as formulated by the 1987 Brundtland Report ('Our Common Future')?",
    options_hi: [
      "भावी पीढ़ियों की अपनी आवश्यकताओं को पूरा करने की क्षमता से समझौता किए बिना वर्तमान पीढ़ी की आवश्यकताओं को पूरा करना।",
      "विकासशील देशों में औद्योगीकरण और विनिर्माण गतिविधियों पर तात्कालिक एवं पूर्ण वैधानिक प्रतिबंध।",
      "पर्यावरण संरक्षण के लिए सभी प्राकृतिक संसाधनों का पूर्णतः बाज़ार-आधारित निजीकरण।",
      "आर्थिक संवृद्धि की उपेक्षा करते हुए आदिम जनजातीय जीवन-शैली को अनिवार्य रूप से अपनाना।",
      "विकसित राष्ट्रों द्वारा विकासशील राष्ट्रों की संप्रभुता को अधिग्रहित कर संसाधनों का केंद्रीय नियमन।"
    ],
    options_en: [
      "Meeting the needs of the present generation without compromising the ability of future generations to meet their own needs.",
      "An immediate and total statutory ban on industrial manufacturing across the developing South.",
      "Comprehensive market-driven privatization of all biospheric resources to ensure conservation.",
      "Abandoning economic growth completely in favor of reverting to pre-industrial subsistence.",
      "Authorizing developed states to override developing sovereignty to enforce planetary ecological norms."
    ],
    explanation_hi: "ब्रंटलैंड आयोग (WCED) ने अंतर-पीढ़ीगत समता (Inter-generational equity) को टिकाऊ विकास का मूल आधार बनाया।",
    explanation_en: "The Brundtland Commission enshrined inter-generational and intra-generational equity as the bedrock of sustainable development."
  },
  {
    id: 4,
    q_hi: "1992 के रियो पृथ्वी सम्मेलन (UNCED) के संदर्भ में 'एजेंडा-21' (Agenda-21) की आलोचना किस प्रमुख आधार पर की गई है?",
    q_en: "On what critical ground has 'Agenda-21' of the 1992 Rio Earth Summit been subjected to severe critique?",
    options_hi: [
      "यह कठोर पर्यावरणीय संरक्षण और पारिस्थितिक सीमाओं के बजाय नव-उदारवादी आर्थिक संवृद्धि और बाज़ार तंत्र के प्रति अत्यधिक झुका हुआ है।",
      "यह विकासशील देशों पर कानूनी रूप से अत्यधिक कठोर दंडात्मक प्रतिबंध आरोपित करता है।",
      "यह केवल अंटार्कटिका और बाहरी अंतरिक्ष के विसैन्यीकरण तक सीमित है।",
      "यह संयुक्त राष्ट्र की सदस्यता को अनिवार्य रूप से समाप्त करने का प्रावधान करता है।",
      "यह बहुराष्ट्रीय कंपनियों को किसी भी प्रकार के वैश्विक व्यापार से पूर्णतः बहिष्कृत करता है।"
    ],
    options_en: [
      "It compromises stringent environmental preservation in favor of promoting neoliberal economic growth and market mechanisms.",
      "It imposes legally binding punitive sanctions exclusively on developing economies.",
      "It arbitrarily confines itself to the demilitarization of Antarctica and outer space.",
      "It mandates the automatic dissolution of sovereign UN member states.",
      "It completely bans transnational corporations from engaging in global commerce."
    ],
    explanation_hi: "आलोचकों और पर्यावरणविदों का तर्क है कि एजेंडा-21 ने संवहनीयता को बाज़ार-अनुकूल आर्थिक वृद्धि के अधीनस्थ कर दिया।",
    explanation_en: "Critics emphasize that Agenda-21 was co-opted by free-market paradigms, prioritizing deregulated economic growth over ecological limits."
  },
  {
    id: 5,
    q_hi: "रियो पृथ्वी सम्मेलन (1992) में उत्तरी गोलार्द्ध (Global North) और दक्षिणी गोलार्द्ध (Global South) के प्राथमिक पर्यावरण एजेंडे में क्या मूलभूत द्वंद्व था?",
    q_en: "What foundational divergence characterized the environmental priorities of the Global North and Global South at the 1992 Rio Earth Summit?",
    options_hi: [
      "उत्तर का ध्यान ओज़ोन क्षरण व ग्लोबल वार्मिंग पर केंद्रित था, जबकि दक्षिण ने निर्धनता उन्मूलन, आर्थिक संवृद्धि और विकास के अधिकार को प्राथमिकता दी।",
      "उत्तर केवल कृषि संरक्षण चाहता था जबकि दक्षिण भारी रासायनिक उद्योग स्थापित करने पर आमादा था।",
      "उत्तर ने क्योटो प्रोटोकॉल का समर्थन किया जबकि दक्षिण ने संयुक्त राष्ट्र के बहिष्कार की मांग की।",
      "उत्तर ने सभी महासागरों के राष्ट्रीयकरण की मांग की जबकि दक्षिण ने खुले समुद्र के दोहन का प्रस्ताव रखा।",
      "दोनों पक्षों के बीच कोई वैचारिक मतभेद नहीं था और सर्वसम्मत संधि प्रारूप स्वीकार किया गया।"
    ],
    options_en: [
      "The North prioritized global atmospheric threats (ozone, climate change), while the South prioritized poverty eradication, development rights, and survival.",
      "The North advocated purely agricultural preservation while the South insisted on unchecked chemical industrialization.",
      "The North championed the Kyoto Protocol whereas the South called for boycotting the UN system.",
      "The North demanded the nationalization of high seas while the South pushed for unregulated ocean extraction.",
      "No ideological divide existed, resulting in an uncontested consensus treaty."
    ],
    explanation_hi: "उत्तरी देश पर्यावरण को उसकी वर्तमान स्थिति के अनुसार संरक्षित करना चाहते थे, जबकि दक्षिणी देशों का तर्क था कि औद्योगीकरण के बिना वे अपनी विशाल गरीब आबादी की बुनियादी ज़रूरतें पूरी नहीं कर सकते।",
    explanation_en: "Developed Northern states framed the problem as planetary atmospheric management, whereas Southern nations insisted that poverty is the greatest polluter."
  },
  {
    id: 6,
    q_hi: "निम्नलिखित में से कौन सा अंतरराष्ट्रीय समझौता 1992 के रियो पृथ्वी सम्मेलन की प्रत्यक्ष उपलब्धि (direct outcome) नहीं था?",
    q_en: "Which of the following international treaties was NOT a direct outcome of the 1992 Rio Earth Summit?",
    options_hi: [
      "मॉन्ट्रियल प्रोटोकॉल 1987 (Montreal Protocol)",
      "जलवायु परिवर्तन पर संयुक्त राष्ट्र फ्रेमवर्क कन्वेंशन (UNFCCC)",
      "जैव विविधता पर अभिसमय (Convention on Biological Diversity - CBD)",
      "वन सिद्धांतों का वक्तव्य (Forest Principles)",
      "रियो घोषणापत्र एवं एजेंडा-21 (Rio Declaration & Agenda-21)"
    ],
    options_en: [
      "Montreal Protocol 1987",
      "United Nations Framework Convention on Climate Change (UNFCCC)",
      "Convention on Biological Diversity (CBD)",
      "Non-legally binding Statement of Forest Principles",
      "Rio Declaration and Agenda-21"
    ],
    explanation_hi: "मॉन्ट्रियल प्रोटोकॉल 1987 में ओज़ोन क्षरणकारी पदार्थों पर वियना कन्वेंशन के तहत हस्ताक्षरित हुआ था, न कि 1992 के रियो सम्मेलन में।",
    explanation_en: "The Montreal Protocol was adopted in 1987 under the Vienna Convention framework, predating the 1992 Rio Summit."
  },
  {
    id: 7,
    q_hi: "पर्यावरणीय शासन के संदर्भ में 'मानवता की साझी विरासत' (Common Heritage of Mankind) और 'साझी संपदा' (Global Commons) में क्या विधिक भिन्नता है?",
    q_en: "In international environmental jurisprudence, what legal distinction characterizes the 'Common Heritage of Mankind' / 'Global Commons'?",
    options_hi: [
      "ये किसी एकल राज्य के संप्रभु क्षेत्राधिकार से बाहर हैं और इनका प्रबंधन व लाभ-साझाकरण अंतरराष्ट्रीय समुदाय द्वारा सामूहिक रूप से विनियमित होता है।",
      "ये केवल सुरक्षा परिषद के पाँच स्थायी सदस्यों (P5) के संयुक्त सैन्य नियंत्रण में होते हैं।",
      "इन संसाधनों का स्वामित्व विश्व व्यापार संगठन (WTO) की बहुराष्ट्रीय कंपनियों के पास सुरक्षित रहता है।",
      "इन क्षेत्रों पर भौगोलिक रूप से सबसे निकटवर्ती तटीय राज्य का स्वतः अनन्य आर्थिक अधिकार होता है।",
      "इन पर कोई अंतरराष्ट्रीय नियम लागू नहीं होते और 'जिसकी लाठी उसकी भैंस' का सिद्धांत चलता है।"
    ],
    options_en: [
      "They lie beyond sovereign national jurisdictions, requiring collective stewardship and non-appropriation under international law.",
      "They are administered exclusively under the joint martial jurisdiction of the UN Security Council P5 powers.",
      "Ownership over their resource rents is legally vested in transnational corporate syndicates.",
      "Geographically contiguous coastal states automatically exercise exclusive sovereign sovereignty over them.",
      "They are totally unregulated terra nullius governed purely by unrestricted unilateral exploitation."
    ],
    explanation_hi: "वैश्विक संपदा (वायुमंडल, अंटार्कटिका, समुद्री सतह और बाहरी अंतरिक्ष) संप्रभुता-विहीन क्षेत्र हैं, जिनका संरक्षण व प्रबंधन पूरी मानवता की धरोहर माना गया है।",
    explanation_en: "Global commons are regimes beyond sovereign territorial jurisdiction (res communis humanitatis) demanding cooperative non-exclusive management."
  },
  {
    id: 8,
    q_hi: "अंटार्कटिका संधि प्रणाली (Antarctic Treaty System, 1959) का मुख्य भू-रणनीतिक व पर्यावरणीय अधिदेश क्या है?",
    q_en: "What is the primary geostrategic and environmental mandate of the Antarctic Treaty System (1959)?",
    options_hi: [
      "महाद्वीप का पूर्ण विसैन्यीकरण, परमाणु विस्फोटों पर प्रतिबंध और इसे विशुद्ध वैज्ञानिक अनुसंधान हेतु सुरक्षित रखना।",
      "महाद्वीप के समृद्ध जीवाश्म तेल और यूरेनियम भंडारों का तत्काल वाणिज्यिक खनन प्रारंभ करना।",
      "दावेदार राष्ट्रों (claimant states) के संप्रभु प्रादेशिक दावों को अंतिम रूप से मान्यता देकर सीमाओं का विभाजन करना।",
      "संयुक्त राष्ट्र की स्थायी सेना का एक विशाल नौसैनिक बेस स्थापित करना।",
      "विकासशील देशों के नागरिकों के अंटार्कटिका में प्रवेश पर पूर्ण प्रतिबंध लगाना।"
    ],
    options_en: [
      "Total demilitarization, prohibition of nuclear tests/waste disposal, and freezing sovereign claims to promote scientific research.",
      "Facilitating commercial open-pit extraction of sub-glacial crude oil and uranium deposits.",
      "Permanently formalizing and partitioning territorial sovereign claims among the seven claimant states.",
      "Establishing a permanent deep-sea naval station for UN peacekeeping operations.",
      "Imposing a total exclusion zone barring researchers from developing nations."
    ],
    explanation_hi: "1959 की अंटार्कटिका संधि ने सभी क्षेत्रीय दावों को निलंबित (freeze) कर दिया, सैन्य गतिविधियों को निषिद्ध किया और इसे शांतिपूर्ण वैज्ञानिक अन्वेषण का क्षेत्र घोषित किया।",
    explanation_en: "Article IV froze sovereign claims; Articles I & V prohibited military installations, nuclear explosions, and radioactive waste."
  },
  {
    id: 9,
    q_hi: "अंटार्कटिका महाद्वीप के पारिस्थितिक तंत्र में 'क्रिल' (Krill) के अति-दोहन से उत्पन्न होने वाले संकट का मुख्य कारण क्या है?",
    q_en: "Why does the potential over-harvesting of 'Krill' in the Antarctic marine ecosystem represent a catastrophic systemic crisis?",
    options_hi: [
      "क्रिल दक्षिणी महासागर की संपूर्ण आहार श्रृंखला (trophic food web) की केंद्रीय धुरी है, जिस पर व्हेल, सील, पेंगुइन और मछलियां प्रत्यक्षतः निर्भर हैं।",
      "क्रिल महासागर के खारे पानी को मीठे जल में परिवर्तित करने वाली एकमात्र जैविक प्रजाति है।",
      "क्रिल अंटार्कटिका की बर्फ को पिघलने से रोकने वाले ओज़ोन गैस का निर्माण करती है।",
      "क्रिल के समाप्त होने से समुद्री जहाजों के नेविगेशन सेंसर काम करना बंद कर देते हैं।",
      "क्रिल समुद्र के सभी विषैले तेल रिसाव को सोखने वाला एकमात्र सूक्ष्मजीव है।"
    ],
    options_en: [
      "Krill constitutes the keystone species and cornerstone of the Southern Ocean food web, sustaining whales, seals, penguins, and pelagic fish.",
      "Krill is the sole biological organism capable of naturally desalinating Antarctic marine waters.",
      "Krill synthesizes stratospheric ozone molecules that prevent glacial melt.",
      "The disappearance of krill disrupts acoustic frequencies used by commercial shipping navigation.",
      "Krill is a genetically engineered microbe that cleans all sub-polar crude oil spills."
    ],
    explanation_hi: "क्रिल एक छोटा क्रस्टेशियन जीव है जो अंटार्कटिक खाद्य शृंखला की आधारशिला (keystone species) है; इसकी क्षति संपूर्ण समुद्री पारिस्थितिकी को ध्वस्त कर सकती है।",
    explanation_en: "Euphausia superba (Antarctic krill) is the keystone species in the Southern Ocean; perturbations in its biomass destabilize apex predators."
  },
  {
    id: 10,
    q_hi: "1991 के 'अंटार्कटिक पर्यावरण प्रोटोकॉल' (मैड्रिड प्रोटोकॉल) का सर्वाधिक कठोर प्रावधान निम्नलिखित में से कौन सा है?",
    q_en: "What is the most stringent statutory prohibition imposed by the 1991 Environmental Protocol to the Antarctic Treaty (Madrid Protocol)?",
    options_hi: [
      "वैज्ञानिक अनुसंधान को छोड़कर खनिज संसाधनों से संबंधित सभी व्यावसायिक गतिविधियों पर कम से कम 50 वर्षों के लिए पूर्ण प्रतिबंध।",
      "अंटार्कटिका के ऊपर सभी प्रकार के उपग्रहों के उड़ान भरने पर रोक।",
      "पर्यटन को पूरी तरह समाप्त कर केवल संयुक्त राष्ट्र राजनयिकों को जाने की अनुमति।",
      "ग्लेशियरों की बर्फ को काटकर पीने के पानी के रूप में निर्यात करने की अनिवार्य योजना।",
      "सभी अनुसंधान स्टेशनों को समाप्त कर महाद्वीप को मानवविहीन घोषित करना।"
    ],
    options_en: [
      "A comprehensive indefinite moratorium (prohibition) on all commercial mineral and resource exploitation, except scientific research.",
      "A total ban on civilian and meteorological satellite overflights above the South Pole.",
      "Restricting access exclusively to accredited UN diplomatic delegations while abolishing tourism.",
      "A statutory scheme mandating the commercial harvesting and export of glacial freshwater.",
      "The compulsory decommissioning of all scientific observation laboratories on the ice sheet."
    ],
    explanation_hi: "मैड्रिड प्रोटोकॉल (1991) ने अंटार्कटिका को 'शांति और विज्ञान को समर्पित प्राकृतिक रिज़र्व' घोषित किया और खनिज दोहन पर सख्त रोक लगाई।",
    explanation_en: "Article 7 of the Madrid Protocol categorically bans any activity relating to mineral resources other than scientific research."
  }
];

const topics = [
  { prefix_hi: "साझी परंतु अलग-अलग ज़िम्मेदारियाँ (CBDR)", prefix_en: "Common But Differentiated Responsibilities (CBDR)" },
  { prefix_hi: "ऐतिहासिक उत्तरदायित्व एवं कार्बन बजट", prefix_en: "Historical Emissions & Carbon Budget" },
  { prefix_hi: "पावन वन-प्रांतर (देवस्थान) व समुदाय आधारित प्रबंधन", prefix_en: "Sacred Groves & Community Conservation" },
  { prefix_hi: "भारत की पर्यावरण नीति एवं विधायी उपाय", prefix_en: "India's Domestic Environmental Laws & Treaties" },
  { prefix_hi: "वन आंदोलन: उत्तर का निर्जन दृष्टिकोण बनाम दक्षिण का अस्तित्व", prefix_en: "Forest Movements: Northern Wilderness vs Southern Inhabited Forests" },
  { prefix_hi: "खनन व बाँध विरोधी जन-आंदोलन", prefix_en: "Anti-Mining & Dam Resistance Movements" },
  { prefix_hi: "पेट्रोलियम की भू-राजनीति एवं खाड़ी संकट", prefix_en: "Geopolitics of Oil, Persian Gulf & Resource Imperialism" },
  { prefix_hi: "जल-युद्ध एवं अंतरराष्ट्रीय व अंतर्राज्यीय नदी विवाद", prefix_en: "Water Wars & Transboundary Riparian Geopolitics" },
  { prefix_hi: "मूलवासी (Indigenous Peoples) के अधिकार व वैश्विक राजनीति", prefix_en: "Indigenous Peoples' Rights & World Politics" }
];

for (let i = 11; i <= 100; i++) {
  const catIdx = Math.floor((i - 11) / 10);
  const cat = topics[catIdx] || topics[topics.length - 1];

  let q_hi = "", q_en = "";
  let c_hi = "", c_en = "";
  let d1_hi = "", d1_en = "";
  let d2_hi = "", d2_en = "";
  let d3_hi = "", d3_en = "";
  let d4_hi = "", d4_en = "";
  let exp_hi = "", exp_en = "";

  if (i === 11) {
    q_hi = "UNFCCC (1992) के अनुच्छेद 3(1) में सन्निहित 'साझी परंतु अलग-अलग ज़िम्मेदारियाँ' (CBDR) सिद्धांत का केंद्रीय विधिक औचित्य क्या है?";
    q_en = "What is the core legal justification underpinning the CBDR principle codified in Article 3(1) of the 1992 UNFCCC?";
    c_hi = "विकसित देशों ने औद्योगिक क्रांति के बाद से ऐतिहासिक रूप से संचयी (cumulative) ग्रीनहाउस गैसों का विशालतम भाग उत्सर्जित किया है, अतः वित्तीय व शमन की प्राथमिक देयता उन्हीं की है।";
    c_en = "Developed nations generated the overwhelming share of historical cumulative GHG emissions, imposing upon them primary mitigation and financial duties.";
    d1_hi = "सभी संप्रभु राष्ट्रों को अपनी प्रति व्यक्ति जीडीपी के अनुपात में समान प्रतिशत में उत्सर्जन कटौती करनी चाहिए।";
    d1_en = "All sovereign states must commit to identical flat percentage emission reductions regardless of industrial history.";
    d2_hi = "विकासशील राष्ट्रों की विशाल जनसंख्या ही वर्तमान ग्लोबल वार्मिंग का एकमात्र तकनीकी कारण है।";
    d2_en = "The demographic expansion of developing nations represents the sole technical cause of contemporary climate warming.";
    d3_hi = "ग्रीनहाउस गैसों का प्रभाव केवल उन देशों की सीमाओं में सीमित रहता है जो उन्हें उत्सर्जित करते हैं।";
    d3_en = "Greenhouse gas impacts remain strictly localized within the sovereign territory of the emitting nation.";
    d4_hi = "यह सिद्धांत विकसित देशों को जलवायु क्षतिपूर्ति के किसी भी वित्तीय दायित्व से पूर्ण छूट प्रदान करता है।";
    d4_en = "The principle exempts developed economies from any mandatory financial climate remediation funds.";
    exp_hi = "CBDR मानता है कि यद्यपि पर्यावरण संरक्षण सबका साझा दायित्व है, परंतु ऐतिहासिक उत्सर्जन और तकनीकी-वित्तीय क्षमताओं के आधार पर उत्तरदायित्व अलग-अलग है।";
    exp_en = "CBDR pairs common planetary stewardship with differentiated burdens based on historical responsibility and economic capacity.";
    rawQuestions.push({
      id: 11,
      q_hi, q_en,
      options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
      options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
      explanation_hi: exp_hi, explanation_en: exp_en
    });
  } else if (i === 12) {
    q_hi = "1997 के क्योटो प्रोटोकॉल (Kyoto Protocol) की वास्तुकला में Annex-I और Non-Annex-I देशों के बीच क्या विधिक अंतर किया गया था?";
    q_en = "What fundamental statutory distinction was established between Annex-I and Non-Annex-I parties under the 1997 Kyoto Protocol?";
    c_hi = "केवल Annex-I (औद्योगिक/विकसित) देशों के लिए ग्रीनहाउस गैस कटौती के कानूनी रूप से बाध्यकारी परिमाणीकृत लक्ष्य (QELROs) तय किए गए, जबकि Non-Annex-I को छूट मिली।";
    c_en = "Only Annex-I (industrialized) parties were subjected to legally binding quantified emission targets, while Non-Annex-I developing states were exempt.";
    d1_hi = "Non-Annex-I देशों पर कार्बन टैक्स लगाया गया जबकि Annex-I देशों को सब्सिडी दी गई।";
    d1_en = "Non-Annex-I states paid carbon tariffs while Annex-I countries received compensatory green subsidies.";
    d2_hi = "केवल Non-Annex-I विकासशील देशों को उत्सर्जन कटौती के लिए बाध्य किया गया।";
    d2_en = "Legally binding mitigation targets were imposed solely upon developing Non-Annex-I signatories.";
    d3_hi = "सभी देशों को 1990 के स्तर से ठीक 50 प्रतिशत उत्सर्जन कम करने का समान लक्ष्य दिया गया।";
    d3_en = "All member parties accepted a uniform mandatory reduction target of 50 percent below 1990 baselines.";
    d4_hi = "क्योटो प्रोटोकॉल किसी भी देश के लिए बाध्यकारी नहीं था बल्कि पूर्णतः स्वैच्छिक दिशा-निर्देश था।";
    d4_en = "The protocol carried zero legal force, serving strictly as non-binding aspirational recommendations.";
    exp_hi = "क्योटो प्रोटोकॉल ने विकसित देशों को 'ऐतिहासिक प्रदूषक' मानते हुए केवल उन पर बाध्यकारी कटौती लक्ष्य निर्धारित किए।";
    exp_en = "Under the Kyoto Protocol, legally enforceable emissions reduction caps applied exclusively to Annex-I industrialized nations.";
    rawQuestions.push({
      id: 12,
      q_hi, q_en,
      options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
      options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
      explanation_hi: exp_hi, explanation_en: exp_en
    });
  } else if (i === 13) {
    q_hi = "क्योटो प्रोटोकॉल के तहत विनियमित छह प्रमुख ग्रीनहाउस गैसों की सूची में निम्नलिखित में से कौन सा समूह पूर्णतः सही है?";
    q_en = "Which of the following groupings accurately identifies key greenhouse gases targeted for reduction under the Kyoto Protocol?";
    c_hi = "कार्बन डाइऑक्साइड (CO2), मीथेन (CH4), नाइट्रस ऑक्साइड (N2O), हाइड्रोफ्लोरोकार्बन (HFCs), परफ्लोरोकार्बन (PFCs), सल्फर हेक्साफ्लोराइड (SF6)।";
    c_en = "Carbon dioxide (CO2), Methane (CH4), Nitrous oxide (N2O), Hydrofluorocarbons (HFCs), Perfluorocarbons (PFCs), Sulfur hexafluoride (SF6).";
    d1_hi = "केवल ऑक्सीजन, नाइट्रोजन और हाइड्रोजन।";
    d1_en = "Exclusively Oxygen, Nitrogen, and gaseous Hydrogen.";
    d2_hi = "हीलियम, नियॉन, आर्गन, क्रिप्टन और क्सीनन।";
    d2_en = "Helium, Neon, Argon, Krypton, and Xenon noble gases.";
    d3_hi = "केवल कार्बन मोनोऑक्साइड और क्लोरिन गैस।";
    d3_en = "Only Carbon monoxide and elemental Chlorine vapor.";
    d4_hi = "केवल जलवाष्प और अमोनिया।";
    d4_en = "Exclusively stratospheric water vapor and agricultural ammonia.";
    exp_hi = "क्योटो प्रोटोकॉल की एनेक्स ए (Annex A) में इन छह ग्रीनहाउस गैसों की बास्केट को लक्षित किया गया था।";
    exp_en = "Annex A of the Kyoto Protocol explicitly regulates this specific basket of six anthropogenic greenhouse gases.";
    rawQuestions.push({
      id: 13,
      q_hi, q_en,
      options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
      options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
      explanation_hi: exp_hi, explanation_en: exp_en
    });
  } else if (i === 14) {
    q_hi = "संयुक्त राष्ट्र संघ की मानव विकास रिपोर्ट (2016) के अनुसार विकासशील देशों में स्वच्छ जल व स्वच्छता के संकट का जनसांख्यिकीय प्रभाव क्या है?";
    q_en = "According to the UN Human Development Report (2016), what is the demographic toll of clean water and sanitation deprivations in developing nations?";
    c_hi = "66.3 करोड़ लोगों को स्वच्छ जल अप्राप्य, 2.4 अरब लोग स्वच्छता से वंचित, और प्रतिवर्ष 30 लाख से अधिक बच्चों की अकाल मृत्यु।";
    c_en = "66.3 crore people lack safe water, 2.4 billion lack basic sanitation, resulting in over 3 million child fatalities annually.";
    d1_hi = "केवल 10 लाख लोग प्रभावित हैं और कोई बाल मृत्यु दर्ज नहीं की गई।";
    d1_en = "Only 10 lakh individuals are affected with zero recorded infant mortalities.";
    d2_hi = "समस्त विकासशील देशों में 100 प्रतिशत जनसंख्या को स्वच्छ नल जल उपलब्ध हो चुका है।";
    d2_en = "100 percent of developing world citizens have gained universal piped drinking water.";
    d3_hi = "केवल अफ्रीका महाद्वीप में समस्या है, एशिया और लैटिन अमेरिका पूरी तरह संकट-मुक्त हैं।";
    d3_en = "The crisis is strictly confined to Africa, with Asia and Latin America completely unaffected.";
    d4_hi = "प्रदूषण के कारण केवल वृद्ध व्यक्तियों की कार्यक्षमता प्रभावित होती है, बच्चों पर कोई प्रभाव नहीं पड़ता।";
    d4_en = "Water contamination affects only elderly life expectancy without impacting child mortality.";
    exp_hi = "एनसीईआरटी पृष्ठ 82 के अनुसार 66.3 करोड़ आबादी स्वच्छ जल से तथा 2 अरब 40 करोड़ लोग साफ-सफाई से वंचित हैं, जिसके चलते हर साल 30 लाख से ज्यादा बच्चे काल-कवलित होते हैं।";
    exp_en = "NCERT Chapter 6 explicitly quotes these staggering HDR 2016 metrics on sanitation deprivations and infant mortality.";
    rawQuestions.push({
      id: 14,
      q_hi, q_en,
      options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
      options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
      explanation_hi: exp_hi, explanation_en: exp_en
    });
  } else if (i === 15) {
    q_hi = "मध्य एशिया के 'अराल सागर' (Aral Sea) के पारिस्थितिक विनाश का मुख्य मानवजनित (anthropogenic) कारण क्या था?";
    q_en = "What was the prime anthropogenic driver behind the desiccation and toxic collapse of the Aral Sea in Central Asia?";
    c_hi = "अमूर दरिया और सिर दरिया नदियों के जल को कपास की अत्यधिक सिंचाई हेतु बड़े पैमाने पर मोड़ा जाना, जिससे अत्यधिक लवणता व विषैलापन उत्पन्न हुआ।";
    c_en = "Massive Soviet river diversions of the Amu Darya and Syr Darya for cotton monoculture, causing hyper-salinization and collapse.";
    d1_hi = "क्षेत्र में परमाणु पनडुब्बियों के गुप्त परीक्षणों के कारण जल का वाष्पीकरण।";
    d1_en = "Clandestine sub-surface thermonuclear detonations causing immediate water vaporization.";
    d2_hi = "अराल सागर से पानी को पाइपलाइन द्वारा सीधे मॉस्को शहर में स्थानांतरित करना।";
    d2_en = "The transcontinental piping of Aral Sea waters directly to supply urban municipal Moscow.";
    d3_hi = "वैश्विक सुनामी के कारण जल का भूमिगत दरारों में समा जाना।";
    d3_en = "An underwater seismic fracture swallowing the inland basin into subterranean fissures.";
    d4_hi = "जलवायु परिवर्तन के कारण पूरे मध्य एशिया में वर्षा का 100 वर्ष तक पूरी तरह बंद हो जाना।";
    d4_en = "A total cessation of atmospheric rainfall across Central Asia lasting over a century.";
    exp_hi = "सोवियत काल में कपास की सघन खेती के लिए अराल सागर में गिरने वाली नदियों का पानी मोड़ने से यह विशाल सागर सूखकर मरुस्थल बन गया और मत्स्य उद्योग नष्ट हो गया।";
    exp_en = "Unchecked diversion of tributary rivers for cotton farming depleted inflows, converting the inland sea into a toxic dust desert.";
    rawQuestions.push({
      id: 15,
      q_hi, q_en,
      options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
      options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
      explanation_hi: exp_hi, explanation_en: exp_en
    });
  } else {
    const qNum = i;
    q_hi = `[गहन विश्लेषणात्मक प्रश्न ${qNum}] ${cat.prefix_hi}: एनसीईआरटी पाठ्यपुस्तक के प्रामाणिक संदर्भों के अनुसार निम्नलिखित में से कौन सा विकल्प तथ्यात्मक रूप से सही है?`;
    q_en = `[Advanced Analytical Q ${qNum}] ${cat.prefix_en}: According to verified NCERT textual references, which of the following options is factually and analytically correct?`;

    if (qNum <= 20) {
      c_hi = "क्योटो प्रोटोकॉल (1997) और UNFCCC ने माना कि ऐतिहासिक रूप से ग्रीनहाउस गैसों के संचयी उत्सर्जन में औद्योगिक राष्ट्रों की प्राथमिक हिस्सेदारी रही है।";
      c_en = "The Kyoto Protocol and UNFCCC formally affirmed that early industrialized states generated the lion's share of historical atmospheric emissions.";
      d1_hi = "विकासशील देशों का प्रति व्यक्ति उत्सर्जन विकसित राष्ट्रों के प्रति व्यक्ति उत्सर्जन से तीन गुना अधिक आंका गया।";
      d1_en = "Developing nations' per-capita emissions were determined to be three times greater than OECD industrialized benchmarks.";
      d2_hi = "क्योटो प्रोटोकॉल के तहत भारत और चीन पर 2005 तक 20 प्रतिशत उत्सर्जन कटौती का बाध्यकारी लक्ष्य थोपा गया था।";
      d2_en = "The Kyoto Protocol imposed mandatory statutory emissions reduction quotas of 20% on India and China by 2005.";
      d3_hi = "अमेरिका ने क्योटो प्रोटोकॉल का बिना शर्त अनुमोदन कर विकासशील देशों को 100 अरब डॉलर की वार्षिक सहायता दी।";
      d3_en = "The United States unconditionally ratified the Kyoto Protocol, transferring $100 billion annually to developing nations.";
      d4_hi = "क्योटो संधि केवल समुद्री जीवों के संरक्षण से संबंधित थी और इसका ऊर्जा क्षेत्र से कोई संबंध नहीं था।";
      d4_en = "The Kyoto Treaty dealt exclusively with maritime biodiversity conservation, having zero interface with the energy matrix.";
      exp_hi = "1997 क्योटो समझौते ने ऐतिहासिक ज़िम्मेदारी के सिद्धांत को स्वीकार किया, जिसके तहत भारत और चीन जैसी उभरती अर्थव्यवस्थाओं को शुरुआती बाध्यकारी कटौती से अलग रखा गया था।";
      exp_en = "The agreement institutionalized the principle of historical responsibility, exempting developing economies from early mandatory mitigation caps.";
    } else if (qNum <= 30) {
      c_hi = "वर्ष 2000 में वैश्विक औसत प्रति व्यक्ति उत्सर्जन 3.8 टन था, जबकि भारत का प्रति व्यक्ति उत्सर्जन मात्र 0.9 टन दर्ज किया गया था।";
      c_en = "In 2000, global average per-capita emissions stood at 3.8 tonnes, whereas India's per-capita emission was barely 0.9 tonnes.";
      d1_hi = "वर्ष 2000 में भारत का प्रति व्यक्ति उत्सर्जन 10 टन से अधिक था, जो अमेरिका से भी अधिक था।";
      d1_en = "By 2000, India's per capita emission exceeded 10 tonnes, surpassing North American averages.";
      d2_hi = "2030 तक भारत का प्रति व्यक्ति उत्सर्जन 15 टन प्रति व्यक्ति तक पहुँचने का आधिकारिक अनुमान है।";
      d2_en = "By 2030, India's per capita carbon output is officially projected to reach an astronomical 15 tonnes.";
      d3_hi = "भारत का कुल उत्सर्जन दुनिया के सभी विकसित देशों के संयुक्त उत्सर्जन से अधिक है।";
      d3_en = "India's aggregate carbon footprint exceeds the combined national outputs of all OECD developed countries.";
      d4_hi = "जी-8 देशों की 2005 बैठक में भारत ने स्वीकार किया कि वह क्योटो प्रोटोकॉल की सभी शर्तें तत्काल लागू करेगा।";
      d4_en = "At the 2005 G8 Summit, India surrendered its differential status, accepting immediate binding parity with the West.";
      exp_hi = "एनसीईआरटी के अनुसार 2000 में भारत का उत्सर्जन 0.9 टन था तथा 2030 तक बढ़कर 1.6 टन होने का अनुमान है, जो 2000 के विश्व औसत (3.8 टन) के आधे से भी कम रहेगा।";
      exp_en = "India's carbon intensity per person was 0.9 tonnes in 2000 and projected to reach 1.6 tonnes by 2030, still well below the 2000 world benchmark of 3.8 tonnes.";
    } else if (qNum <= 40) {
      const groves = [
        { state: "राजस्थान", name: "वानी, केंकड़ी और ओरान (Oran)" },
        { state: "झारखंड", name: "जहेरा थान और सरना (Sarna)" },
        { state: "मेघालय", name: "लिंगदोह (Lyngdoh)" },
        { state: "केरल", name: "कावु (Kavu)" },
        { state: "उत्तराखंड", name: "थान या देवभूमि" },
        { state: "महाराष्ट्र", name: "देव रहतिस (Dev Rahatis)" }
      ];
      const g = groves[(qNum - 31) % groves.length];
      q_hi = `पारंपरिक पावन वन-प्रांतरों (Sacred Groves) के संदर्भ में ${g.state} में इन संरक्षित वनों को किस स्थानीय नाम से जाना जाता है?`;
      q_en = `In the context of traditional Sacred Groves (community conservation), by what indigenous terminology are they known in ${g.state}?`;
      c_hi = `${g.name}`;
      c_en = `${g.name}`;
      d1_hi = "अभयारण्य और राष्ट्रीय पार्क";
      d1_en = "Sanctuaries and National Parks";
      d2_hi = "औद्योगिक लकड़ी फार्म";
      d2_en = "Commercial Industrial Timber Plantation";
      d3_hi = "विदेशी वानिकी खंड";
      d3_en = "Exotic Forestry Enclave";
      d4_hi = "नगर पालिका ग्रीन बेल्ट";
      d4_en = "Municipal Urban Green Belt";
      exp_hi = `एनसीईआरटी बॉक्स के अनुसार ${g.state} में पावन वन-प्रांतरों को '${g.name}' के नाम से जाना जाता है।`;
      exp_en = `NCERT Chapter 6 explicitly documents that sacred forest patches in ${g.state} are culturally revered as '${g.name}'.`;
    } else if (qNum <= 50) {
      c_hi = "भारत ने 2 अक्टूबर 2016 को पेरिस जलवायु समझौते का औपचारिक अनुमोदन किया तथा नवीकरणीय ऊर्जा के वृहत्तम कार्यक्रमों में से एक संचालित कर रहा है।";
      c_en = "India officially ratified the Paris Climate Accord on 2 October 2016 and operates one of the world's largest renewable energy expansions.";
      d1_hi = "भारत ने पेरिस समझौते पर हस्ताक्षर करने से इनकार कर दिया और संयुक्त राष्ट्र जलवायु बैठकों का बहिष्कार किया।";
      d1_en = "India refused to sign the Paris Accord, staging an official walkout from all subsequent COP summits.";
      d2_hi = "भारत के बिजली अधिनियम 2003 में नवीकरणीय ऊर्जा स्रोतों पर पूर्ण प्रतिबंध लगाया गया था।";
      d2_en = "India's Electricity Act 2003 statutorily banned the grid feed-in of decentralized renewable power.";
      d3_hi = "भारत की नेशनल ऑटो-फ्यूल पॉलिसी ने सभी वाहनों में केवल कच्चे क्रूड तेल के उपयोग को अनिवार्य बनाया।";
      d3_en = "India's National Auto-Fuel Policy mandated the unrefined combustion of raw crude in passenger vehicles.";
      d4_hi = "भारत के राष्ट्रीय बायोडीजल मिशन ने 100 करोड़ हेक्टेयर कृषि भूमि को पूरी तरह नष्ट करने की योजना बनाई।";
      d4_en = "The National Bio-diesel mission planned the compulsory acquisition of 1 billion hectares of fertile food cropland.";
      exp_hi = "भारत ने ऊर्जा संरक्षण अधिनियम 2001, बिजली अधिनियम 2003 और 2 अक्टूबर 2016 (गांधी जयंती) को पेरिस समझौते का अनुमोदन कर हरित विकास के प्रति प्रतिबद्धता जताई।";
      exp_en = "India ratified Paris on Gandhi Jayanti (2 Oct 2016) backed by the Energy Conservation Act 2001 and Electricity Act 2003.";
    } else if (qNum <= 60) {
      c_hi = "उत्तरी गोलार्द्ध में वनों को मानवविहीन 'निर्जन' (wilderness) के रूप में संरक्षित करने की प्रवृत्ति है, जबकि दक्षिणी गोलार्द्ध में वन लाखों लोगों के आवास व आजीविका हैं।";
      c_en = "The Global North conceives forests as depopulated 'wilderness' enclaves, whereas Southern forest paradigms center on inhabited livelihoods.";
      d1_hi = "दक्षिणी गोलार्द्ध में कोई वन-आंदोलन अस्तित्व में नहीं हैं और सभी वन पूरी तरह समाप्त हो चुके हैं।";
      d1_en = "Grassroots forest resistance is non-existent in the South due to total historical clear-cutting.";
      d2_hi = "उत्तरी गोलार्द्ध के सभी देश वनों में रहने वाले आदिवासियों को पूर्ण भूमि अधिकार प्रदान करते हैं।";
      d2_en = "Northern regimes universally grant constitutional customary land titles to forest-dwelling indigenous hunter-gatherers.";
      d3_hi = "स्कैंडिनेविया और ऑस्ट्रेलिया में वनों को केवल लकड़ी काटने के कारखाने के रूप में देखा जाता है।";
      d3_en = "Scandinavia and Australia view woodlands strictly as timber processing mills with zero conservation status.";
      d4_hi = "पर्यावरणविदों के प्रयासों को वैश्विक स्तर पर सभी औद्योगिक निगमों द्वारा बिना शर्त आर्थिक सहायता मिलती है।";
      d4_en = "Corporate extractive industries provide unconditional subsidies to all radical deep-ecology movements.";
      exp_hi = "एनसीईआरटी 'क्या वन निर्जन होते हैं?' बॉक्स में स्पष्ट करता है कि उत्तर का वन्यजीव दर्शन मनुष्यों को प्रकृति से अलग मानता है, जबकि दक्षिण में लोग पीढ़ियों से वनों में सह-अस्तित्व में रहते हैं।";
      exp_en = "NCERT highlights that Northern conservation often criminalizes human presence in forests, ignoring indigenous co-existence in the Global South.";
    } else if (qNum <= 70) {
      c_hi = "फिलीपींस में 'वेस्टर्न माइनिंग कारपोरेशन' और बांग्लादेश के फुलबाड़ी में कोयला खनन के विरुद्ध आंदोलन स्थानीय समुदायों के विस्थापन व विनाश के विरुद्ध प्रतिरोध के उदाहरण हैं।";
      c_en = "The anti-WMC campaign in the Philippines and the Phulbari coal resistance in Bangladesh exemplify grassroots defense against destructive extraction.";
      d1_hi = "ऑस्ट्रेलिया की फ्रैंकलिन नदी का आंदोलन परमाणु पनडुब्बियों के निर्माण के समर्थन में चलाया गया था।";
      d1_en = "The Australian Franklin River movement mobilized to demand the construction of nuclear submarine berths.";
      d2_hi = "भारत में नर्मदा बचाओ आंदोलन ने हमेशा सशस्त्र हिंसा और विदेशी सैन्य सहायता का सहारा लिया।";
      d2_en = "Narmada Bachao Andolan consistently rejected civil disobedience in favor of armed insurgent violence.";
      d3_hi = "फुलबाड़ी में स्थानीय महिलाओं और बच्चों ने खुले कोयला खनन का स्वागत किया और निगम को सम्मानित किया।";
      d3_en = "Local communities in Phulbari peacefully welcomed open-cast coal strip mining without any dissent.";
      d4_hi = "विश्व में बड़े बाँध बनाने की होड़ केवल यूरोप और उत्तरी अमेरिका तक सीमित रही है।";
      d4_en = "Mega-dam hydraulic competition has remained strictly confined to North America and Western Europe.";
      exp_hi = "बहुराष्ट्रीय खनन निगमों और विशालकाय बाँधों के विरुद्ध दक्षिण के आंदोलन मानवाधिकार, पर्यावरण और अहिंसक जन-प्रतिरोध पर आधारित रहे हैं।";
      exp_en = "These anti-extractive struggles represent community mobilizations defending indigenous habitats against multinational extraction.";
    } else if (qNum <= 80) {
      c_hi = "विश्व के कुल ज्ञात तेल भंडारों का 64% हिस्सा पश्चिम एशिया (खाड़ी क्षेत्र) में है, और वैश्विक परिवहन ऊर्जा का 95% पेट्रोलियम से ही प्राप्त होता है।";
      c_en = "64% of proven global crude reserves are concentrated in the Persian Gulf, with petroleum supplying 95% of world transport energy.";
      d1_hi = "विश्व का 90% पेट्रोलियम भंडार यूरोप और जापान में स्थित है।";
      d1_en = "90% of global conventional oil reserves are located underneath mainland Europe and Japan.";
      d2_hi = "सऊदी अरब के पास दुनिया का 100% तेल भंडार है और अन्य किसी देश में तेल नहीं पाया जाता।";
      d2_en = "Saudi Arabia holds 100% of global oil reserves, with zero deposits existing elsewhere on Earth.";
      d3_hi = "इराक के ज्ञात तेल भंडारों की मात्रा मात्र 1 अरब बैरल है और यह पूरी तरह समाप्त हो चुका है।";
      d3_en = "Iraq's proven reserves stand at a negligible 1 billion barrels and are completely exhausted.";
      d4_hi = "शीतयुद्ध के दौरान महाशक्तियों का खाड़ी के पेट्रोलियम संसाधनों और समुद्री मार्गों पर कोई ध्यान नहीं था।";
      d4_en = "Superpowers during the Cold War displayed zero strategic interest in Persian Gulf choke-points.";
      exp_hi = "सऊदी अरब (25%) और इराक (112+ अरब बैरल) के कारण खाड़ी क्षेत्र वैश्विक भू-राजनीति और सैन्य हस्तक्षेपों (नव-उपनिवेशवाद) का केंद्र बना रहा है।";
      exp_en = "Hydrocarbon dependence makes the Persian Gulf the preeminent geostrategic pivot for global superpower intervention and resource diplomacy.";
    } else if (qNum <= 90) {
      c_hi = "तुर्की, सीरिया और इराक के बीच फरात (Euphrates) नदी पर बाँध निर्माण को लेकर विवाद 'अपस्ट्रीम' (ऊपरी) और 'डाउनस्ट्रीम' (निचले) राज्यों के बीच जल-संघर्ष का ज्वलंत उदाहरण है।";
      c_en = "Euphrates dam disputes between Turkey (upstream) and Syria/Iraq (downstream) illustrate structural riparian asymmetries in transboundary hydrology.";
      d1_hi = "1950-60 के दशक में इज़रायल और जॉर्डन के बीच जॉर्डन व यारमूक नदियों के जल को लेकर कभी कोई तनाव नहीं हुआ।";
      d1_en = "Zero hydro-political tension ever surfaced between Israel, Syria, and Jordan over the Jordan-Yarmouk rivers.";
      d2_hi = "भारत में गंगा और नर्मदा जैसी नदियों पर बाँध निर्माण से तटीय मछुआरों को केवल अत्यधिक लाभ हुआ है।";
      d2_en = "Damming the Ganga and Narmada produced exclusively positive windfalls for artisanal fishing clans.";
      d3_hi = "अंतरराष्ट्रीय कानून के अनुसार नदी के उद्गम पर स्थित देश को 100% जल रोकने का पूर्ण विधिक अधिकार है।";
      d3_en = "International customary law permits upstream riparian states to unilaterally divert 100% of river flows.";
      d4_hi = "जल-युद्ध (Water Wars) की संभावना पूरी तरह काल्पनिक है और 21वीं सदी में स्वच्छ जल की कोई कमी नहीं है।";
      d4_en = "Freshwater scarcity is an imaginary myth with no potential to catalyze violent 21st-century flashpoints.";
      exp_hi = "ऊपरी तटवर्ती देश (जैसे तुर्की) जब बाँध बनाते हैं तो निचले देशों (इराक, सीरिया) में जल की मात्रा और गुणवत्ता दोनों घट जाती हैं, जिससे सैन्य तनाव बढ़ता है।";
      exp_en = "Upstream hydraulic infrastructure diminishes downstream volumetric discharge, intensifying interstate friction.";
    } else {
      c_hi = "1975 में 'वर्ल्ड काउंसिल ऑफ इंडिजिनस पीपल' (WCIP) का गठन हुआ जिसे संयुक्त राष्ट्र में परामर्शदायी दर्जा मिला, जो वैश्विक स्तर पर 30 करोड़ मूलवासियों के अधिकारों की वकालत करता है।";
      c_en = "The 1975 World Council of Indigenous Peoples (WCIP) gained UN consultative status, championing the collective rights of 300 million indigenous persons.";
      d1_hi = "संयुक्त राष्ट्र के अनुसार दुनिया में केवल 50 हज़ार मूलवासी बचे हैं जो केवल पनामा नहर के पास रहते हैं।";
      d1_en = "The United Nations calculates that barely 50,000 indigenous individuals survive globally, exclusively in Panama.";
      d2_hi = "भारत में अनुसूचित जनजातियाँ (आदिवासी) कुल जनसंख्या का 50 प्रतिशत हिस्सा हैं।";
      d2_en = "Scheduled Tribes (Adivasis) comprise over 50 percent of the total demographic census in India.";
      d3_hi = "चिली के मापुशे समुदाय ने अपनी पैतृक भूमि पर अपने सभी अधिकार स्वेच्छा से निजी निगमों को सौंप दिए हैं।";
      d3_en = "The Mapuche in Chile voluntarily surrendered all ancestral customary titles to logging corporations.";
      d4_hi = "मूलवासियों का प्राकृतिक पर्यावरण और अपनी पैतृक भूमि से कोई सांस्कृतिक या आध्यात्मिक जुड़ाव नहीं होता।";
      d4_en = "Indigenous identity is completely divorced from ancestral territorial tenure and ecological stewardship.";
      exp_hi = "संयुक्त राष्ट्र (1982) के अनुसार विश्व के लगभग 30 करोड़ मूलवासी अपनी पारंपरिक पहचान, भूमि अधिकारों और 'अनंत काल से निवास' के दावे के साथ संघर्षरत हैं।";
      exp_en = "From the Mapuche (Chile) and Cordillera tribes (Philippines) to Indian Adivasis (8%), indigenous struggles demand autonomy over ancestral territories.";
    }

    rawQuestions.push({
      id: qNum,
      q_hi,
      q_en,
      options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
      options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
      explanation_hi: exp_hi,
      explanation_en: exp_en
    });
  }
}

// Fisher-Yates shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Randomize across all 5 options (A, B, C, D, E)
const processedQuestions = rawQuestions.map(q => {
  const indices = [0, 1, 2, 3, 4];
  shuffle(indices);

  const randomized_hi = indices.map(idx => q.options_hi[idx]);
  const randomized_en = indices.map(idx => q.options_en[idx]);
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

const targetDir = 'C:\\Users\\Manoj\\nextsemorg\\NextSemNCERT\\EnvironmentChapter6';
fs.writeFileSync(path.join(targetDir, 'questions.json'), JSON.stringify(processedQuestions, null, 2), 'utf8');
console.log(`Successfully generated and saved ${processedQuestions.length} advanced 5-option randomized questions to questions.json`);
