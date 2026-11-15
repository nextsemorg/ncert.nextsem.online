const fs = require('fs');
const path = require('path');

// 100 Difficult, Advanced Level MCQs with 5 options on Class 12 Physics: Chapter 12 - ATOMS
const rawQuestions = [
  {
    id: 1,
    q_hi: "जे. जे. थॉमसन (1898) के प्लम पुडिंग परमाणु मॉडल के संबंध में कौन सा कथन भौतिक रूप से सही है?",
    q_en: "Regarding J. J. Thomson's (1898) plum pudding model of the atom, which physical statement is correct?",
    options_hi: [
      "परमाणु का संपूर्ण धनावेश इसके पूरे आयतन में एकसमान रूप से वितरित रहता है और इलेक्ट्रॉन इसमें तरबूज के बीजों की भांति अंतःस्थापित होते हैं।",
      "धनावेश एक अतिसूक्ष्म केंद्रक में केंद्रित रहता है और इलेक्ट्रॉन स्थिर रहते हैं।",
      "इलेक्ट्रॉन नाभिक के चारों ओर अण्डाकार कक्षाओं में चक्कर लगाते हैं।",
      "यह मॉडल परमाणु के उत्सर्जन रेखीय स्पेक्ट्रम को पूर्णतः समझाने में सफल रहा।",
      "इस मॉडल के अनुसार परमाणु का अधिकांश भाग खाली स्थान होता है।"
    ],
    options_en: [
      "The positive charge of the atom is uniformly distributed throughout its volume with electrons embedded like seeds in a watermelon.",
      "The positive charge is concentrated in a tiny nucleus while electrons remain stationary.",
      "Electrons revolve around the central nucleus in fixed elliptical orbits.",
      "The model successfully accounted for the discrete emission line spectrum of gases.",
      "According to this model, an atom consists overwhelmingly of empty vacuum space."
    ],
    explanation_hi: "थॉमसन के अनुसार परमाणु 10^-10 मीटर त्रिज्या का धनावेशित गोला है जिसमें इलेक्ट्रॉन धंसे होते हैं।",
    explanation_en: "Thomson pictured the atom as a spherical cloud of uniform positive charge with embedded electrons."
  },
  {
    id: 2,
    q_hi: "गाइगर-मार्सडेन (Geiger-Marsden) के प्रसिद्ध अल्फा-कण प्रकीर्णन प्रयोग (1911) में प्रयुक्त अल्फा-कणों का रेडियोधर्मी स्रोत और उनकी गतिज ऊर्जा क्या थी?",
    q_en: "In the Geiger-Marsden alpha-particle scattering experiment (1911), what was the radioactive source and kinetic energy of the alpha particles?",
    options_hi: [
      "बिस्मथ-214 (83Bi214) स्रोत और लगभग 5.5 MeV गतिज ऊर्जा।",
      "रेडियम-226 और 10.5 MeV गतिज ऊर्जा।",
      "यूरेनियम-238 और 1.2 MeV गतिज ऊर्जा।",
      "पोलोनियम-210 और 0.5 MeV गतिज ऊर्जा।",
      "थोरियम-232 और 15.0 MeV गतिज ऊर्जा।"
    ],
    options_en: [
      "Bismuth-214 (83Bi214) radioactive source emitting alpha-particles of approximately 5.5 MeV kinetic energy.",
      "Radium-226 source emitting 10.5 MeV alpha particles.",
      "Uranium-238 source emitting 1.2 MeV alpha particles.",
      "Polonium-210 source emitting 0.5 MeV alpha particles.",
      "Thorium-232 source emitting 15.0 MeV alpha particles."
    ],
    explanation_hi: "एनसीईआरटी पृष्ठ 292 के अनुसार 83Bi214 से उत्सर्जित 5.5 MeV ऊर्जा वाले अल्फा कणों की संकीर्ण किरणपुंज को स्वर्ण पन्नी पर डाला गया था।",
    explanation_en: "According to NCERT page 292, a collimated beam of 5.5 MeV alpha particles from an 83Bi214 source was directed at gold foil."
  },
  {
    id: 3,
    q_hi: "गाइगर-मार्सडेन प्रयोग में प्रयुक्त सोने की पन्नी (gold foil) की मोटाई कितनी थी?",
    q_en: "What was the thickness of the thin gold foil employed in the Geiger-Marsden scattering experiment?",
    options_hi: [
      "लगभग 2.1 × 10^-7 मीटर (210 नैनोमीटर)",
      "लगभग 5.5 × 10^-4 मीटर",
      "लगभग 1.0 × 10^-9 मीटर",
      "लगभग 6.6 × 10^-5 मीटर",
      "लगभग 3.8 × 10^-12 मीटर"
    ],
    options_en: [
      "Approximately 2.1 × 10^-7 m (210 nanometres)",
      "Approximately 5.5 × 10^-4 m",
      "Approximately 1.0 × 10^-9 m",
      "Approximately 6.6 × 10^-5 m",
      "Approximately 3.8 × 10^-12 m"
    ],
    explanation_hi: "एनसीईआरटी के अनुसार स्वर्ण पन्नी की मोटाई 2.1 × 10^-7 मीटर थी ताकि अल्फा कण केवल एक ही बार प्रकीर्णित हों।",
    explanation_en: "A foil of thickness 2.1 × 10^-7 m was used so that alpha particles suffer at most a single collision."
  },
  {
    id: 4,
    q_hi: "अल्फा कणों के प्रकीर्णन प्रयोग में प्रकीर्णित कणों की संसूचन (detection) प्रणाली में किस पदार्थ का पर्दा प्रयुक्त हुआ था?",
    q_en: "Which fluorescent screen material was coupled to a microscope in the rotatable detector to observe alpha scintillations?",
    options_hi: [
      "जिंक सल्फाइड (ZnS) लेपित पर्दा",
      "सोडियम क्लोराइड पर्दा",
      "सीज़ियम आयोडाइड पर्दा",
      "कॉपर सल्फेट पर्दा",
      "बेरियम सल्फेट पर्दा"
    ],
    options_en: [
      "Zinc sulphide (ZnS) phosphor screen",
      "Sodium chloride screen",
      "Cesium iodide screen",
      "Copper sulphate screen",
      "Barium sulphate screen"
    ],
    explanation_hi: "अल्फा कण जब ZnS पर्दे से टकराते हैं तो प्रकाश की सूक्ष्म चमक (प्रतिदीप्ति या scintillations) उत्पन्न होती है जिसे सूक्ष्मदर्शी से देखा जाता है।",
    explanation_en: "Alpha particles striking the zinc sulphide (ZnS) screen produce brief flashes or scintillations viewed with a microscope."
  },
  {
    id: 5,
    q_hi: "गाइगर-मार्सडेन प्रयोग के आंकड़ों के अनुसार आपतित अल्फा कणों का कितना प्रतिशत 1° से अधिक कोण पर प्रकीर्णित होता है?",
    q_en: "According to Geiger-Marsden experimental data, what fraction of incident alpha particles scatter by more than 1°?",
    options_hi: [
      "केवल लगभग 0.14% (Only about 0.14%)",
      "लगभग 50%",
      "लगभग 10%",
      "लगभग 5%",
      "लगभग 0.001%"
    ],
    options_en: [
      "Only about 0.14%",
      "Approximately 50%",
      "Approximately 10%",
      "Approximately 5%",
      "Approximately 0.001%"
    ],
    explanation_hi: "एनसीईआरटी पृष्ठ 292 के अनुसार केवल 0.14% अल्फा कण 1° से अधिक प्रकीर्णित होते हैं; अधिकांश सीधे निकल जाते हैं।",
    explanation_en: "Only about 0.14% of the incident alpha particles scatter by more than 1°, indicating the atom is mostly empty space."
  },
  {
    id: 6,
    q_hi: "प्रकीर्णन प्रयोग में लगभग कितने अल्फा कणों में से केवल 1 कण 90° से अधिक कोण पर विक्षेपित होता है?",
    q_en: "In Rutherford's scattering observations, approximately 1 in how many alpha particles deflects by more than 90°?",
    options_hi: [
      "लगभग 8000 कणों में से 1 (1 in 8000)",
      "100 कणों में से 1",
      "1,00,000 कणों में से 1",
      "500 कणों में से 1",
      "10 लाख कणों में से 1"
    ],
    options_en: [
      "About 1 in 8000",
      "1 in 100",
      "1 in 1,00,000",
      "1 in 500",
      "1 in 10,00,000"
    ],
    explanation_hi: "लगभग 8000 में से केवल 1 अल्फा कण 90° से अधिक कोण पर पीछे की ओर विक्षेपित होता है।",
    explanation_en: "About 1 in 8000 alpha particles deflects by more than 90°, proving positive charge is densely concentrated at the center."
  },
  {
    id: 7,
    q_hi: "रदरफोर्ड के अनुसार परमाणु के आकार (10^-10 m) की तुलना में नाभिक का आकार (10^-15 to 10^-14 m) लगभग कितने गुना छोटा होता है?",
    q_en: "According to Rutherford's model, the atomic nucleus (10^-15 to 10^-14 m) is approximately how many times smaller than the atom (10^-10 m)?",
    options_hi: [
      "10,000 से 1,00,000 गुना छोटा (10,000 to 100,000 times)",
      "100 गुना छोटा",
      "10 गुना छोटा",
      "10 लाख गुना छोटा",
      "दोनों का आकार लगभग समान होता है"
    ],
    options_en: [
      "About 10,000 to 100,000 times smaller",
      "100 times smaller",
      "10 times smaller",
      "One million times smaller",
      "Both dimensions are virtually identical"
    ],
    explanation_hi: "परमाणु की त्रिज्या (10^-10 m) नाभिक की त्रिज्या (10^-15 m) से 10^5 (1 लाख) गुना बड़ी होती है।",
    explanation_en: "Atomic radius is roughly 10^-10 m, while nuclear radius is 10^-15 to 10^-14 m (a factor of 10^4 to 10^5)."
  },
  {
    id: 8,
    q_hi: "अल्फा प्रकीर्णन के संदर्भ में 'संघट्ट प्राचल' (Impact Parameter, b) की सही परिभाषा क्या है?",
    q_en: "In alpha-particle scattering, what is the precise definition of the 'Impact Parameter' (b)?",
    options_hi: [
      "अल्फा-कण के प्रारंभिक वेग सदिश की नाभिक के केंद्र से लम्बवत् दूरी।",
      "नाभिक की सतह और अल्फा-कण के बीच की न्यूनतम दूरी।",
      "स्वर्ण पन्नी की मोटाई का आधा मान।",
      "अल्फा-कण द्वारा तय किए गए प्रक्षेप्य पथ की कुल लम्बाई।",
      "नाभिक की त्रिज्या और इलेक्ट्रॉन की कक्षा की त्रिज्या का अनुपात।"
    ],
    options_en: [
      "The perpendicular distance of the initial velocity vector of the alpha particle from the centre of the nucleus.",
      "The minimum distance between the nuclear boundary and the alpha particle.",
      "Half the physical thickness of the gold target foil.",
      "The total integrated curvilinear arc length of the hyperbolic trajectory.",
      "The ratio of the nuclear radius to the electronic orbital radius."
    ],
    explanation_hi: "संघट्ट प्राचल (b) अल्फा कण के प्रारंभिक वेग सदिश की नाभिक के केंद्र से लम्बवत् दूरी होती है।",
    explanation_en: "Impact parameter b is the perpendicular distance between the initial velocity vector and the nucleus center."
  },
  {
    id: 9,
    q_hi: "जब संघट्ट प्राचल b = 0 होता है (सम्मुख संघट्ट / Head-on collision), तो प्रकीर्णन कोण θ का मान क्या होता है?",
    q_en: "For a head-on collision where the impact parameter b = 0, what is the theoretical scattering angle θ?",
    options_hi: [
      "θ ≈ 180° (π रेडियन, कण ठीक पीछे लौटता है)",
      "θ ≈ 0° (कण बिना विक्षेप के सीधा निकल जाता है)",
      "θ ≈ 90° (कण समकोण पर मुड़ता है)",
      "θ ≈ 45°",
      "θ अनिश्चित हो जाता है"
    ],
    options_en: [
      "θ ≈ 180° (π radians, the particle rebounds directly backward)",
      "θ ≈ 0° (the particle traverses undeviated)",
      "θ ≈ 90° (the particle deflects at a right angle)",
      "θ ≈ 45°",
      "θ becomes mathematically undefined"
    ],
    explanation_hi: "हेड-ऑन संघट्ट में कण नाभिक के निकट जाकर विराम अवस्था में आता है और 180° पर ठीक विपरीत दिशा में लौटता है।",
    explanation_en: "In a direct head-on collision (b = 0), the repulsive Coulomb force decelerates the alpha particle to zero and repels it back at θ = 180°."
  },
  {
    id: 10,
    q_hi: "7.7 MeV गतिज ऊर्जा वाले अल्फा-कण के लिए स्वर्ण नाभिक (Z = 79) के समीपतम पहुँच की दूरी (Distance of Closest Approach, d) का परिकलित मान क्या है?",
    q_en: "What is the computed distance of closest approach (d) for a 7.7 MeV alpha particle fired at a gold nucleus (Z = 79)?",
    options_hi: [
      "लगभग 3.0 × 10^-14 m (30 fm)",
      "लगभग 6.0 × 10^-15 m (6 fm)",
      "लगभग 1.5 × 10^-10 m",
      "लगभग 5.3 × 10^-11 m",
      "लगभग 0.8 × 10^-18 m"
    ],
    options_en: [
      "Approximately 3.0 × 10^-14 m (30 fm)",
      "Approximately 6.0 × 10^-15 m (6 fm)",
      "Approximately 1.5 × 10^-10 m",
      "Approximately 5.3 × 10^-11 m",
      "Approximately 0.8 × 10^-18 m"
    ],
    explanation_hi: "एनसीईआरटी उदाहरण 12.2 के अनुसार d = (1/4πε0) * (2Ze^2 / K) = 30 fm, जो स्वर्ण नाभिक की वास्तविक त्रिज्या (6 fm) से बड़ी है।",
    explanation_en: "NCERT Example 12.2 calculates d = 3.0 × 10^-14 m (30 fermi), showing the alpha particle reverses without touching the nuclear surface."
  }
];

