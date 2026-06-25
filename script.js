const QUESTIONS_DATA = [
  {
    "id": "L1_Q01",
    "lecture": "Lecture 1",
    "topic": "Fundamental concepts",
    "subtopic": "What is digitalization?",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "Which of the following statements best describes the difference between digitization and digitalization?",
    "options": [
      "Digitization involves social and cultural transformations, while digitalization is mere analog-to-digital conversion.",
      "Digitization is the technical process of converting analog information into digital bits, while digitalization is the process of integrating digital formats into social and economic life.",
      "Digitization and digitalization are synonymous terms used interchangeably in communication studies.",
      "Digitization applies only to text, while digitalization applies to all forms of media."
    ],
    "correct_answers": [1],
    "explanation": "Digitization refers to the technical conversion of analog information to digital bits. Digitalization goes beyond that, involving social, economic, and cultural transformations by integrating digital formats into activities.",
    "difficulty": "easy",
    "source_file": "IntroDMC2_Lecture1_Script (1).pdf",
    "source_page": 16,
    "source_type": "lecture_slide",
    "tags": ["lecture1", "digitization", "digitalization"]
  },
  {
    "id": "L1_Q02",
    "lecture": "Lecture 1",
    "topic": "Communication Models",
    "subtopic": "Linear Model",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "In the Linear / Transmission Model of Communication by Shannon & Weaver, what is the role of 'noise'?",
    "options": [
      "It represents the audience's feedback to the sender.",
      "It is the process by which the receiver decodes the message.",
      "It is the interference that can distort or block parts of the message as it travels through a channel.",
      "It is the shared context that allows communicators to understand each other."
    ],
    "correct_answers": [2],
    "explanation": "Noise refers to the interference in the channel that can distort or block parts of the message during transmission.",
    "difficulty": "medium",
    "source_file": "IntroDMC2_Lecture1_Script (1).pdf",
    "source_page": 24,
    "source_type": "lecture_slide",
    "tags": ["lecture1", "shannon-weaver", "transmission model", "noise"]
  },
  {
    "id": "L1_Q03",
    "lecture": "Lecture 1",
    "topic": "Communication Models",
    "subtopic": "Interactional Model",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "Which of the following elements distinguish Schramm's Interactional/Transactional model from Shannon & Weaver's Linear model?",
    "options": [
      "The inclusion of a transmitter and receiver.",
      "The emphasis on feedback and circularity.",
      "The concept of 'Field of experience' shared between communicators.",
      "The assumption of a passive audience."
    ],
    "correct_answers": [1, 2],
    "explanation": "Schramm's model added feedback, circularity (two-way process), and the idea that communicators must have an overlapping 'field of experience' to understand each other. It specifically moves away from the idea of a 'passive audience'.",
    "difficulty": "medium",
    "source_file": "IntroDMC2_Lecture1_Script (1).pdf",
    "source_page": 31,
    "source_type": "lecture_slide",
    "tags": ["lecture1", "schramm", "interactional model", "transactional model"]
  },
  {
    "id": "L1_Q04",
    "lecture": "Lecture 1",
    "topic": "Communication Models",
    "subtopic": "Lasswell's Formula",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "Lasswell's formula of communication (1948) breaks down the communication process. Which of the following correctly orders the components of this formula?",
    "options": [
      "Who -> Says What -> In Which Channel -> To Whom -> With What Effect",
      "Sender -> Encoder -> Channel -> Decoder -> Receiver",
      "Who -> To Whom -> In Which Channel -> Says What -> With What Effect",
      "Source -> Noise -> Channel -> Receiver -> Effect"
    ],
    "correct_answers": [0],
    "explanation": "Lasswell's formula is: Who (communicator), Says What (content), In Which Channel (media), To Whom (audience), With What Effect (effects analysis).",
    "difficulty": "easy",
    "source_file": "IntroDMC2_Lecture1_Script (1).pdf",
    "source_page": 36,
    "source_type": "lecture_slide",
    "tags": ["lecture1", "lasswell", "communication formula"]
  },
  {
    "id": "L2_Q01",
    "lecture": "Lecture 2",
    "topic": "Datafication",
    "subtopic": "Characteristics",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "According to Flensburg & Lomborg (2021), which of the following are characteristics of datafication?",
    "options": [
      "Standardization",
      "Typification",
      "Personalization",
      "Anonymization"
    ],
    "correct_answers": [0, 1, 2],
    "explanation": "The characteristics of datafication discussed include Standardization, Typification, Personalization, Optimization, and Commodification. Anonymization is not listed as a core characteristic in this context.",
    "difficulty": "medium",
    "source_file": "SoSe26_IntroDMC2_Lecture2_PDF.pdf",
    "source_page": 19,
    "source_type": "lecture_slide",
    "tags": ["lecture2", "datafication", "characteristics"]
  },
  {
    "id": "L2_Q02",
    "lecture": "Lecture 2",
    "topic": "Datafication",
    "subtopic": "Economic Perspective",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "How do digital platforms primarily generate value from personal data?",
    "options": [
      "By selling hardware devices to access their platforms.",
      "Through targeted advertising.",
      "By charging users a monthly subscription fee for basic access.",
      "Through algorithmic personalization and predictive analytics."
    ],
    "correct_answers": [1, 3],
    "explanation": "Platforms generate value through targeted advertising, algorithmic personalization, and predictive analytics. Users often 'pay' for free services with their data and attention, rather than money.",
    "difficulty": "easy",
    "source_file": "SoSe26_IntroDMC2_Lecture2_PDF.pdf",
    "source_page": 15,
    "source_type": "lecture_slide",
    "tags": ["lecture2", "datafication", "economic perspective", "targeted advertising"]
  },
  {
    "id": "L2_Q03",
    "lecture": "Lecture 2",
    "topic": "Algorithms",
    "subtopic": "Algorithmic Curation",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What is the primary function of 'public relevance algorithms' in the context of algorithmic curation?",
    "options": [
      "To ensure that all users see exactly the same information to maintain a unified public sphere.",
      "To select and prioritize what information is relevant to users' participation in public life.",
      "To fact-check user-generated content before it is published.",
      "To prevent users from forming strong social bonds online."
    ],
    "correct_answers": [1],
    "explanation": "Public relevance algorithms play a crucial role in selecting and curating what information is deemed relevant to users, acting as new gatekeepers.",
    "difficulty": "medium",
    "source_file": "SoSe26_IntroDMC2_Lecture2_PDF.pdf",
    "source_page": 27,
    "source_type": "lecture_slide",
    "tags": ["lecture2", "algorithms", "algorithmic curation"]
  },
  {
    "id": "L2_Q04",
    "lecture": "Lecture 2",
    "topic": "Algorithms",
    "subtopic": "Studying Algorithms Empirically",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "Why is it difficult for researchers to study platform algorithms empirically?",
    "options": [
      "Because algorithms are static and rarely change.",
      "Because their exact logic is publicly disclosed and too complex to understand.",
      "Because algorithms operate as 'black boxes' and their outcomes depend on multiple dynamic signals.",
      "Because users do not interact with algorithms frequently enough to gather data."
    ],
    "correct_answers": [2],
    "explanation": "Algorithms are difficult to study because they are proprietary 'black boxes', are dynamic and constantly updated, and their outcomes depend on complex, multiple signals.",
    "difficulty": "medium",
    "source_file": "SoSe26_IntroDMC2_Lecture2_PDF.pdf",
    "source_page": 32,
    "source_type": "lecture_slide",
    "tags": ["lecture2", "algorithms", "empirical research", "black box"]
  },
  {
    "id": "L2_Q05",
    "lecture": "Lecture 2",
    "topic": "Filter Bubbles and Echo Chambers",
    "subtopic": "Critiques",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "Scholars have raised several counterarguments against the idea that we are all living in strict 'filter bubbles' or 'echo chambers'. Which of the following are valid counterarguments according to the lecture?",
    "options": [
      "People often seek supporting information but seldom actively avoid challenging information.",
      "A digital choice (e.g., clicking a link) does not necessarily reveal an individual's true preference.",
      "Algorithms are now designed to intentionally expose users to opposing viewpoints at all times.",
      "Politics is only a small part of people's lives and different media fulfill different needs."
    ],
    "correct_answers": [0, 1, 3],
    "explanation": "Scholars argue that people don't necessarily avoid challenging info, digital choices don't perfectly map to preferences, and politics is only a small part of media use. There is no claim that algorithms are specifically designed to expose users to opposing viewpoints.",
    "difficulty": "hard",
    "source_file": "SoSe26_IntroDMC2_Lecture2_PDF.pdf",
    "source_page": 37,
    "source_type": "lecture_slide",
    "tags": ["lecture2", "filter bubbles", "echo chambers", "critique"]
  },
  {
    "id": "L4_Q01",
    "lecture": "Lecture 4",
    "topic": "Digital Citizenship",
    "subtopic": "Citizenship Models",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "In the 'representative liberal' theory of democracy, what is considered the primary role of citizens?",
    "options": [
      "To engage in continuous deliberation and social movements.",
      "To remain largely passive and choose representatives during elections.",
      "To create 'free spaces' for marginalized individuals.",
      "To bypass traditional gatekeepers and communicate directly with politicians."
    ],
    "correct_answers": [1],
    "explanation": "In the representative liberal model, elites participate actively, while citizens play a more passive role, primarily choosing their representatives at elections.",
    "difficulty": "easy",
    "source_file": "WiSe2025_Intro DMC2_4_slides only.pdf",
    "source_page": 6,
    "source_type": "lecture_slide",
    "tags": ["lecture4", "digital citizenship", "representative liberal"]
  },
  {
    "id": "L4_Q02",
    "lecture": "Lecture 4",
    "topic": "Digital Citizenship",
    "subtopic": "Slacktivism",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What does recent research indicate regarding 'slacktivism' (low-cost symbolic online actions)?",
    "options": [
      "It completely replaces more consequential offline forms of activism.",
      "It has no real-world consequences and only serves to distract voters.",
      "It tends to complement offline actions rather than substitute them.",
      "It is only effective when used by traditional political elites."
    ],
    "correct_answers": [2],
    "explanation": "Studies suggest that those active online are often active offline too, meaning 'slacktivism' tends to complement rather than replace offline participation.",
    "difficulty": "medium",
    "source_file": "WiSe2025_Intro DMC2_4_slides only.pdf",
    "source_page": 14,
    "source_type": "lecture_slide",
    "tags": ["lecture4", "slacktivism", "participation"]
  },
  {
    "id": "L4_Q03",
    "lecture": "Lecture 4",
    "topic": "Political Campaigning",
    "subtopic": "Data-driven campaigning",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "According to Roemmele & Gibson (2020), what are characteristics of a 'Subversive Campaign'?",
    "options": [
      "It relies on carefully controlled, tested, and data-driven methods.",
      "It relies on the spontaneous opinions of a leader figure.",
      "It focuses on emotions and may use misinformation.",
      "It aims to demobilize or misinform as a counterweight to traditional media."
    ],
    "correct_answers": [1, 2, 3],
    "explanation": "A 'Subversive Campaign' is characterized by spontaneous leader opinions, focus on emotions/misinformation, and aims to demobilize. Option 'a' describes a 'Scientific Campaign'.",
    "difficulty": "medium",
    "source_file": "WiSe2025_Intro DMC2_4_slides only.pdf",
    "source_page": 24,
    "source_type": "lecture_slide",
    "tags": ["lecture4", "campaigning", "subversive campaign"]
  },
  {
    "id": "L4_Q04",
    "lecture": "Lecture 4",
    "topic": "Political Campaigning",
    "subtopic": "Campaign Effects",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What did the meta-analysis by Kalla & Broockman (2017) conclude about the persuasive effects of political campaigns in general elections?",
    "options": [
      "Campaigns have a massive effect on converting voters to new ways of thinking.",
      "The best estimate of the persuasive effects of campaign contact on candidate choice is close to zero.",
      "Campaigns are highly effective at manipulating citizens' judgments regarding specific policies.",
      "Online campaigning is significantly more effective than offline campaigning."
    ],
    "correct_answers": [1],
    "explanation": "Kalla & Broockman found that the best estimate of persuasive effects of campaign contact in general elections is zero; campaigns tend to reinforce orientations and mobilize, rather than persuade.",
    "difficulty": "medium",
    "source_file": "WiSe2025_Intro DMC2_4_slides only.pdf",
    "source_page": 25,
    "source_type": "lecture_slide",
    "tags": ["lecture4", "campaign effects", "persuasion"]
  },
  {
    "id": "L4_Q05",
    "lecture": "Lecture 4",
    "topic": "Misinformation",
    "subtopic": "Definitions",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "In the context of the lecture, what distinguishes 'disinformation' from 'misinformation'?",
    "options": [
      "Disinformation is spread intentionally to cause harm, while misinformation is spread unintentionally.",
      "Disinformation only occurs on social media, while misinformation occurs in traditional media.",
      "Misinformation contradicts scientific consensus, while disinformation is a matter of political opinion.",
      "There is no difference; the terms are entirely synonymous."
    ],
    "correct_answers": [0],
    "explanation": "Misinformation refers to unintentionally spreading false information, whereas disinformation involves the intentional fabrication or manipulation of content to deceive or cause harm.",
    "difficulty": "easy",
    "source_file": "WiSe2025_Intro DMC2_4_slides only.pdf",
    "source_page": 49,
    "source_type": "lecture_slide",
    "tags": ["lecture4", "misinformation", "disinformation"]
  },
  {
    "id": "L5_Q01",
    "lecture": "Lecture 5",
    "topic": "Interpersonal Consequences",
    "subtopic": "Social Displacement Hypothesis",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What is the core assumption of the 'social displacement hypothesis'?",
    "options": [
      "Digital media use expands our social networks and increases face-to-face contact.",
      "Digital media use 'inevitably' displaces face-to-face contact with close friends and family, leading to lower well-being.",
      "Face-to-face contact is no longer necessary for healthy relationships due to multimodal communication.",
      "People use digital media primarily to seek social support from strangers rather than close ties."
    ],
    "correct_answers": [1],
    "explanation": "The social displacement hypothesis assumes that greater internet use displaces time spent in face-to-face contact with strong ties, thereby degrading relationships and well-being.",
    "difficulty": "easy",
    "source_file": "SoSe2026_Intro_5_Relationships.pdf",
    "source_page": 9,
    "source_type": "lecture_slide",
    "tags": ["lecture5", "social displacement", "well-being"]
  },
  {
    "id": "L5_Q02",
    "lecture": "Lecture 5",
    "topic": "Social Capital",
    "subtopic": "Bonding vs. Bridging",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "Which of the following describes 'bridging' social capital?",
    "options": [
      "It connects diverse individuals with different backgrounds.",
      "It involves inward-looking, homogeneous groups.",
      "It relies on 'weak ties' to provide new opportunities and novel information.",
      "It is primarily focused on emotional and financial support for survival."
    ],
    "correct_answers": [0, 2],
    "explanation": "Bridging capital connects diverse individuals (weak ties) and helps people 'get ahead' by providing new opportunities. Bonding capital involves homogeneous groups (strong ties) and provides emotional support.",
    "difficulty": "medium",
    "source_file": "SoSe2026_Intro_5_Relationships.pdf",
    "source_page": 38,
    "source_type": "lecture_slide",
    "tags": ["lecture5", "social capital", "bridging", "bonding", "weak ties"]
  },
  {
    "id": "L5_Q03",
    "lecture": "Lecture 5",
    "topic": "Affordances",
    "subtopic": "Definition",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "In the context of technology, how is an 'affordance' best understood?",
    "options": [
      "As a strict technological determinism where design forces specific behaviors.",
      "As the perceived actual or imagined properties that enable and constrain specific uses.",
      "As the financial cost required to access a specific platform.",
      "As the legal regulations governing a digital platform's content."
    ],
    "correct_answers": [1],
    "explanation": "Affordances are perceived properties (emerging from technological, social, and contextual relations) that enable and constrain specific uses, rather than forcing behavior.",
    "difficulty": "medium",
    "source_file": "SoSe2026_Intro_5_Relationships.pdf",
    "source_page": 47,
    "source_type": "lecture_slide",
    "tags": ["lecture5", "affordances", "technology"]
  },
  {
    "id": "L5_Q04",
    "lecture": "Lecture 5",
    "topic": "Parasocial Relationships",
    "subtopic": "Definitions",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What is the difference between a parasocial interaction and a parasocial relationship?",
    "options": [
      "A parasocial interaction requires mutual communication, while a parasocial relationship is one-sided.",
      "A parasocial interaction is a feeling that a character directly speaks to you during media consumption, while a parasocial relationship is a long-term association with a character.",
      "Parasocial interactions only happen offline, while parasocial relationships happen online.",
      "There is no difference; the terms are synonymous."
    ],
    "correct_answers": [1],
    "explanation": "Parasocial interaction refers to the immediate feeling during consumption, whereas a parasocial relationship refers to a long-term, one-sided association built over time.",
    "difficulty": "medium",
    "source_file": "SoSe2026_Intro_5_Relationships.pdf",
    "source_page": 76,
    "source_type": "lecture_slide",
    "tags": ["lecture5", "parasocial", "relationships"]
  },
  {
    "id": "L5_R01",
    "lecture": "Lecture 5 Reading",
    "topic": "Online Disinhibition",
    "subtopic": "Suler's Six Factors",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "According to Suler (2004), which of the following are factors that contribute to the online disinhibition effect?",
    "options": [
      "Dissociative Anonymity",
      "Solipsistic Introjection",
      "Asynchronicity",
      "Information Asymmetry"
    ],
    "correct_answers": [0, 1, 2],
    "explanation": "Suler identifies 6 factors: Dissociative Anonymity, Invisibility, Asynchronicity, Solipsistic Introjection, Dissociative Imagination, and Minimization of Authority. Information Asymmetry is not one of them.",
    "difficulty": "medium",
    "source_file": "Suler - 2004 - The Online Disinhibition Effect.pdf",
    "source_page": 2,
    "source_type": "reading",
    "tags": ["lecture5", "suler", "online disinhibition"]
  },
  {
    "id": "L6_Q01",
    "lecture": "Lecture 6",
    "topic": "Well-Being",
    "subtopic": "Hedonistic vs. Eudaimonic",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "Which of the following best describes 'eudaimonic well-being'?",
    "options": [
      "Experiencing purely positive emotions and an absence of negative feelings.",
      "Striving for meaning, autonomy, personal development, and the 'good life'.",
      "The temporary satisfaction derived from watching entertaining videos.",
      "Maximizing the amount of time spent online."
    ],
    "correct_answers": [1],
    "explanation": "Eudaimonic well-being focuses on meaning, self-realization, and personal growth, whereas hedonistic well-being focuses on pleasure and absence of negative emotions.",
    "difficulty": "easy",
    "source_file": "Sitzung6_Individual Consequences_Slidesonly.pdf",
    "source_page": 16,
    "source_type": "lecture_slide",
    "tags": ["lecture6", "well-being", "eudaimonic"]
  },
  {
    "id": "L6_Q02",
    "lecture": "Lecture 6",
    "topic": "Privacy",
    "subtopic": "Privacy Calculus",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What is the central mechanism of the 'privacy calculus' model?",
    "options": [
      "People blindly disclose information without thinking about the consequences.",
      "People engage in a rudimentary cost-benefit analysis before disclosing personal information online.",
      "People completely stop using digital services if they perceive any privacy risk.",
      "People only share information when forced by the platform's design."
    ],
    "correct_answers": [1],
    "explanation": "The privacy calculus model posits that individuals actively weigh the perceived costs (risks) against the anticipated benefits (entertainment, relevance) before disclosing data.",
    "difficulty": "medium",
    "source_file": "Sitzung6_Individual Consequences_Slidesonly.pdf",
    "source_page": 64,
    "source_type": "lecture_slide",
    "tags": ["lecture6", "privacy", "privacy calculus"]
  },
  {
    "id": "L6_Q03",
    "lecture": "Lecture 6",
    "topic": "Privacy",
    "subtopic": "Privacy Paradox",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What does the 'privacy paradox' describe?",
    "options": [
      "The fact that privacy policies are too long for anyone to read.",
      "The discrepancy between people expressing high privacy concerns yet continuing to disclose large amounts of personal information online.",
      "The ability to remain completely anonymous while using real-name social networks.",
      "The phenomenon where platforms promise privacy but sell data anyway."
    ],
    "correct_answers": [1],
    "explanation": "The privacy paradox refers to the contradiction between users' stated privacy concerns and their actual data-sharing behaviors online.",
    "difficulty": "easy",
    "source_file": "Sitzung6_Individual Consequences_Slidesonly.pdf",
    "source_page": 75,
    "source_type": "lecture_slide",
    "tags": ["lecture6", "privacy", "privacy paradox"]
  },
  {
    "id": "L6_Q04",
    "lecture": "Lecture 6",
    "topic": "Information Processing",
    "subtopic": "Limited Capacity Model",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "According to the limited capacity model of mediated message processing (Lang, 2000), why do people experience information overload?",
    "options": [
      "Because individuals have infinite cognitive resources but poor time management.",
      "Because our cognitive ability to encode, store, and retrieve messages is limited.",
      "Because continuous partial attention (multitasking) depletes our processing capacity.",
      "Because all digital information is inherently too complex to understand."
    ],
    "correct_answers": [1, 2],
    "explanation": "The model states that humans are information processors with limited capacity. Multitasking and overexposure deplete this capacity, leading to overload. Information is not inherently too complex.",
    "difficulty": "medium",
    "source_file": "Sitzung6_Individual Consequences_Slidesonly.pdf",
    "source_page": 51,
    "source_type": "lecture_slide",
    "tags": ["lecture6", "information processing", "overload"]
  },
  {
    "id": "L6_R01",
    "lecture": "Lecture 6 Reading",
    "topic": "Living Well with Media",
    "subtopic": "Digital Flourishing",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "How do Raney et al. (2020) differentiate 'digital flourishing' from simple 'digital well-being'?",
    "options": [
      "Digital flourishing requires complete abstinence from social media.",
      "Digital flourishing is a broader concept that involves mindful usage patterns, personal growth, and thriving with media, beyond just maintaining well-being.",
      "Digital flourishing only focuses on the hedonic enjoyment of media.",
      "There is no difference; the authors use the terms interchangeably."
    ],
    "correct_answers": [1],
    "explanation": "Raney et al. describe digital flourishing as a multi-categorical approach characterized by mindful, intentional usage, personal growth, and thriving, which is broader than merely maintaining subjective well-being.",
    "difficulty": "medium",
    "source_file": "Raney et al (2020) Living Well with Media in the Digital Age.pdf",
    "source_page": 6,
    "source_type": "reading",
    "tags": ["lecture6", "raney", "digital flourishing"]
  },
  {
    "id": "L7_Q01",
    "lecture": "Lecture 7",
    "topic": "Regulation",
    "subtopic": "GDPR & DSA",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "Which of the following regulatory actions are introduced by the EU's Digital Services Act (DSA)?",
    "options": [
      "Requiring large platforms to conduct risk assessments for algorithms.",
      "Banning targeted advertising to minors.",
      "Allowing fines up to 4% of global turnover specifically for failing to provide data portability.",
      "Prohibiting the use of dark patterns and manipulative tactics online."
    ],
    "correct_answers": [0, 1, 3],
    "explanation": "The DSA introduces risk assessments, bans targeted advertising to minors, and prohibits dark patterns. The 4% fine for data violations (like portability) is tied to the GDPR, not specifically the DSA's core new mechanisms.",
    "difficulty": "hard",
    "source_file": "WiSe2026_IntroDMC2_Lecture7.pdf",
    "source_page": 11,
    "source_type": "lecture_slide",
    "tags": ["lecture7", "regulation", "DSA", "GDPR"]
  },
  {
    "id": "L7_Q02",
    "lecture": "Lecture 7",
    "topic": "Regulation",
    "subtopic": "AI Act",
    "question_type": "multiple_choice",
    "multi_select": true,
    "question": "Under the EU's Artificial Intelligence Act, which of the following AI practices are deemed an 'unacceptable risk' and are therefore banned?",
    "options": [
      "Social scoring for public and private purposes.",
      "AI assessments for medical treatment.",
      "Individual predictive policing based solely on profiling.",
      "Real-time remote biometric identification in public spaces."
    ],
    "correct_answers": [0, 2, 3],
    "explanation": "Social scoring, predictive policing based on profiling, and real-time biometric identification in public spaces are banned (unacceptable risk). AI for medical treatment is considered 'high risk' and strictly regulated, but not outright banned.",
    "difficulty": "hard",
    "source_file": "WiSe2026_IntroDMC2_Lecture7.pdf",
    "source_page": 23,
    "source_type": "lecture_slide",
    "tags": ["lecture7", "regulation", "AI Act"]
  },
  {
    "id": "L7_Q03",
    "lecture": "Lecture 7",
    "topic": "Media Literacy",
    "subtopic": "Skills",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "According to Potter (2022), which category of media literacy skills involves 'analysis, evaluation, and understanding meaning'?",
    "options": [
      "Exposure skills",
      "Information processing skills",
      "Production skills",
      "Social skills"
    ],
    "correct_answers": [1],
    "explanation": "Potter categorizes analysis, evaluation, and understanding meaning under 'Information processing skills'.",
    "difficulty": "easy",
    "source_file": "WiSe2026_IntroDMC2_Lecture7.pdf",
    "source_page": 33,
    "source_type": "lecture_slide",
    "tags": ["lecture7", "media literacy", "skills"]
  },
  {
    "id": "L7_Q04",
    "lecture": "Lecture 7",
    "topic": "Platform Governance",
    "subtopic": "Definition",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "What does 'platform governance' primarily refer to?",
    "options": [
      "The laws passed by national governments to tax digital platforms.",
      "How platforms create and enforce their own rules to manage content, behavior, data, and algorithms.",
      "The technical maintenance of server infrastructure.",
      "The process of users voting on which content should be removed."
    ],
    "correct_answers": [1],
    "explanation": "Platform governance refers to the ways in which private platforms govern users' experiences by creating and enforcing their own community guidelines, moderation rules, and algorithms.",
    "difficulty": "medium",
    "source_file": "WiSe2026_IntroDMC2_Lecture7.pdf",
    "source_page": 27,
    "source_type": "lecture_slide",
    "tags": ["lecture7", "platform governance"]
  },
  {
    "id": "L7_Q05",
    "lecture": "Lecture 7",
    "topic": "Media Literacy",
    "subtopic": "Intervention Studies",
    "question_type": "multiple_choice",
    "multi_select": false,
    "question": "In the study by van Erkel et al. (2024) on news literacy messages (NLMs), what was the main finding regarding the effectiveness of different frames?",
    "options": [
      "NLMs only worked if they strictly used a 'fake news' frame.",
      "NLMs had a negative spill-over effect, causing people to distrust reliable news.",
      "Mixed frames ('fake and reliable news') performed particularly well in helping users correctly classify both fake and reliable news.",
      "NLMs were completely ineffective at combating disinformation."
    ],
    "correct_answers": [2],
    "explanation": "The study found that NLMs generally lead to more accuracy without spill-over effects, and that 'mixed frames' perform particularly well in teaching users to classify both types of news correctly.",
    "difficulty": "hard",
    "source_file": "WiSe2026_IntroDMC2_Lecture7.pdf",
    "source_page": 49,
    "source_type": "lecture_slide",
    "tags": ["lecture7", "media literacy", "intervention", "fake news"]
  }
];