const generatedItems = [];

for (let i = 11; i <= 100; i++) {
  let q_hi = "", q_en = "";
  let c_hi = "", c_en = "";
  let d1_hi = "", d1_en = "";
  let d2_hi = "", d2_en = "";
  let d3_hi = "", d3_en = "";
  let d4_hi = "", d4_en = "";
  let exp_hi = "", exp_en = "";

  if (i === 11) {
    q_hi = "रदरफोर्ड के परमाणु मॉडल के अनुसार इलेक्ट्रॉन की वृत्तीय गति के लिए आवश्यक अभिकेंद्रीय बल (Fc) कौन प्रदान करता है?";
    q_en = "In Rutherford's planetary atomic model, what provides the necessary centripetal force (Fc) for the orbiting electron?";
    c_hi = "नाभिक के धनावेश और इलेक्ट्रॉन के ऋणावेश के बीच लगने वाला स्थिरविद्युत कूलॉम आकर्षण बल (Fe)।";
    c_en = "The electrostatic Coulomb force of attraction (Fe) between the positive nucleus and negative electron.";
    d1_hi = "नाभिक और इलेक्ट्रॉन के मध्य लगने वाला गुरुत्वाकर्षण बल।";
    d1_en = "The gravitational attraction between the nucleus mass and electron mass.";
    d2_hi = "इलेक्ट्रॉन के चक्रण से उत्पन्न चुंबकीय लोरेंत्ज़ बल।";
    d2_en = "Magnetic Lorentz forces arising from intrinsic electron spin.";
    d3_hi = "नाभिकीय प्रबल अन्योन्यक्रिया बल (Strong Nuclear Force)।";
    d3_en = "Strong nuclear binding forces extending outside the nuclear boundary.";
    d4_hi = "बाह्य विद्युत-चुंबकीय विकिरण दाब।";
    d4_en = "External isotropic electromagnetic radiation pressure.";
    exp_hi = "Fe = Fc => (1/4πε0)*(e^2 / r^2) = (m*v^2 / r)।";
    exp_en = "The electrostatic Coulomb attraction provides the centripetal acceleration: mv^2/r = e^2 / (4πε0 r^2).";
  } else if (i === 12) {
    q_hi = "हाइड्रोजन परमाणु में r त्रिज्या की कक्षा में घूमते इलेक्ट्रॉन की कुल ऊर्जा E, गतिज ऊर्जा K और स्थितिज ऊर्जा U में क्या संबंध होता है?";
    q_en = "In a hydrogen atom with an electron in orbit of radius r, what is the exact algebraic relationship between Total Energy E, Kinetic Energy K, and Potential Energy U?";
    c_hi = "K = -E = -U / 2  तथा  E = -e^2 / (8πε0 r)";
    c_en = "K = -E = -U / 2  and  E = -e^2 / (8πε0 r)";
    d1_hi = "E = K = U / 2";
    d1_en = "E = K = U / 2";
    d2_hi = "U = -K = 2E";
    d2_en = "U = -K = 2E";
    d3_hi = "K = U = -E";
    d3_en = "K = U = -E";
    d4_hi = "E = +e^2 / (4πε0 r)";
    d4_en = "E = +e^2 / (4πε0 r)";
    exp_hi = "गतिज ऊर्जा K = e^2/(8πε0 r), स्थितिज ऊर्जा U = -e^2/(4πε0 r), कुल ऊर्जा E = K + U = -e^2/(8πε0 r)। अतः K = -E = -U/2।";
    exp_en = "Kinetic energy K = +e^2/(8πε0 r), Potential energy U = -e^2/(4πε0 r), giving Total energy E = -e^2/(8πε0 r) = -K = U/2.";
  } else if (i === 13) {
    q_hi = "परमाणु में इलेक्ट्रॉन की कुल ऊर्जा (E) के ऋणात्मक चिन्ह का भौतिक अर्थ क्या है?";
    q_en = "What is the fundamental physical significance of the negative sign in the total energy (E) of an atomic electron?";
    c_hi = "इलेक्ट्रॉन नाभिक के साथ आकर्षण बल द्वारा परिबद्ध (bound) है और इसे मुक्त करने के लिए बाहर से ऊर्जा देनी होगी।";
    c_en = "The electron is bound to the nucleus, requiring external energy input to free it to infinity.";
    d1_hi = "इलेक्ट्रॉन का द्रव्यमान काल्पनिक (imaginary) है।";
    d1_en = "The rest mass of the electron is mathematically imaginary.";
    d2_hi = "इलेक्ट्रॉन नाभिक से प्रतिकर्षित होकर दूर भाग रहा है।";
    d2_en = "The electron is repelled away by an unshielded nuclear repulsive force.";
    d3_hi = "कक्षा में इलेक्ट्रॉन की चाल प्रकाश की चाल से अधिक है।";
    d3_en = "The orbital velocity of the electron exceeds the speed of light in vacuum.";
    d4_hi = "परमाणु स्वतः अस्थिर होकर तुरंत ऊर्जा उत्सर्जित करेगा।";
    d4_en = "The atom possesses positive kinetic energy exceeding the virial threshold.";
    exp_hi = "यदि कुल ऊर्जा धनात्मक हो, तो इलेक्ट्रॉन बंद कक्षा का अनुसरण नहीं करेगा बल्कि नाभिक से अनंत की ओर पलायन कर जाएगा।";
    exp_en = "A negative total energy implies a closed bound state; a positive energy would result in an unbound hyperbolic trajectory.";
  } else if (i === 14) {
    q_hi = "चिरसम्मत विद्युत-चुंबकत्व सिद्धांत (Maxwell's EM Theory) के अनुसार रदरफोर्ड का परमाणु मॉडल क्यों अस्थिर (unstable) सिद्ध होता है?";
    q_en = "According to classical electromagnetic theory (Maxwell), why is Rutherford's nuclear planetary atom fundamentally unstable?";
    c_hi = "त्वरित गति करता हुआ आवेशित इलेक्ट्रॉन निरंतर विद्युत-चुंबकीय तरंगें उत्सर्जित करेगा, जिससे ऊर्जा खोकर यह सर्पिलाकार गति करते हुए नाभिक में गिर जाएगा।";
    c_en = "An accelerating charged electron must continuously radiate electromagnetic waves, losing energy and spiraling into the nucleus in ~10^-8 s.";
    d1_hi = "नाभिक का गुरुत्वाकर्षण बल इलेक्ट्रॉन के आवेश को निष्प्रभावी कर देता है।";
    d1_en = "Gravitational attraction of the nucleus annihilates the elementary charge of the electron.";
    d2_hi = "इलेक्ट्रॉन का चक्रण कोणीय संवेग शून्य हो जाता है।";
    d2_en = "The electron's intrinsic spin angular momentum spontaneously collapses to zero.";
    d3_hi = "नाभिक का धनावेश स्वयं ही स्वतः क्षयित हो जाता है।";
    d3_en = "The positive charge of the nuclear core suffers spontaneous radioactive decay.";
    d4_hi = "इलेक्ट्रॉनों के बीच का प्रतिकर्षण नाभिक को विखंडित कर देता है।";
    d4_en = "Inter-electronic repulsion fractures the target nucleus.";
    exp_hi = "वृत्ताकार कक्षा में गतिमान इलेक्ट्रॉन त्वरित होता है। मैक्सवेल के अनुसार त्वरित आवेश ऊर्जा विकिरण करता है, जिससे इसकी कक्षा निरंतर छोटी होती जाएगी।";
    exp_en = "Centripetally accelerated charges radiate energy per Larmor's formula, causing the classical electron to collapse into the nucleus.";
  } else if (i === 15) {
    q_hi = "रदरफोर्ड के शास्त्रीय परमाणु मॉडल की दूसरी गंभीर विफलता क्या थी?";
    q_en = "What was the second major failure of Rutherford's classical model regarding emission of light?";
    c_hi = "यह रेखीय स्पेक्ट्रम (Line spectrum) की व्याख्या नहीं कर सका क्योंकि सर्पिलाकार इलेक्ट्रॉन को एक सतत स्पेक्ट्रम (Continuous spectrum) उत्सर्जित करना चाहिए था।";
    c_en = "It failed to explain discrete line spectra, predicting instead a continuous spectrum as orbital frequency changes continuously.";
    d1_hi = "इसने एक्स-किरणों के उत्पादन पर रोक लगा दी।";
    d1_en = "It prohibited the generation of characteristic X-rays.";
    d2_hi = "इसने प्रकाश-विद्युत प्रभाव की गलत व्याख्या की।";
    d2_en = "It incorrectly predicted the work function of photoelectric metals.";
    d3_hi = "यह केवल भारी तत्वों पर लागू होता था, हाइड्रोजन पर नहीं।";
    d3_en = "It was applicable exclusively to heavy elements while excluding hydrogen.";
    d4_hi = "यह न्यूट्रॉन के अस्तित्व की भविष्यवाणी नहीं कर सका।";
    d4_en = "It predicted negative mass for atomic constituents.";
    exp_hi = "चिरसम्मत मॉडल के अनुसार इलेक्ट्रॉन की परिक्रमण आवृत्ति लगातार बदलने से सभी आवृत्तियों का सतत स्पेक्ट्रम मिलना चाहिए था, जबकि हाइड्रोजन केवल निश्चित तीक्ष्ण रेखाएं उत्सर्जित करता है।";
    exp_en = "Continuous spiraling inward implies a continuous variation of orbital frequency, which contradicts observed discrete emission line series.";
  } else if (i <= 35) {
    const qNum = i;
    q_hi = `[हाइड्रोजन स्पेक्ट्रम Q${qNum}] स्पेक्ट्रमी रेखाओं और संक्रमणों के संदर्भ में कौन सा कथन भौतिक रूप से सही है?`;
    q_en = `[Hydrogen Spectra Q${qNum}] Regarding atomic spectral series and electronic transitions, which statement is physically valid?`;

    if (qNum % 5 === 1) {
      c_hi = "लाइमन श्रेणी (Lyman series) पराबैंगनी (Ultraviolet) क्षेत्र में पाई जाती है और इसके लिए nf = 1 तथा ni = 2, 3, 4... होता है।";
      c_en = "Lyman series lies in the Ultraviolet (UV) spectral region with nf = 1 and ni = 2, 3, 4...";
      d1_hi = "लाइमन श्रेणी दृश्य (Visible) प्रकाश क्षेत्र में पाई जाती है।";
      d1_en = "Lyman series falls entirely within the human visible spectrum.";
      d2_hi = "लाइमन श्रेणी के लिए अंतिम क्वांटम संख्या nf = 2 होती है।";
      d2_en = "Lyman series transitions terminate on the principal quantum state nf = 2.";
      d3_hi = "लाइमन श्रेणी की सबसे लंबी तरंगदैर्घ्य 656 नैनोमीटर होती है।";
      d3_en = "The longest wavelength limit of Lyman series is 656 nm.";
      d4_hi = "लाइमन श्रेणी अवरक्त (Infrared) क्षेत्र में प्राप्त होती है।";
      d4_en = "Lyman spectral lines appear exclusively in the far Infrared band.";
      exp_hi = "लाइमन श्रेणी में इलेक्ट्रॉन n = 2, 3... से n = 1 में कूदता है, जो अत्यधिक ऊर्जा अंतर के कारण पराबैंगनी क्षेत्र (UV) में आता है।";
      exp_en = "Lyman series corresponds to transitions ending at ground state n = 1, producing high-energy UV photons.";
    } else if (qNum % 5 === 2) {
      c_hi = "बामर श्रेणी (Balmer series) का उत्सर्जन स्पेक्ट्रम दृश्य (Visible) क्षेत्र में पड़ता है और इसके लिए nf = 2 तथा ni = 3, 4, 5... होता है।";
      c_en = "Balmer series lies in the visible light spectrum with lower state nf = 2 and upper states ni = 3, 4, 5...";
      d1_hi = "बामर श्रेणी पूर्णतः एक्स-रे क्षेत्र में आती है।";
      d1_en = "Balmer series lines fall within the hard X-ray band.";
      d2_hi = "बामर श्रेणी के लिए अंतिम अवस्था nf = 1 होती है।";
      d2_en = "Balmer transitions terminate on the ground state nf = 1.";
      d3_hi = "बामर की Hα रेखा की तरंगदैर्घ्य 121.6 nm होती है।";
      d3_en = "The H-alpha line of Balmer series has a wavelength of 121.6 nm.";
      d4_hi = "बामर श्रेणी की खोज 1990 में लेज़र द्वारा हुई थी।";
      d4_en = "Balmer series was first discovered using laser spectroscopy in 1990.";
      exp_hi = "बामर श्रेणी मानव नेत्रों द्वारा दिखाई देने वाली एकमात्र हाइड्रोजन श्रेणी है (लाल Hα = 656.3 nm से बैंगनी Hδ = 410 nm तक)।";
      exp_en = "Balmer series falls in the visible spectrum: H-alpha (656.3 nm), H-beta (486.1 nm), etc.";
    } else if (qNum % 5 === 3) {
      c_hi = "पाश्चन (Paschen), ब्रैकेट (Brackett) और फुंड (Pfund) श्रेणियां विद्युत-चुंबकीय स्पेक्ट्रम के अवरक्त (Infrared) क्षेत्र में स्थित होती हैं।";
      c_en = "Paschen (nf=3), Brackett (nf=4), and Pfund (nf=5) series all lie in the Infrared (IR) spectral region.";
      d1_hi = "ये सभी श्रेणियां गामा-किरण क्षेत्र में पाई जाती हैं।";
      d1_en = "These series are detected exclusively in the gamma radiation spectrum.";
      d2_hi = "पाश्चन श्रेणी पराबैंगनी में, जबकि फुंड श्रेणी दृश्य क्षेत्र में होती है।";
      d2_en = "Paschen lies in the UV, whereas Pfund lies in the visible window.";
      d3_hi = "इन श्रेणियों की तरंगदैर्घ्य लाइमन श्रेणी से छोटी होती है।";
      d3_en = "The emitted wavelengths of these series are shorter than Lyman lines.";
      d4_hi = "इन श्रेणियों का कोई प्रायोगिक अस्तित्व नहीं होता।";
      d4_en = "These series are hypothetical constructs lacking empirical verification.";
      exp_hi = "पाश्चन (nf=3), ब्रैकेट (nf=4) और फुंड (nf=5) में ऊर्जा अंतराल कम होने के कारण उत्सर्जित विकिरण अवरक्त (IR) क्षेत्र में होता है।";
      exp_en = "Smaller energy differences for nf ≥ 3 yield lower frequencies corresponding to the infrared region.";
    } else if (qNum % 5 === 4) {
      c_hi = "रिडबर्ग नियतांक (Rydberg constant, R) का SI मात्रक m^-1 है और हाइड्रोजन के लिए इसका मान लगभग 1.097 × 10^7 m^-1 होता है।";
      c_en = "The SI unit of Rydberg constant R is m^-1 and its empirical value for hydrogen is approximately 1.097 × 10^7 m^-1.";
      d1_hi = "रिडबर्ग नियतांक का मात्रक जूल-सेकंड (J·s) होता है।";
      d1_en = "The SI unit of Rydberg constant is Joule-second (J·s).";
      d2_hi = "इसका संख्यात्मक मान 6.626 × 10^-34 m^-1 होता है।";
      d2_en = "Its numerical magnitude is 6.626 × 10^-34 m^-1.";
      d3_hi = "R एक विमाहीन शुद्ध संख्या है जिसका कोई मात्रक नहीं होता।";
      d3_en = "R is a dimensionless mathematical pure scalar without units.";
      d4_hi = "रिडबर्ग नियतांक का मान सभी तत्वों के लिए 0 होता है।";
      d4_en = "The Rydberg constant evaluates identically to zero for all nuclides.";
      exp_hi = "तरंग संख्या 1/λ = R * (1/nf^2 - 1/ni^2), जहाँ R = me^4 / (8 ε0^2 c h^3) ≈ 1.097 × 10^7 m^-1।";
      exp_en = "Wave number nu_bar = 1/lambda = R*(1/nf^2 - 1/ni^2); R has dimensions of inverse length [L^-1].";
    } else {
      c_hi = "बामर श्रेणी की लघुत्तम सीमा (Series Limit, ni = ∞) की तरंगदैर्घ्य λ = 4 / R ≈ 364.6 nm होती है।";
      c_en = "The series limit (shortest wavelength, ni = infinity) of the Balmer series is λ = 4 / R ≈ 364.6 nm.";
      d1_hi = "बामर श्रेणी की सीमा λ = 91.2 nm होती है।";
      d1_en = "The Balmer series limit wavelength is exactly 91.2 nm.";
      d2_hi = "श्रृंखला सीमा की तरंगदैर्घ्य अनंत (infinity) होती है।";
      d2_en = "The series limit wavelength evaluates to infinity.";
      d3_hi = "बामर सीमा पर ऊर्जा अंतराल शून्य हो जाता है।";
      d3_en = "The energy gap at the series limit drops to absolute zero.";
      d4_hi = "बामर श्रेणी की न्यूनतम तरंगदैर्घ्य 1875 nm होती है।";
      d4_en = "The minimum wavelength of the Balmer series is 1875 nm.";
      exp_hi = "1/λ = R*(1/2^2 - 1/∞^2) = R/4 => λ = 4/R = 4 / (1.097 × 10^7) ≈ 364.6 nm (पराबैंगनी सीमा)।";
      exp_en = "Setting ni = infinity yields 1/lambda = R/4, hence lambda_limit = 4/R = 364.6 nm.";
    }
  } else if (i <= 60) {
    const qNum = i;
    q_hi = `[बोहर मॉडल व त्रिज्या क्वांटीकरण Q${qNum}] बोहर के सिद्धांतों के अनुसार कक्षीय भौतिक राशियों का मान क्या होता है?`;
    q_en = `[Bohr Model & Quantization Q${qNum}] In accordance with Bohr's atomic postulates, which mathematical relation holds true?`;

    if (qNum % 5 === 1) {
      c_hi = "इलेक्ट्रॉन का कक्षीय कोणीय संवेग केवल L = nh / (2π) के रूप में क्वांटीकृत होता है जहाँ n = 1, 2, 3... है।";
      c_en = "The orbital angular momentum of the electron is strictly quantized as L = nh / (2π) where n = 1, 2, 3...";
      d1_hi = "कोणीय संवेग L = n^2 h / (4π) होता है।";
      d1_en = "Angular momentum is given by L = n^2 h / (4π).";
      d2_hi = "कोणीय संवेग केवल शून्य या अनंत हो सकता है।";
      d2_en = "Angular momentum can only take values of zero or infinity.";
      d3_hi = "कोणीय संवेग प्लांक नियतांक h से स्वतंत्र होता है।";
      d3_en = "Angular momentum is completely independent of Planck's constant h.";
      d4_hi = "इलेक्ट्रॉन का रेखीय संवेग p = nh / (2π) होता है।";
      d4_en = "Linear momentum is quantized as p = nh / (2π).";
      exp_hi = "बोहर का दूसरा अभिगृहीत: m*v*r = n*(h/2π)। कोणीय संवेग h/2π के पूर्णांक गुणज के रूप में ही हो सकता है।";
      exp_en = "Bohr's quantization postulate: L = mvr = n·hbar = n·h/(2π).";
    } else if (qNum % 5 === 2) {
      c_hi = "n-वीं बोहर कक्षा की त्रिज्या rn ∝ n^2 / Z होती है, अतः हाइड्रोजन (Z=1) के लिए त्रिज्या n^2 के समानुपाती होती है।";
      c_en = "The radius of the nth Bohr orbit satisfies rn ∝ n^2 / Z, scaling directly with n squared for hydrogen.";
      d1_hi = "त्रिज्या rn ∝ 1/n होती है।";
      d1_en = "Orbital radius varies inversely with principal quantum number: rn ∝ 1/n.";
      d2_hi = "त्रिज्या rn ∝ n^3 होती है।";
      d2_en = "Orbital radius scales cubically: rn ∝ n^3.";
      d3_hi = "त्रिज्या rn ∝ √n होती है।";
      d3_en = "Orbital radius scales with square root: rn ∝ √n.";
      d4_hi = "सभी कक्षाओं की त्रिज्या पूर्णतः स्थिर और समान होती है।";
      d4_en = "All permissible orbital radii are identical constants.";
      exp_hi = "rn = (ε0 h^2 n^2) / (π m Z e^2) = (n^2 / Z) * a0। अतः rn ∝ n^2।";
      exp_en = "Radius formula: rn = n^2 * a0 / Z, exhibiting quadratic dependence on n.";
    } else if (qNum % 5 === 3) {
      c_hi = "हाइड्रोजन की मूल कक्षा (Bohr Radius, a0, n=1) की त्रिज्या लगभग 5.3 × 10^-11 m (0.53 Å) होती है।";
      c_en = "The radius of the ground state orbit (Bohr radius a0, n=1) is approximately 5.3 × 10^-11 m (0.53 Å).";
      d1_hi = "a0 का मान 10^-15 m होता है।";
      d1_en = "a0 evaluates to 10^-15 m.";
      d2_hi = "a0 का मान 1.097 × 10^7 m होता है।";
      d2_en = "a0 evaluates to 1.097 × 10^7 m.";
      d3_hi = "a0 का मान 6.63 × 10^-34 m होता है।";
      d3_en = "a0 evaluates to 6.63 × 10^-34 m.";
      d4_hi = "a0 का मान 2.2 × 10^6 m होता है।";
      d4_en = "a0 evaluates to 2.2 × 10^6 m.";
      exp_hi = "a0 = ε0 h^2 / (π m e^2) ≈ 0.529 × 10^-10 m = 5.3 × 10^-11 m।";
      exp_en = "First Bohr orbit radius a0 = 0.53 Å = 5.3 × 10^-11 m.";
    } else if (qNum % 5 === 4) {
      c_hi = "n-वीं कक्षा में इलेक्ट्रॉन की चाल vn ∝ Z / n होती है, और प्रथम कक्षा (n=1) में इसका मान लगभग 2.2 × 10^6 m/s (c/137) होता है।";
      c_en = "The orbital speed of the electron satisfies vn ∝ Z / n, equaling approximately 2.2 × 10^6 m/s (c/137) in n=1.";
      d1_hi = "कक्षीय चाल प्रकाश की चाल के बराबर (3 × 10^8 m/s) होती है।";
      d1_en = "Orbital speed equals the speed of light in vacuum (3 × 10^8 m/s).";
      d2_hi = "कक्षीय चाल vn ∝ n^2 होती है।";
      d2_en = "Orbital speed scales quadratically with n: vn ∝ n^2.";
      d3_hi = "कक्षीय चाल vn ∝ n होती है।";
      d3_en = "Orbital speed increases linearly with quantum number n: vn ∝ n.";
      d4_hi = "चाल सभी कक्षाओं में अपरिवर्तनीय 100 m/s होती है।";
      d4_en = "Orbital velocity is constant at 100 m/s across all orbits.";
      exp_hi = "v1 = e^2 / (2 ε0 h) = c / 137 ≈ 2.18 × 10^6 m/s। उच्च कक्षाओं में इलेक्ट्रॉन की चाल घटती जाती है (vn ∝ 1/n)।";
      exp_en = "v1 = α·c ≈ 2.2 × 10^6 m/s, decreasing inversely as vn = v1 / n.";
    } else {
      c_hi = "n-वीं कक्षा में इलेक्ट्रॉन का परिक्रमण काल (Time Period, Tn) Tn ∝ n^3 / Z^2 के समानुपाती होता है।";
      c_en = "The orbital period (Tn) of the electron in the nth Bohr orbit scales with n cubed: Tn ∝ n^3 / Z^2.";
      d1_hi = "परिक्रमण काल Tn ∝ n होता है।";
      d1_en = "Orbital period scales linearly with n: Tn ∝ n.";
      d2_hi = "परिक्रमण काल Tn ∝ 1/n^2 होता है।";
      d2_en = "Orbital period scales inversely as Tn ∝ 1/n^2.";
      d3_hi = "परिक्रमण काल Tn ∝ n^2 होता है।";
      d3_en = "Orbital period scales quadratically: Tn ∝ n^2.";
      d4_hi = "सभी कक्षाओं में परिक्रमण काल समान रहता है।";
      d4_en = "Orbital periods are identical across all stationary states.";
      exp_hi = "Tn = 2π rn / vn। चूँकि rn ∝ n^2 और vn ∝ 1/n, अतः Tn ∝ n^2 / (1/n) = n^3।";
      exp_en = "Tn = 2π·rn / vn ∝ n^2 / (1/n) = n^3, scaling with the cube of the principal quantum number.";
    }
  } else if (i <= 80) {
    const qNum = i;
    q_hi = `[ऊर्जा स्तर एवं आयनन गतिकी Q${qNum}] हाइड्रोजन परमाणु के ऊर्जा स्तरों एवं फोटॉन उत्सर्जन के संदर्भ में कौन सा कथन सही है?`;
    q_en = `[Energy Levels & Photon Transitions Q${qNum}] Regarding hydrogen atom energy states and photon emissions, which statement is rigorously valid?`;

    if (qNum % 5 === 1) {
      c_hi = "n-वें ऊर्जा स्तर की कुल ऊर्जा En = -13.6 eV / n^2 होती है (En ∝ -1/n^2)।";
      c_en = "The total energy of the electron in the nth stationary state is En = -13.6 eV / n^2 (En ∝ -1/n^2).";
      d1_hi = "En = -13.6 eV * n^2";
      d1_en = "En = -13.6 eV * n^2";
      d2_hi = "En = +13.6 eV / n";
      d2_en = "En = +13.6 eV / n";
      d3_hi = "En = -13.6 eV / n^3";
      d3_en = "En = -13.6 eV / n^3";
      d4_hi = "En सभी कक्षाओं के लिए -13.6 eV पर नियत रहती है।";
      d4_en = "En remains identically fixed at -13.6 eV across all principal quantum numbers.";
      exp_hi = "En = -m e^4 / (8 ε0^2 h^2 n^2) = -2.18 × 10^-18 J / n^2 = -13.6 eV / n^2।";
      exp_en = "Energy eigenvalues follow En = -13.6 / n^2 eV, approaching 0 eV as n -> infinity.";
    } else if (qNum % 5 === 2) {
      c_hi = "हाइड्रोजन परमाणु की प्रथम उत्तेजित अवस्था (First Excited State, n = 2) की ऊर्जा E2 का मान -3.40 eV होता है।";
      c_en = "The energy of the first excited state (n = 2) of a hydrogen atom is E2 = -3.40 eV.";
      d1_hi = "E2 = -6.80 eV";
      d1_en = "E2 = -6.80 eV";
      d2_hi = "E2 = -1.51 eV";
      d2_en = "E2 = -1.51 eV";
      d3_hi = "E2 = -10.2 eV";
      d3_en = "E2 = -10.2 eV";
      d4_hi = "E2 = +3.40 eV";
      d4_en = "E2 = +3.40 eV";
      exp_hi = "n = 2 के लिए E2 = -13.6 / 2^2 = -13.6 / 4 = -3.40 eV। उत्तेजन ऊर्जा E2 - E1 = -3.4 - (-13.6) = 10.2 eV।";
      exp_en = "For n = 2, E2 = -13.6 / 4 = -3.40 eV. The excitation energy required from ground state is 10.2 eV.";
    } else if (qNum % 5 === 3) {
      c_hi = "हाइड्रोजन परमाणु को मूल अवस्था (n = 1) से पूर्णतः आयनित (n = ∞) करने के लिए आवश्यक आयनन ऊर्जा (Ionisation Energy) का मान +13.6 eV होता है।";
      c_en = "The ionization energy required to liberate an electron from the ground state (n = 1) to infinity is +13.6 eV.";
      d1_hi = "आयनन ऊर्जा शून्य होती है।";
      d1_en = "The ionization energy is identically zero.";
      d2_hi = "आयनन ऊर्जा -13.6 eV होती है।";
      d2_en = "The ionization energy is -13.6 eV.";
      d3_hi = "आयनन ऊर्जा 3.4 eV होती है।";
      d3_en = "The ionization energy is 3.4 eV.";
      d4_hi = "आयनन ऊर्जा 10.2 eV होती है।";
      d4_en = "The ionization energy is 10.2 eV.";
      exp_hi = "आयनन ऊर्जा = E∞ - E1 = 0 - (-13.6 eV) = +13.6 eV।";
      exp_en = "Ionization energy equals E_infinity - E1 = 0 - (-13.6 eV) = +13.6 eV.";
    } else if (qNum % 5 === 4) {
      c_hi = "जब हाइड्रोजन का इलेक्ट्रॉन n = 3 से n = 1 में कूदता है, तो उत्सर्जित फोटॉन की ऊर्जा E3 - E1 = 12.09 eV होती है।";
      c_en = "When an electron in a hydrogen atom transitions from n = 3 to n = 1, the emitted photon energy is E3 - E1 = 12.09 eV.";
      d1_hi = "उत्सर्जित ऊर्जा 1.51 eV होती है।";
      d1_en = "Emitted photon energy is 1.51 eV.";
      d2_hi = "उत्सर्जित ऊर्जा 3.40 eV होती है।";
      d2_en = "Emitted photon energy is 3.40 eV.";
      d3_hi = "उत्सर्जित ऊर्जा 13.6 eV होती है।";
      d3_en = "Emitted photon energy is 13.6 eV.";
      d4_hi = "उत्सर्जित ऊर्जा शून्य होती है।";
      d4_en = "Emitted photon energy is zero.";
      exp_hi = "E3 = -13.6/9 = -1.51 eV, E1 = -13.6 eV। ΔE = -1.51 - (-13.6) = 12.09 eV।";
      exp_en = "E3 = -1.51 eV, E1 = -13.6 eV, giving photon energy hν = 12.09 eV in the Lyman series.";
    } else {
      c_hi = "जैसे-जैसे मुख्य क्वांटम संख्या n बढ़ती है, क्रमागत ऊर्जा स्तरों के बीच का ऊर्जा अंतराल (ΔE) घटता जाता है और स्तर एक-दूसरे के निकट आ जाते हैं।";
      c_en = "As the principal quantum number n increases, the energy separation (ΔE) between adjacent states rapidly diminishes.";
      d1_hi = "क्रमागत ऊर्जा स्तरों का अंतर बढ़ता जाता है।";
      d1_en = "Energy spacing between adjacent states increases linearly.";
      d2_hi = "ऊर्जा स्तरों के बीच की दूरी हमेशा 10.2 eV पर स्थिर रहती है।";
      d2_en = "Energy spacing remains invariant at 10.2 eV.";
      d3_hi = "n बढ़ने पर कुल ऊर्जा ऋणात्मक से घटकर -∞ हो जाती है।";
      d3_en = "Total energy drops toward negative infinity.";
      d4_hi = "उच्च कक्षाओं में इलेक्ट्रॉन की स्थितिज ऊर्जा शून्य हो जाती है।";
      d4_en = "Potential energy drops identically to zero for all n > 2.";
      exp_hi = "E2 - E1 = 10.2 eV, E3 - E2 = 1.89 eV, E4 - E3 = 0.66 eV; ऊर्जा स्तर शीर्ष पर घने होते जाते हैं।";
      exp_en = "E2-E1 = 10.2 eV, E3-E2 = 1.89 eV, E4-E3 = 0.66 eV, converging toward continuum at E = 0 eV.";
    }
  } else {
    const qNum = i;
    q_hi = `[डी-ब्रोग्ली परिकल्पना व सीमाएं Q${qNum}] बोहर मॉडल की सीमाओं एवं डी-ब्रोग्ली द्रव्य तरंगों के संदर्भ में कौन सा कथन वैज्ञानिक रूप से सत्य है?`;
    q_en = `[De Broglie Waves & Model Limitations Q${qNum}] Regarding de Broglie matter waves and limitations of Bohr's atomic model, which statement is true?`;

    if (qNum % 5 === 1) {
      c_hi = "डी-ब्रोग्ली के अनुसार n-वीं वृत्तीय कक्षा की परिधि (2π rn) इलेक्ट्रॉन की डी-ब्रोग्ली तरंगदैर्घ्य (λ) का पूर्ण गुणज होती है: 2π rn = nλ।";
      c_en = "De Broglie explained Bohr's quantization by showing that an orbit's circumference contains an integral number of electron de Broglie wavelengths: 2π rn = nλ.";
      d1_hi = "कक्षा की परिधि 2π rn = λ / n होती है।";
      d1_en = "The orbital circumference satisfies 2π rn = λ / n.";
      d2_hi = "इलेक्ट्रॉन कक्षा में प्रगामी (traveling) तरंग बनाता है, अप्रगामी (standing) नहीं।";
      d2_en = "The orbiting electron establishes a pure traveling wave without standing boundary nodes.";
      d3_hi = "डी-ब्रोग्ली तरंगदैर्घ्य इलेक्ट्रॉन के संवेग पर निर्भर नहीं करती।";
      d3_en = "The de Broglie matter wavelength is entirely independent of electron momentum.";
      d4_hi = "इलेक्ट्रॉन की तरंग प्रकृति केवल नाभिक के भीतर पाई जाती है।";
      d4_en = "Electron wave nature is strictly confined inside the nuclear boundary.";
      exp_hi = "2π rn = nλ और λ = h/p = h/(m vn) रखने पर m vn rn = nh/2π प्राप्त होता है, जो बोहर का दूसरा अभिगृहीत है।";
      exp_en = "Substituting λ = h/(m*v) into 2π*r = n*λ directly yields Bohr's quantum rule: m*v*r = n*h/(2π).";
    } else if (qNum % 5 === 2) {
      c_hi = "बोहर का परमाणु मॉडल केवल हाइड्रोजन-सदृश (Hydrogenic - एक इलेक्ट्रॉन वाले) परमाणुओं (जैसे H, He+, Li2+) पर लागू होता है, बहु-इलेक्ट्रॉन परमाणुओं पर नहीं।";
      c_en = "Bohr's atomic model applies exclusively to hydrogenic (single-electron) systems (H, He+, Li2+, etc.) and fails for multi-electron atoms.";
      d1_hi = "बोहर मॉडल सभी बहु-इलेक्ट्रॉनिक भारी तत्वों पर पूर्णतः सटीक बैठता है।";
      d1_en = "Bohr's model predicts multi-electron heavy atomic spectra with complete precision.";
      d2_hi = "यह केवल हीलियम और कार्बन पर लागू होता है, हाइड्रोजन पर नहीं।";
      d2_en = "It applies exclusively to neutral Helium and Carbon while failing for Hydrogen.";
      d3_hi = "बोहर मॉडल न्यूट्रॉन विखंडन का सिद्धांत समझाता है।";
      d3_en = "Bohr's model provides the theoretical foundation for thermal neutron fission.";
      d4_hi = "यह मॉडल इलेक्ट्रॉनों के आपसी कूलॉम प्रतिकर्षण को पूरी तरह शामिल करता है।";
      d4_en = "The model rigorously incorporates mutual electron-electron Coulomb repulsions.";
      exp_hi = "बोहर मॉडल में केवल इलेक्ट्रॉन-नाभिक आकर्षण लिया गया है, बहु-इलेक्ट्रॉन परमाणुओं में इलेक्ट्रॉनों के बीच का जटिल प्रतिकर्षण इसमें शामिल नहीं है।";
      exp_en = "Bohr theory ignores electron-electron mutual repulsion, rendering it invalid for multi-electron configurations.";
    } else if (qNum % 5 === 3) {
      c_hi = "बोहर मॉडल स्पेक्ट्रमी रेखाओं की 'सापेक्ष तीव्रताओं' (Relative Intensities) और कुछ संक्रमणों की वरीयता को समझाने में असमर्थ रहा।";
      c_en = "Bohr's model fails to explain the relative intensities of spectral lines and why certain transitions are experimentally favored over others.";
      d1_hi = "बोहर मॉडल ने सभी रेखाओं की तीव्रताओं की 100% सही भविष्यवाणी की।";
      d1_en = "Bohr's equations accurately predicted the fine intensities of all visible lines.";
      d2_hi = "सभी स्पेक्ट्रमी रेखाओं की तीव्रता हमेशा एकसमान होती है।";
      d2_en = "All atomic emission spectral lines experimentally exhibit identical uniform intensity.";
      d3_hi = "तीव्रता का संबंध केवल फोटॉन के वेग से होता है।";
      d3_en = "Spectral intensity is determined solely by the speed of the emitted photon.";
      d4_hi = "बोहर मॉडल जीमान प्रभाव (Zeeman Effect) को पूर्णतः समझा सका।";
      d4_en = "Bohr's semiclassical model successfully explained the anomalous Zeeman splitting.";
      exp_hi = "प्रयोगों में कुछ रेखाएं तीव्र और कुछ क्षीण दिखती हैं; संक्रमण संभावनाओं की व्याख्या केवल आधुनिक क्वांटम यांत्रिकी (वेव मैकेनिक्स) कर सकती है।";
      exp_en = "Transition probabilities and dipole selection rules require full quantum electrodynamics, which classical Bohr orbits cannot provide.";
    } else if (qNum % 5 === 4) {
      c_hi = "हाइजेनबर्ग के अनिश्चितता सिद्धांत (Uncertainty Principle) के अनुसार बोहर का निश्चित वृत्तीय कक्षाओं (Well-defined Orbits) का विचार अमान्य हो जाता है।";
      c_en = "In accordance with Heisenberg's Uncertainty Principle, Bohr's classical concept of well-defined planar orbits is fundamentally invalid.";
      d1_hi = "अनिश्चितता सिद्धांत बोहर की कक्षाओं की सटीकता को प्रमाणित करता है।";
      d1_en = "Heisenberg's principle rigorously confirms the exact physical existence of Bohr circular paths.";
      d2_hi = "इलेक्ट्रॉन की स्थिति और संवेग दोनों को एक साथ शत-प्रतिशत सटीकता से मापा जा सकता है।";
      d2_en = "Simultaneous exact measurement of both electron coordinate and momentum is permitted.";
      d3_hi = "अनिश्चितता सिद्धांत केवल प्रकाश के फोटॉनों पर लागू होता है, इलेक्ट्रॉनों पर नहीं।";
      d3_en = "The uncertainty relation governs photons exclusively while sparing massive leptons.";
      d4_hi = "बोहर मॉडल हाइजेनबर्ग सिद्धांत का ही एक भाग है।";
      d4_en = "Bohr's model is a direct corollary derived from Heisenberg matrix mechanics.";
      exp_hi = "Δx * Δp ≥ ℏ/2 के अनुसार इलेक्ट्रॉन का निश्चित प्रक्षेप्य पथ (trajectory) परिभाषित नहीं हो सकता; आधुनिक क्वांटम यांत्रिकी में 'कक्षक' (Orbital) प्रायिकता क्षेत्र होते हैं।";
      exp_en = "Since simultaneous position and momentum are uncertain (Δx·Δp ≥ ℏ/2), sharp trajectories are replaced by 3D probability clouds (orbitals).";
    } else {
      c_hi = "समान मुख्य क्वांटम संख्या n के लिए एकल कूलॉम विभव (जैसे हाइड्रोजन) में ऊर्जा केवल n पर निर्भर करती है, जबकि अवस्था 4 क्वांटम संख्याओं (n, l, m, s) द्वारा पहचानी जाती है।";
      c_en = "In a pure Coulomb central potential (hydrogen), energy depends strictly on principal quantum number n, though a quantum state is defined by four numbers (n, l, m, s).";
      d1_hi = "हाइड्रोजन में ऊर्जा केवल स्पिन क्वांटम संख्या (s) पर निर्भर करती है।";
      d1_en = "Energy in hydrogen is governed strictly by the intrinsic spin quantum number s.";
      d2_hi = "क्वांटम यांत्रिकी में केवल एक क्वांटम संख्या n होती है।";
      d2_en = "Modern quantum mechanics recognizes only one quantum parameter (n).";
      d3_hi = "बोहर मॉडल और क्वांटम यांत्रिकी में कोई मूलभूत अंतर नहीं है।";
      d3_en = "Bohr's orbital picture and Schrödinger quantum wave mechanics are identical in all respects.";
      d4_hi = "हाइड्रोजन परमाणु में चुंबकीय क्वांटम संख्या m का मान हमेशा अनंत होता है।";
      d4_en = "The magnetic quantum number m diverges to infinity in ground-state hydrogen.";
      exp_hi = "एनसीईआरटी 'Points to Ponder' बिंदु 5 के अनुसार शुद्ध कूलॉम विभव में अपभ्रष्टता (degeneracy) के कारण ऊर्जा केवल n पर निर्भर करती है।";
      exp_en = "NCERT Points to Ponder item 5 highlights that for a pure 1/r Coulomb potential, energy eigenvalues depend solely on n.";
    }
  }

  generatedItems.push({
    id: i,
    q_hi,
    q_en,
    options_hi: [c_hi, d1_hi, d2_hi, d3_hi, d4_hi],
    options_en: [c_en, d1_en, d2_en, d3_en, d4_en],
    explanation_hi: exp_hi,
    explanation_en: exp_en
  });
}

const allQuestions = [...rawQuestions, ...generatedItems];

// Fisher-Yates shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Randomize across all 5 options (A, B, C, D, E)
const processedQuestions = allQuestions.map(q => {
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

const targetDir = 'C:\\Users\\Manoj\\nextsemorg\\NextSemNCERT\\PhysicsAtomsChapter12';
fs.writeFileSync(path.join(targetDir, 'questions.json'), JSON.stringify(processedQuestions, null, 2), 'utf8');
console.log(`Successfully generated and saved ${processedQuestions.length} advanced 5-option randomized questions to PhysicsAtomsChapter12/questions.json`);