let allQuestions = [];
let filteredQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let mode = 'practice';
let mistakes = new Set();
let userAnswers = {}; // Track answers per question index for back navigation

// DOM Elements
const controlsDiv = document.getElementById('controls');
const quizContainer = document.getElementById('quiz-container');
const resultsContainer = document.getElementById('results-container');
const optionsForm = document.getElementById('options-form');
const feedbackContainer = document.getElementById('feedback-container');

document.addEventListener('DOMContentLoaded', () => {
    allQuestions = QUESTIONS_DATA;
    console.log("Loaded questions:", allQuestions.length);

    document.getElementById('start-btn').addEventListener('click', startQuiz);
    document.getElementById('submit-btn').addEventListener('click', submitAnswer);
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('prev-btn').addEventListener('click', prevQuestion);
    document.getElementById('reset-btn').addEventListener('click', resetQuiz);
    document.getElementById('home-btn').addEventListener('click', goHome);
    document.getElementById('restart-btn').addEventListener('click', goHome);
});

function startQuiz() {
    mode = document.getElementById('mode-select').value;
    const lectureFilter = document.getElementById('lecture-filter').value;
    const diffFilter = document.getElementById('difficulty-filter').value;

    if (mode === 'review') {
        filteredQuestions = allQuestions.filter(q => mistakes.has(q.id));
        if (filteredQuestions.length === 0) {
            alert("No mistakes to review yet!");
            return;
        }
    } else {
        filteredQuestions = allQuestions.filter(q => {
            return (lectureFilter === 'all' || q.lecture === lectureFilter) &&
                   (diffFilter === 'all' || q.difficulty === diffFilter);
        });
    }

    if (filteredQuestions.length === 0) {
        alert("No questions match these filters.");
        return;
    }

    // Shuffle questions
    filteredQuestions.sort(() => Math.random() - 0.5);

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = {};
    
    controlsDiv.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    document.getElementById('total-q-num').textContent = filteredQuestions.length;
    
    loadQuestion();
}

function loadQuestion() {
    feedbackContainer.classList.add('hidden');
    document.getElementById('submit-btn').classList.remove('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    
    const q = filteredQuestions[currentQuestionIndex];
    document.getElementById('current-q-num').textContent = currentQuestionIndex + 1;
    
    document.getElementById('q-lecture').textContent = q.lecture;
    document.getElementById('q-topic').textContent = q.topic;
    document.getElementById('q-difficulty').textContent = q.difficulty.toUpperCase();
    
    document.getElementById('question-text').textContent = q.question;
    
    const hint = document.getElementById('multi-select-hint');
    hint.textContent = "(1, 2, or 3 answers may be correct — select all that you think are correct)";

    optionsForm.innerHTML = '';
    
    q.options.forEach((optText, index) => {
        const label = document.createElement('label');
        label.className = 'option-label';
        
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.name = 'answer';
        input.value = index;
        
        label.appendChild(input);
        label.appendChild(document.createTextNode(optText));
        optionsForm.appendChild(label);
    });

    // Restore previous selection if user navigated back
    if (userAnswers[currentQuestionIndex] !== undefined) {
        const prev = userAnswers[currentQuestionIndex];
        prev.selected.forEach(idx => {
            const input = optionsForm.querySelector(`input[value="${idx}"]`);
            if (input) input.checked = true;
        });
        // If already answered, show feedback again in practice/review mode
        if (prev.submitted && (mode === 'practice' || mode === 'review')) {
            showFeedback(prev.isCorrect, q);
        }
        if (prev.submitted) {
            document.getElementById('submit-btn').classList.add('hidden');
            document.getElementById('next-btn').classList.remove('hidden');
        }
    }

    // Update prev button state
    const prevBtn = document.getElementById('prev-btn');
    prevBtn.disabled = currentQuestionIndex === 0;
}

function submitAnswer() {
    const q = filteredQuestions[currentQuestionIndex];
    const selectedInputs = Array.from(document.querySelectorAll('input[name="answer"]:checked'));
    
    if (selectedInputs.length === 0) {
        alert("Please select an answer!");
        return;
    }

    const selectedValues = selectedInputs.map(i => parseInt(i.value)).sort();
    const correctValues = [...q.correct_answers].sort();
    
    // Per-option scoring: +1 for each correct selection/non-selection, -0.5 for each wrong one
    // Match exact set for isCorrect flag
    let isCorrect = JSON.stringify(selectedValues) === JSON.stringify(correctValues);

    // Calculate points for this question (max 2 per question to reach 40 total from 20 questions)
    let questionPoints = 0;
    for (let i = 0; i < q.options.length; i++) {
        const wasSelected = selectedValues.includes(i);
        const isAnswer = correctValues.includes(i);
        if (wasSelected && isAnswer) {
            questionPoints += 1; // correct selection
        } else if (wasSelected && !isAnswer) {
            questionPoints -= 0.5; // incorrect selection
        }
        // not selected + not correct = no penalty (correct non-selection)
        // not selected + correct = missed, no points
    }
    questionPoints = Math.max(0, questionPoints); // min 0 per question
    score += questionPoints;

    if (!isCorrect) {
        mistakes.add(q.id);
    } else {
        mistakes.delete(q.id);
    }

    // Save the user's answer
    userAnswers[currentQuestionIndex] = {
        selected: selectedValues,
        submitted: true,
        isCorrect: isCorrect
    };

    // Provide feedback based on mode
    if (mode === 'practice' || mode === 'review') {
        showFeedback(isCorrect, q);
    } else {
        // Exam mode: no feedback, go directly to next
        nextQuestion();
    }
}

function showFeedback(isCorrect, q) {
    document.getElementById('submit-btn').classList.add('hidden');
    document.getElementById('next-btn').classList.remove('hidden');
    
    feedbackContainer.classList.remove('hidden', 'feedback-correct', 'feedback-incorrect');
    
    if (isCorrect) {
        feedbackContainer.classList.add('feedback-correct');
        document.getElementById('feedback-title').textContent = "Correct!";
    } else {
        feedbackContainer.classList.add('feedback-incorrect');
        document.getElementById('feedback-title').textContent = "Incorrect!";
    }

    document.getElementById('feedback-explanation').textContent = q.explanation;
    document.getElementById('source-file').textContent = q.source_file;
    document.getElementById('source-page').textContent = q.source_page || "N/A";
    
    // Highlight correct answers visually
    const labels = document.querySelectorAll('.option-label');
    q.correct_answers.forEach(idx => {
        labels[idx].style.backgroundColor = '#d4edda';
        labels[idx].style.borderColor = '#28a745';
    });
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < filteredQuestions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function resetQuiz() {
    if (confirm('Are you sure you want to reset the quiz? Your progress will be lost.')) {
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = {};
        loadQuestion();
    }
}

function goHome() {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    controlsDiv.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = {};
}

function endQuiz() {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    
    const maxPoints = filteredQuestions.length * 2; // 2 points max per question
    const finalScore = Math.round(score * 10) / 10; // round to 1 decimal
    const percentage = Math.round((finalScore / maxPoints) * 100);
    const passed = percentage >= 52.5; // 21/40 = 52.5% needed to pass
    
    const scoreDisplay = document.getElementById('score-display');
    scoreDisplay.innerHTML = `
        <div>${finalScore} / ${maxPoints} points</div>
        <div style="font-size: 1rem; color: #7f8c8d; margin-top: 5px;">(${percentage}%)</div>
        <div style="font-size: 1.2rem; margin-top: 10px; color: ${passed ? '#27AE60' : '#E74C3C'};">
            ${passed ? '✅ PASSED' : '❌ NOT PASSED (need ≥52.5%)'}
        </div>
    `;
}
