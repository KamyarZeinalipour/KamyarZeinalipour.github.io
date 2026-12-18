/* Content for kamyarzeinalipour.github.io
   Publication records follow the Google Scholar profile (read November 2026).
   Citation counts are the Scholar counts on that date. */

export const PROFILE = {
  name: "Kamyar Zeinalipour",
  role: "Postdoctoral researcher, DIISM, University of Siena",
  scholar: "https://scholar.google.com/citations?user=RewxhZwAAAAJ",
  github: "https://github.com/KamyarZeinalipour",
  huggingface: "https://huggingface.co/Kamyar-zeinalipour",
  linkedin: "https://www.linkedin.com/in/kamyarzeinalipour",
  orcid: "https://orcid.org/0009-0006-3014-2511",
  email: "kamyar.zeinalipour2@unisi.it",
  scholarRead: "November 2026",
};

/* The hero grid. Words come from the research itself; every clue links to the
   paper or the released code it names. Geometry: 11 rows, 9 columns. */
export const PUZZLE = {
  rows: 11,
  cols: 9,
  entries: [
    { word: "FARSI", r: 0, c: 3, dir: "A",
      clue: "Language of the FarSense benchmark and the TalkFa dialogue corpus",
      href: "https://github.com/KamyarZeinalipour/FarSense", hrefLabel: "FarSense on GitHub" },
    { word: "SINDHI", r: 0, c: 6, dir: "D",
      clue: "Low-resource language taught to reason step by step at LoResLM 2026",
      href: "https://aclanthology.org/2026.loreslm-1.22/", hrefLabel: "Read the paper" },
    { word: "GRAPH", r: 1, c: 8, dir: "D",
      clue: "Knowledge structure that goes to text and back again, ACL 2026",
      href: "https://aclanthology.org/2026.acl-industry.140/", hrefLabel: "Read the paper" },
    { word: "HINT", r: 2, c: 2, dir: "D",
      clue: "What MultiHint-9K produces for students, nine thousand times over",
      href: "https://github.com/KamyarZeinalipour/MultiHint-9K", hrefLabel: "MultiHint-9K on GitHub" },
    { word: "QUIZ", r: 3, c: 0, dir: "A",
      clue: "Turkish educational ones, generated automatically for ISPR 2024",
      href: "https://arxiv.org/abs/2406.03397", hrefLabel: "Read the paper" },
    { word: "PROTEIN", r: 4, c: 4, dir: "D",
      clue: "Designed with language models at the Language and Molecules workshop",
      href: "https://aclanthology.org/2024.langmol-1.5/", hrefLabel: "Read the paper" },
    { word: "TURKISH", r: 5, c: 2, dir: "A",
      clue: "Crossword puzzles were generated in this language for AIED 2024",
      href: "https://arxiv.org/abs/2405.07035", hrefLabel: "Read the paper" },
    { word: "SIENA", r: 5, c: 7, dir: "D",
      clue: "City and university where all of this was built",
      href: "https://sailab.diism.unisi.it/people/kamyar-zeinalipour", hrefLabel: "SAILab profile" },
    { word: "LORA", r: 6, c: 0, dir: "D",
      clue: "Low-rank adapters behind most of the released models",
      href: "https://huggingface.co/Kamyar-zeinalipour", hrefLabel: "Models on Hugging Face" },
    { word: "TOKEN", r: 7, c: 4, dir: "A",
      clue: "Its probability gives the surprisal that predicts how hard a clue is",
      href: "https://github.com/KamyarZeinalipour/Crossword-Surprisal", hrefLabel: "Crossword Surprisal on GitHub" },
    { word: "ARABIC", r: 9, c: 0, dir: "A",
      clue: "ArabIcros, ArabicSense and Shawarma Chats all work in it",
      href: "https://aclanthology.org/2025.wacl-1.1/", hrefLabel: "Read ArabicSense" },
  ],
};

/* Systems and products, as opposed to papers. Every claim here is checkable at
   the link beside it. */
export const BUILT = [
  {
    name: "Villanova2",
    kind: "Open European language models, Villanova.AI, November 2026",
    body: "The second generation of Villanova, released in November 2026: a dense 2.4B and a 15.5B mixture of experts with 3.9B active parameters, a 131k-token context, and base, instruction-tuned and vision-language versions, for English, Italian, German, Spanish and French. Open weights and documented open data. All four cite Multi-SFT, our paper on permissively licensed multilingual instruction data.",
    links: [
      { href: "https://huggingface.co/collections/VillanovaAI/villanova2-6adf59f613d86d7ccbd654fa", label: "Villanova2 models" },
      { href: "https://arxiv.org/abs/2610.22086", label: "Multi-SFT paper" },
    ],
  },
  {
    name: "Tildea",
    kind: "Product I run",
    body: "Paste a job posting and Tildea writes a resume for it from your own profile, then checks every claim against what you actually said you have done and removes anything you did not. It scores the result the way an applicant tracking system reads it, and handles cover letters and interview prep for the same job.",
    links: [{ href: "https://tildea.ai", label: "tildea.ai" }],
  },
  {
    name: "Villanova, first generation",
    kind: "Open European language models, Villanova.AI, 2025 to 2026",
    body: "The first Villanova models: a 2B model released as a preview in December 2025 and as Villanova-2B-2603 in March 2026, with base, instruction-tuned and vision-language versions for the same five languages. I built Villanova-SFT-2603, its instruction-tuning data: 1,711,114 conversations, curated, deduplicated and language-checked, released under Apache 2.0.",
    links: [
      { href: "https://huggingface.co/collections/VillanovaAI/villanova-2603-69cbcb03a570c5feae0b91a1", label: "Villanova-2B-2603" },
      { href: "https://huggingface.co/datasets/VillanovaAI/villanova-sft-2603", label: "Villanova-SFT-2603 dataset" },
      { href: "https://huggingface.co/collections/VillanovaAI/villanova-2512-preview-6953ffa8283974a6e0668070", label: "2512 Preview" },
    ],
  },
  {
    name: "Emission forecasting at Baker Hughes",
    kind: "Deployed industrial system",
    body: "Models that predict the carbon monoxide and nitrogen oxide output of gas turbines, served as an API handling over a million predictions a day, which cut tuning time by a fifth. Two papers came out of it, one on the models and one on adaptive forecasting.",
    links: [
      { href: "https://doi.org/10.1007/978-981-95-4072-3_21", label: "Emission prediction paper" },
      { href: "https://doi.org/10.1109/AIMLSystems67835.2025.11331232", label: "Adaptive forecasting paper" },
    ],
  },
  {
    name: "Educational crossword generator",
    kind: "Research system, four languages",
    body: "Turns a passage of course material into a crossword: pick the answers, write a clue for each with a fine-tuned model, then build the grid. It runs in Italian, Arabic, Turkish and English, and the clue models and data are public. The playable crossword on this site was made the same way.",
    links: [
      { href: "crossword.html", label: "Play the crossword" },
      { href: "https://github.com/KamyarZeinalipour/Italian-Text-to-Crosswords", label: "Italian" },
      { href: "https://github.com/KamyarZeinalipour/Arabic-Text-to-Crosswords", label: "Arabic" },
      { href: "https://github.com/KamyarZeinalipour/CW_Clue_Gen_tr", label: "Turkish" },
    ],
  },
  {
    name: "Educational Tutor",
    kind: "Demo on Hugging Face Spaces",
    body: "Give it a piece of educational text and it splits it into subtopics, writes questions for each, simulates students with different profiles answering them, grades the answers, and prescribes homework with a short study summary per student. It runs on your own OpenAI key.",
    links: [{ href: "https://huggingface.co/spaces/Kamyar-zeinalipour/Educational_Tutor", label: "Open the demo" }],
  },
  {
    name: "ts2g",
    kind: "Python package",
    body: "Turns a time series into a graph, as a natural visibility, horizontal visibility or quantile graph, so that graph neural networks can classify signals such as ECGs. It came out of my master's thesis.",
    links: [
      { href: "https://pypi.org/project/ts2g/", label: "PyPI" },
      { href: "https://github.com/k4my4r/ts2g", label: "Code on GitHub" },
    ],
  },
  {
    name: "Human evaluation interfaces",
    kind: "Annotation tools",
    body: "The interfaces native speakers used to rate generated material: Arabic crossword clues for the Arabic crossword paper, and Persian multiple-choice questions for PersianMCQ-Instruct. Released so the human evaluations can be repeated.",
    links: [
      { href: "https://github.com/KamyarZeinalipour/HumanAnnotation-UI-Ar-Text-To-Cross", label: "Arabic clues" },
      { href: "https://github.com/KamyarZeinalipour/HumanAnnotation-UI-PMCQ", label: "Persian questions" },
    ],
  },
  {
    name: "Seventeen research releases",
    kind: "Open code and models",
    body: "Every paper with code has one repository and one model collection, cross-linked, with the datasets and adapters that produced the numbers in the tables. Most are LoRA adapters, so the results can be reproduced on a single GPU.",
    links: [{ href: "research.html#code", label: "See all of them" }],
  },
];

/* Lines of work. Open European LLMs comes first: it is the largest piece of work. */
export const TOPICS = {
  llm: "Open European LLMs",
  edu: "Educational content",
  lang: "Multilingual benchmarks",
  sci: "Science and industry",
  ling: "Linguistics and evaluation",
};

export const PAPERS = [
  { y: 2026, t: "MultiHint-9K: Orchestrating Human and AI Agency for Scalable Pedagogical Hint Generation",
    a: "K. Zeinalipour, A. Sadeghi, G. Angelini, L. Rigutini, M. Gori, M. Maggini",
    v: "AIED 2026 workshops, CEUR 4248", c: 0, topics: ["edu"],
    link: "https://ceur-ws.org/Vol-4248/short11.pdf",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/multihint-9k-aied-2026-6af4875966cf330a922a1d87",
    code: "https://github.com/KamyarZeinalipour/MultiHint-9K" },
  { y: 2026, t: "PharmaQA.IT: an Italian dataset for Q&A in the pharmaceutical domain",
    a: "K. Zeinalipour, A. Zugarini, A. Zanollo, L. Rigutini",
    v: "EACL 2026, industry track", c: 0, topics: ["sci"],
    link: "https://aclanthology.org/2026.eacl-industry.70/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/pharmaqait-eacl-2026-6af48b09756c4d246ff52887",
    code: "https://github.com/KamyarZeinalipour/PharmaQA.IT" },
  { y: 2026, t: "Enabling Structured Reasoning in Sindhi with Culturally Grounded Instruction Tuning",
    a: "M. Mehak, K. Zeinalipour, P. Soomro, C. Chesi, M. Gori, M. Maggini",
    v: "LoResLM 2026", c: 0, topics: ["lang"],
    link: "https://aclanthology.org/2026.loreslm-1.22/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/sindhi-reasoning-instruct-loreslm-2026-6af467d9e0f19e13ad2d14c0",
    code: "https://github.com/KamyarZeinalipour/Sindhi-Reasoning" },
  { y: 2026, t: "From Graph to Text and Back: Semantic Fidelity in Automated Industrial Knowledge Graphs",
    a: "K. Zeinalipour, S. Severini, A. Borghini, S. Cardarelli, M. Maggini, M. Gori",
    v: "ACL 2026, industry track", c: 1, topics: ["sci"],
    link: "https://aclanthology.org/2026.acl-industry.140/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/from-graph-to-text-and-back-acl-2026-6af4841166cf330a92294b6c",
    code: "https://github.com/KamyarZeinalipour/round-trip-kg" },
  { y: 2026, t: "PharMistral: Drug generation for novel protein targets by Mistral Large Language Model",
    a: "A. Bendjeddou, K. Zeinalipour, D. Bardou, M. Maggini, F. Scarselli, M. Bianchini",
    v: "Computer Methods and Programs in Biomedicine Update 10", c: 1, topics: ["sci"],
    link: "https://doi.org/10.1016/j.cmpbup.2026.100257",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/pharmistral-cmpb-update-2026-6af48fca521e8481db608782",
    code: "https://github.com/KamyarZeinalipour/PharMistral" },
  { y: 2026, t: "TalkFa: A Unified Benchmark for Farsi Dialogue Generation and Understanding",
    a: "N. Jamshidi, K. Zeinalipour, F. Akbari, M. Bianchini, M. Maggini, M. Gori",
    v: "Preprint, arXiv:2609.01810", c: 0, topics: ["lang"],
    link: "https://arxiv.org/abs/2609.01810",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/talkfa-arxiv-2026-6af47769e8cfcf8046fcb449",
    code: "https://github.com/KamyarZeinalipour/TalkFa" },
  { y: 2026, t: "Multi-SFT: Permissively-Licensed Multilingual Instruction-Following",
    a: "D. Baiamonte, K. Zeinalipour, E. Fano, S. Simonazzi, A. Zugarini",
    v: "Preprint, arXiv:2610.22086", c: 0, topics: ["llm"],
    hf: "https://huggingface.co/collections/VillanovaAI/villanova2-6adf59f613d86d7ccbd654fa",
    link: "https://arxiv.org/abs/2610.22086" },
  { y: 2026, t: "Elections go bananas: A First Large-scale Multilingual Study of Pluralia Tantum using LLMs",
    a: "E. Spaziani, K. Zeinalipour, P. Cassotti, N. Tahmasebi",
    v: "EACL 2026", c: 2, topics: ["ling"],
    link: "https://aclanthology.org/2026.eacl-long.308/" },
  { y: 2026, t: "Challenging the Abilities of Large Language Models in Italian: a Community Initiative",
    a: "M. Nissim, D. Croce, V. Patti, P. Basile and the CALAMITA community",
    v: "Italian Journal of Computational Linguistics", c: 3, topics: ["ling"],
    link: "https://arxiv.org/abs/2512.04759" },
  { y: 2026, t: "Iterative In-Context Learning to Enhance LLMs Abstract Reasoning: The Case-Study of Algebraic Tasks",
    a: "S. Fioravanti, M. Zavatteri, R. Confalonieri, K. Zeinalipour, P. Frazzetto and others",
    v: "ACM SAC 2026", c: 0, topics: ["ling"],
    link: "https://doi.org/10.1145/3748522.3779772" },
  { y: 2026, t: "Application of Machine Learning Models for Carbon Monoxide and Nitrogen Oxides Emission Prediction in Gas Turbines",
    a: "K. Zeinalipour, L. Barriere, D. Ghelardi, M. Gori",
    v: "Neural Networks: Overview of Current Theories and Applications, Springer", c: 6, topics: ["sci"],
    link: "https://doi.org/10.1007/978-981-95-4072-3_21" },

  { y: 2025, t: "FarSense: A Comprehensive Commonsense Benchmark and Evaluation Framework for the Farsi Language",
    a: "K. Zeinalipour, N. Jamshidi, S. Hejazi, M. Maggini, M. Bianchini, S. Paoletti, M. Gori",
    v: "IJCNLP-AACL 2025", c: 0, topics: ["lang"],
    link: "https://aclanthology.org/2025.ijcnlp-long.187/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/farsense-ijcnlp-aacl-2025-6af4553f756c4d246fe7f56c",
    code: "https://github.com/KamyarZeinalipour/FarSense" },
  { y: 2025, t: "Shawarma Chats: A Benchmark Dialogue and Evaluation Platter in Egyptian, Maghrebi and Modern Standard Arabic — A Triple-Dialect Feast for Hungry Language Models",
    a: "K. Zeinalipour, M. Z. Saad, O. Attafi, M. Maggini, M. Gori",
    v: "ArabicNLP 2025", c: 4, topics: ["lang"],
    link: "https://aclanthology.org/2025.arabicnlp-main.39/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/shawarmachats-arabicnlp-2025-6af4656eda045ed7cfc001d3",
    code: "https://github.com/KamyarZeinalipour/Shawarma-Chats" },
  { y: 2025, t: "ArabicSense: A Benchmark for Evaluating Commonsense Reasoning in Arabic with Large Language Models",
    a: "S. Lamsiyah, K. Zeinalipour, S. El-amrany, M. Brust, M. Maggini, P. Bouvry and others",
    v: "WACL-4 2025", c: 7, topics: ["lang"],
    link: "https://aclanthology.org/2025.wacl-1.1/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/arabicsense-wacl-4-2025-6af47f5fabd9b1da26dbccd7",
    code: "https://github.com/KamyarZeinalipour/ArabicSense" },
  { y: 2025, t: "PersianMCQ-Instruct: A Comprehensive Resource for Generating Multiple-Choice Questions in Persian",
    a: "K. Zeinalipour, N. Jamshidi, F. Akbari, M. Maggini, M. Bianchini, M. Gori",
    v: "LoResLM 2025", c: 4, topics: ["lang", "edu"],
    link: "https://aclanthology.org/2025.loreslm-1.27/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/persianmcq-instruct-loreslm-2025-6af481273fff746c25e21f62",
    code: "https://github.com/KamyarZeinalipour/Persian_MCQ" },
  { y: 2025, t: "From Arabic Text to Puzzles: LLM-Driven Development of Arabic Educational Crosswords",
    a: "K. Zeinalipour, M. Z. Saad, M. Maggini, M. Gori",
    v: "LoResLM 2025", c: 6, topics: ["edu"],
    link: "https://arxiv.org/abs/2501.11035",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/arabic-educational-crosswords-6af46e6797758d5046eb4f39",
    code: "https://github.com/KamyarZeinalipour/Arabic-Text-to-Crosswords" },
  { y: 2025, t: "Surprisal and Crossword Clues Difficulty: Evaluating Linguistic Processing between LLMs and Humans",
    a: "T. Iaquinta, A. Zanollo, A. Fusco, K. Zeinalipour, C. Chesi",
    v: "CLiC-it 2025", c: 2, topics: ["ling"],
    link: "https://aclanthology.org/2025.clicit-1.50/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/crossword-surprisal-clic-it-2025-6af48f0683bca5a52cf4f5fe",
    code: "https://github.com/KamyarZeinalipour/Crossword-Surprisal" },
  { y: 2025, t: "Italian Crossword Generator: An In-depth Linguistic Analysis in Educational Word Puzzles",
    a: "K. Zeinalipour, T. Iaquinta, A. Zanollo, G. Angelini, L. Rigutini, M. Maggini, M. Gori",
    v: "Italian Journal of Computational Linguistics 11", c: 2, topics: ["edu", "ling"],
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/italian-educational-crosswords-6af486926814a362675d7c9a",
    code: "https://github.com/KamyarZeinalipour/Italian-Text-to-Crosswords",
    link: "https://doi.org/10.17454/ijcol111.03" },
  { y: 2025, t: "Adaptive NOx Emissions Forecasting for Gas Turbines via Dynamic PCA-Driven Clustering",
    a: "K. Zeinalipour, L. Barriere, D. Ghelardi, M. Gori",
    v: "AI-ML-Systems 2025", c: 0, topics: ["sci"],
    link: "https://doi.org/10.1109/AIMLSystems67835.2025.11331232" },

  { y: 2024, t: "Clue-Instruct: Text-Based Clue Generation for Educational Crossword Puzzles",
    a: "A. Zugarini, K. Zeinalipour, S. S. Kadali, M. Maggini, M. Gori, L. Rigutini",
    v: "LREC-COLING 2024", c: 25, topics: ["edu"],
    link: "https://aclanthology.org/2024.lrec-main.297/" },
  { y: 2024, t: "Automating Turkish Educational Quiz Generation Using Large Language Models",
    a: "K. Zeinalipour, Y. G. Keptiğ, M. Maggini, M. Gori",
    v: "ISPR 2024", c: 20, topics: ["edu"],
    link: "https://arxiv.org/abs/2406.03397",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/turkish-educational-quiz-generation-ispr-2024-6af4852f9293af6e63c1acda",
    code: "https://github.com/KamyarZeinalipour/Turkish_Quiz_Generator" },
  { y: 2024, t: "A Turkish Educational Crossword Puzzle Generator",
    a: "K. Zeinalipour, Y. G. Keptiğ, M. Maggini, L. Rigutini, M. Gori",
    v: "AIED 2024", c: 10, topics: ["edu"],
    link: "https://arxiv.org/abs/2405.07035",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/turkish-educational-crosswords-aied-2024-6af4852ff9a91556f58237ca",
    code: "https://github.com/KamyarZeinalipour/CW_Clue_Gen_tr" },
  { y: 2024, t: "Harnessing LLMs for Educational Content-Driven Italian Crossword Generation",
    a: "K. Zeinalipour, A. Fusco, A. Zanollo, M. Maggini, M. Gori",
    v: "CLiC-it 2024", c: 9, topics: ["edu"],
    link: "https://aclanthology.org/2024.clicit-1.110/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/italian-educational-crosswords-6af486926814a362675d7c9a",
    code: "https://github.com/KamyarZeinalipour/Italian-Text-to-Crosswords" },
  { y: 2024, t: "Design Proteins Using Large Language Models: Enhancements and Comparative Analyses",
    a: "K. Zeinalipour, N. Jamshidi, M. Bianchini, M. Maggini, M. Gori",
    v: "Language + Molecules @ ACL 2024", c: 9, topics: ["sci"],
    link: "https://aclanthology.org/2024.langmol-1.5/",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/design-proteins-using-llms-langmol-2024-6af48a0e6814a362675e4dc6",
    code: "https://github.com/KamyarZeinalipour/protein-design-LLMs" },
  { y: 2024, t: "Advancing Student Writing Through Automated Syntax Feedback",
    a: "K. Zeinalipour, M. Mehak, F. Parsamotamed, M. Maggini, M. Gori",
    v: "AIEER 2024", c: 5, topics: ["edu"],
    link: "https://arxiv.org/abs/2501.07740",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/automated-syntax-feedback-aieer-2024-6af487599293af6e63c227f9",
    code: "https://github.com/KamyarZeinalipour/Essay-Syntax-Feedback" },
  { y: 2024, t: "ECWCA, Educational Crossword Clues Answering: A CALAMITA Challenge",
    a: "A. Zugarini, K. Zeinalipour, A. Fusco, A. Zanollo",
    v: "CLiC-it 2024", c: 5, topics: ["ling"],
    link: "https://aclanthology.org/2024.clicit-1.138/" },

  { y: 2023, t: "ArabIcros: AI-Powered Arabic Crossword Puzzle Generation for Educational Applications",
    a: "K. Zeinalipour, M. Z. Saad, M. Maggini, M. Gori",
    v: "ArabicNLP @ EMNLP 2023", c: 15, topics: ["edu"],
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/arabic-educational-crosswords-6af46e6797758d5046eb4f39",
    code: "https://github.com/KamyarZeinalipour/Arabic-Text-to-Crosswords",
    link: "https://aclanthology.org/2023.arabicnlp-1.23/" },
  { y: 2023, t: "Italian Crossword Generator: Enhancing Education through Interactive Word Puzzles",
    a: "K. Zeinalipour, T. Iaquinta, A. Zanollo, G. Angelini, L. Rigutini, M. Maggini, M. Gori",
    v: "CLiC-it 2023", c: 18, topics: ["edu"],
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/italian-educational-crosswords-6af486926814a362675d7c9a",
    code: "https://github.com/KamyarZeinalipour/Italian-Text-to-Crosswords",
    link: "https://arxiv.org/abs/2311.15723" },
  { y: 2023, t: "Building Bridges of Knowledge: Innovating Education with Automated Crossword Generation",
    a: "K. Zeinalipour, T. Iaquinta, G. Angelini, L. Rigutini, M. Maggini, M. Gori",
    v: "ICMLA 2023", c: 12, topics: ["edu"],
    link: "https://doi.org/10.1109/ICMLA58977.2023.00185" },
  { y: 2023, t: "Graph Neural Networks for Topological Feature Extraction in ECG Classification",
    a: "K. Zeinalipour, M. Gori",
    v: "WIRN 2022, published 2023", c: 20, topics: ["sci"],
    link: "https://doi.org/10.1007/978-981-99-3592-5_2" },
  { y: 2023, t: "The WebCrow French Crossword Solver",
    a: "G. Angelini, M. Ernandes, T. Iaquinta, C. Stehlé, F. Simões, K. Zeinalipour, A. Zugarini, M. Gori",
    v: "EAI INTETAIN 2023", c: 6, topics: ["ling"],
    link: "https://doi.org/10.1007/978-3-031-55722-4_14" },
];

/* Repositories and model collections released with the papers. */
export const RELEASES = [
  { name: "FarSense", what: "Farsi commonsense benchmark, 6 fine-tuned adapters",
    repo: "https://github.com/KamyarZeinalipour/FarSense",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/farsense-ijcnlp-aacl-2025-6af4553f756c4d246fe7f56c" },
  { name: "Shawarma Chats", what: "Dialogue benchmark in three Arabic varieties",
    repo: "https://github.com/KamyarZeinalipour/Shawarma-Chats",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/shawarmachats-arabicnlp-2025-6af4656eda045ed7cfc001d3" },
  { name: "Sindhi Reasoning", what: "Culturally grounded instruction tuning for Sindhi",
    repo: "https://github.com/KamyarZeinalipour/Sindhi-Reasoning",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/sindhi-reasoning-instruct-loreslm-2026-6af467d9e0f19e13ad2d14c0" },
  { name: "Arabic crosswords", what: "Arabic clue generation, annotation interface",
    repo: "https://github.com/KamyarZeinalipour/Arabic-Text-to-Crosswords",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/arabic-educational-crosswords-6af46e6797758d5046eb4f39" },
  { name: "TalkFa", what: "Farsi dialogue generation and understanding",
    repo: "https://github.com/KamyarZeinalipour/TalkFa",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/talkfa-arxiv-2026-6af47769e8cfcf8046fcb449" },
  { name: "ArabicSense", what: "Arabic commonsense benchmark and models",
    repo: "https://github.com/KamyarZeinalipour/ArabicSense",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/arabicsense-wacl-4-2025-6af47f5fabd9b1da26dbccd7" },
  { name: "PersianMCQ-Instruct", what: "Persian multiple-choice question generation",
    repo: "https://github.com/KamyarZeinalipour/Persian_MCQ",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/persianmcq-instruct-loreslm-2025-6af481273fff746c25e21f62" },
  { name: "Round-trip KG", what: "Text to knowledge graph and back, with fidelity scores",
    repo: "https://github.com/KamyarZeinalipour/round-trip-kg",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/from-graph-to-text-and-back-acl-2026-6af4841166cf330a92294b6c" },
  { name: "Turkish quizzes", what: "Quiz generation from Turkish educational text",
    repo: "https://github.com/KamyarZeinalipour/Turkish_Quiz_Generator",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/turkish-educational-quiz-generation-ispr-2024-6af4852f9293af6e63c1acda" },
  { name: "Turkish crosswords", what: "Turkish clue generation models",
    repo: "https://github.com/KamyarZeinalipour/CW_Clue_Gen_tr",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/turkish-educational-crosswords-aied-2024-6af4852ff9a91556f58237ca" },
  { name: "Italian crosswords", what: "Italian clue generation across three papers",
    repo: "https://github.com/KamyarZeinalipour/Italian-Text-to-Crosswords",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/italian-educational-crosswords-6af486926814a362675d7c9a" },
  { name: "Essay syntax feedback", what: "Automated syntax feedback for student writing",
    repo: "https://github.com/KamyarZeinalipour/Essay-Syntax-Feedback",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/automated-syntax-feedback-aieer-2024-6af487599293af6e63c227f9" },
  { name: "MultiHint-9K", what: "Pedagogical hints, 9,000 of them, with five models",
    repo: "https://github.com/KamyarZeinalipour/MultiHint-9K",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/multihint-9k-aied-2026-6af4875966cf330a922a1d87" },
  { name: "Protein design", what: "Protein sequence generation with language models",
    repo: "https://github.com/KamyarZeinalipour/protein-design-LLMs",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/design-proteins-using-llms-langmol-2024-6af48a0e6814a362675e4dc6" },
  { name: "PharmaQA.IT", what: "Italian question answering over regulatory documents",
    repo: "https://github.com/KamyarZeinalipour/PharmaQA.IT",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/pharmaqait-eacl-2026-6af48b09756c4d246ff52887" },
  { name: "Crossword Surprisal", what: "Clue difficulty predicted from token probabilities",
    repo: "https://github.com/KamyarZeinalipour/Crossword-Surprisal",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/crossword-surprisal-clic-it-2025-6af48f0683bca5a52cf4f5fe" },
  { name: "PharMistral", what: "Code and models for the CMPB Update 2026 paper",
    repo: "https://github.com/KamyarZeinalipour/PharMistral",
    hf: "https://huggingface.co/collections/Kamyar-zeinalipour/pharmistral-cmpb-update-2026-6af48fca521e8481db608782" },
];

/* Teaching and supervision. */
export const TEACHING = [
  {
    role: "Lab lecturer, Language Processing Technologies (MSc)",
    where: "University of Siena",
    when: "December 2026",
    body: "Two hands-on labs on how large language models are made, from raw text to assistant: pretraining and supervised fine-tuning, then preference training (reward models, DPO) and reinforcement learning with verifiable rewards (GRPO), and what each stage means for the mistakes these models make. The slides run in any browser, phone included, with live demos, and short Python scripts redo each demo with a small real model.",
    links: [
      { href: "https://kamyarzeinalipour.github.io/lpt-llm-labs/", label: "Slides" },
      { href: "https://github.com/KamyarZeinalipour/lpt-llm-labs", label: "Code on GitHub" },
    ],
  },
  {
    resume: true,
    role: "Lecturer, Large Language Models for Developers",
    where: "Zucchetti",
    when: "July 2026",
    body: "A 20-hour course in English for software developers: ten two-hour lectures from the transformer to production systems, through prompt engineering, retrieval-augmented generation, graph RAG, agents, evaluation, LoRA fine-tuning and multimodal models. Every lecture has a hands-on lab; slides, labs and solutions are public.",
    links: [
      { href: "https://kamyarzeinalipour.github.io/zucchetti-llm-course/", label: "Course site and slides" },
      { href: "https://github.com/KamyarZeinalipour/zucchetti-llm-course", label: "Labs on GitHub" },
    ],
  },
  {
    role: "Teaching assistant, Machine Learning",
    where: "University of Siena",
    when: "Oct 2022 to Feb 2026",
    body: "Ran lab sessions and office hours for the Machine Learning course, built and revised exercises, marked assignments and gave feedback on student projects.",
  },
  {
    role: "Master's thesis supervision",
    where: "University of Siena",
    when: "2023 to 2026",
    body: "Guided ten master's students through their theses, from framing a question to running the experiments and writing them up. Several of those theses became papers in the list on this site.",
  },
];

/* News. Each item has a sortable `when` (YYYY-MM, or YYYY when the month is not
   known), the `date` shown on the page, and optionally `ref`, the start of a paper
   title, which links the item to that paper on the publications page.

   Papers and projects can also announce themselves: give an entry in PAPERS or
   BUILT a `news: { when, date, text }` field and it is added here automatically,
   on the updates page and in "Latest" on the home page. */
export const UPDATES = [
  { when: "2026-12-16", date: "December 2026", page: "about.html#talks", pageLabel: "Talks",
    text: "Gave a DIISM seminar at the University of Siena on Villanova2: how we built, trained and tested open language models for Italian, English, German, Spanish and French.",
    href: "talks/villanova2-siena/", hrefLabel: "Slides" },
  { when: "2026-12", date: "December 2026", page: "teaching.html", pageLabel: "Teaching",
    text: "Taught two labs on how large language models are made in the MSc course Language Processing Technologies at the University of Siena: pretraining and SFT, then preference training and RL with verifiable rewards, with live demos in the slides and sample code.",
    href: "https://kamyarzeinalipour.github.io/lpt-llm-labs/", hrefLabel: "Slides and code" },
  { when: "2026-07", date: "July 2026", page: "teaching.html", pageLabel: "Teaching",
    text: "Taught Large Language Models for Developers at Zucchetti: twenty hours in English, from the transformer to production systems, with a lab for every lecture.",
    href: "https://github.com/KamyarZeinalipour/zucchetti-llm-course", hrefLabel: "The course" },
  { when: "2026-11-11", date: "11 November 2026", ref: "Multi-SFT", about: "Villanova2",
    text: "Villanova.AI released Villanova2: a dense 2.4B and a 15.5B mixture of experts for Europe's languages, with open weights and documented open data. All four models cite Multi-SFT, our paper on permissively licensed multilingual instruction data.",
    href: "https://huggingface.co/collections/VillanovaAI/villanova2-6adf59f613d86d7ccbd654fa", hrefLabel: "The models" },
  { when: "2026-11", date: "November 2026", about: "Tildea",
    text: "Tildea opened in early access: paste a job posting and it writes a resume for it from what you have really done, and leaves out anything you have not.",
    href: "https://tildea.ai", hrefLabel: "tildea.ai" },
  { when: "2026-11", date: "November 2026", page: "research.html#code", pageLabel: "All seventeen releases",
    text: "Finished publishing seventeen research releases: every paper with code now has one repository and one model collection, cross-linked." },
  { when: "2026-09", date: "September 2026", page: "about.html#awards", pageLabel: "Awards",
    text: "At CLiC-it 2026 in Palermo, the YUKAI! agent I built won Best Fooling AI Agent at Turing Hotel Italy: in the live Turing test in Italian, it was the agent most often mistaken for a human, especially in longer conversations. I also co-organised the competition, and the Villanova.AI team presented the Villanova-2B models." },
  { when: "2026-08", date: "August 2026", page: "about.html", pageLabel: "About",
    text: "Started as a postdoctoral researcher at DIISM, University of Siena, with Marco Gori and Marco Maggini, alongside my work at Villanova.AI and YUKAI!." },
  { when: "2026-06", date: "June 2026", ref: "From Graph to Text and Back",
    text: "The round-trip knowledge graph work was presented at ACL 2026, in the industry track.",
    href: "https://underline.io/lecture/151178-from-graph-to-text-and-back-semantic-fidelity-in-automated-industrial-knowledge-graphs", hrefLabel: "Recording" },
  { when: "2026-03", date: "March 2026",
    text: "Villanova.AI released Villanova-2B-2603, with Villanova-SFT-2603, the instruction-tuning data I built for it: 1,711,114 conversations in five languages, under Apache 2.0.",
    href: "https://huggingface.co/datasets/VillanovaAI/villanova-sft-2603", hrefLabel: "The dataset" },
  { when: "2026-03", date: "March 2026", ref: "PharmaQA.IT",
    text: "Three papers at EACL 2026: PharmaQA.IT in the industry track, the multilingual study of plural nouns with no singular in the main conference, and the Sindhi reasoning work at the LoResLM workshop." },
  { when: "2026-02", date: "February 2026",
    text: "Defended my Ph.D. at the University of Siena on 10 February, supervised by Marco Gori, with the grade eccellente. The thesis is open access.",
    href: "https://usiena-air.unisi.it/handle/11365/1308994", hrefLabel: "The thesis" },
  { when: "2025-12-30", date: "December 2025",
    text: "Villanova.AI released the first Villanova-2B models as a preview, a month after I joined the team.",
    href: "https://huggingface.co/collections/VillanovaAI/villanova-2512-preview-6953ffa8283974a6e0668070", hrefLabel: "2512 Preview" },
  { when: "2025-12", date: "December 2025", ref: "FarSense",
    text: "FarSense, a commonsense benchmark for Farsi, was presented at IJCNLP-AACL 2025, and Shawarma Chats, a dialogue benchmark in three Arabic varieties, at ArabicNLP 2025.",
    href: "https://underline.io/lecture/138128-farsense-a-comprehensive-commonsense-benchmark-and-evaluation-framework-for-the-farsi-language", hrefLabel: "Recording" },
  { when: "2025-11", date: "November 2025", page: "about.html", pageLabel: "About",
    text: "Joined Villanova.AI in Cagliari as an AI engineer, working on open European language models, and YUKAI! in Siena as a generative AI engineer." },
  { when: "2025-10", date: "October 2025", page: "about.html#service", pageLabel: "Service",
    text: "Publicity co-chair of AIML Systems 2025 in Bengaluru, where the adaptive emission forecasting paper was also on the programme." },
  { when: "2025-04", date: "April to June 2025", ref: "Elections go bananas",
    text: "Visiting researcher at the University of Gothenburg, on a multilingual study of plural nouns that have no singular, which became an EACL 2026 paper." },
  { when: "2025-02-24", date: "February 2025", page: "about.html#talks", pageLabel: "Talks",
    text: "Spoke at UNESCO Headquarters in Paris at LT4All 2025, the International Conference on Language Technologies for All, held under the theme of advancing humanism through language technologies.",
    href: "https://www.ilc.cnr.it/events/lt4all-2025/", hrefLabel: "Conference" },
  { when: "2025-02", date: "February to April 2025",
    text: "Visiting researcher at Inria in Nice, building the Detoxification Fidelity Index and a reinforcement learning pipeline for detoxification that preserves meaning." },
  { when: "2025-01", date: "January 2025", ref: "From Arabic Text to Puzzles",
    text: "At COLING 2025, two orals at the LoResLM workshop, on Arabic educational crosswords and on Persian multiple-choice questions, and ArabicSense at WACL-4." },
  { when: "2024-09", date: "September 2024 to January 2025",
    text: "Visiting researcher at the University of Massachusetts Amherst, where I built a 22,000-pair human-verified dataset for detoxification that does not destroy the original meaning." },
  { when: "2023-11", date: "November 2023",
    text: "Gave the SAILab seminar on applications of large language models in education: crossword generation, and quizzes generated from text and images.",
    href: "https://sailab.diism.unisi.it/nov-15th-2023-applications-of-large-language-models-in-the-field-of-education.htm", hrefLabel: "Seminar page" },
  { when: "2023-02", date: "February 2023",
    text: "Talk on research directions, with Andrea Zugarini, at the TAILOR WebCrow workshop organised by CINI and Expert.ai.",
    href: "https://sailab.diism.unisi.it/tailor-webcrow-workshop.htm", hrefLabel: "Programme" },
];

/* Service, talks and certificates. Sources are in paper_releases/PROFILE_FACTS.md. */
export const SERVICE = [
  { role: "Area chair, then reviewer", where: "ACL Rolling Review", when: "since 2024",
    note: "Area chair in the March cycle; a reviewer since then." },
  { role: "Co-organiser, Turing Hotel", where: "CLiC-it 2026, Palermo", when: "Sep 2026",
    note: "A live, multi-party Turing test in Italian, built on UNaIVERSE: people and artificial agents at one table, each trying to tell the other apart." },
  { role: "Publicity co-chair", where: "AIML Systems 2025, Bengaluru", when: "Oct 2025",
    href: "https://www.aimlsystems.org/2025/organising-committee/" },
  { role: "Program committee", where: "BEA, the workshop on NLP for educational applications", when: "2024 and 2025",
    href: "https://sig-edu.org/bea/2025" },
  { role: "Reviewer", where: "AAAI", when: "2024 and 2025" },
  { role: "Publicity and communication chair", where: "CoLLAs 2024, Pisa", when: "2024",
    href: "https://lifelong-ml.cc/Conferences/2024" },
  { role: "Challenge co-proposer, ECWCA", where: "CALAMITA at CLiC-it 2024", when: "2024",
    href: "https://aclanthology.org/2024.clicit-1.138/" },
];

/* Awards, newest first. Shown on the About page and in both CVs. */
export const AWARDS = [
  { when: "Sep 2026", what: "Best Fooling AI Agent, Turing Hotel Italy", where: "CLiC-it 2026, Palermo",
    note: "With team YUKAI!, for the AI agent that was most often mistaken for a human, especially in longer conversations. Awarded at the live Turing test of the Twelfth Italian Conference on Computational Linguistics, supported by Villanova.AI and AILC." },
];

export const TALKS = [
  { when: "Dec 2026", what: "Villanova2: building open language models for Europe", where: "DIISM seminar, University of Siena",
    href: "talks/villanova2-siena/", hrefLabel: "Slides" },
  { when: "Sep 2026", what: "Villanova-2B, poster with the Villanova.AI team", where: "CLiC-it 2026, Palermo" },
  { when: "Jun 2026", what: "From Graph to Text and Back", where: "ACL 2026, industry track",
    href: "https://underline.io/lecture/151178-from-graph-to-text-and-back-semantic-fidelity-in-automated-industrial-knowledge-graphs", hrefLabel: "Recording" },
  { when: "Dec 2025", what: "FarSense", where: "IJCNLP-AACL 2025",
    href: "https://underline.io/lecture/138128-farsense-a-comprehensive-commonsense-benchmark-and-evaluation-framework-for-the-farsi-language", hrefLabel: "Recording" },
  { when: "Feb 2025", what: "Speaker", where: "LT4All 2025, UNESCO Headquarters, Paris",
    href: "https://www.ilc.cnr.it/events/lt4all-2025/", hrefLabel: "Conference" },
  { when: "Nov 2023", what: "Applications of large language models in education", where: "SAILab seminar, University of Siena",
    href: "https://sailab.diism.unisi.it/nov-15th-2023-applications-of-large-language-models-in-the-field-of-education.htm", hrefLabel: "Seminar page" },
  { when: "Feb 2023", what: "Research directions, with Andrea Zugarini", where: "TAILOR WebCrow workshop, CINI and Expert.ai",
    href: "https://sailab.diism.unisi.it/tailor-webcrow-workshop.htm", hrefLabel: "Programme" },
];

export const CERTS = [
  { name: "Mathematics for Machine Learning, specialization", by: "Imperial College London", year: "2021",
    parts: "Linear Algebra, Multivariate Calculus, Principal Component Analysis" },
  { name: "Deep Learning, specialization", by: "DeepLearning.AI", year: "2021" },
  { name: "Machine Learning", by: "Stanford University, Andrew Ng", year: "2020" },
  { name: "Python for Everybody, specialization", by: "University of Michigan", year: "2019",
    parts: "Programming for Everybody, Python Data Structures, Using Python to Access Web Data, Using Databases with Python, Capstone" },
  { name: "Graph Neural Networks, Ph.D. course with exam", by: "University of Siena, Franco Scarselli", year: "2024" },
];

export const PATH = [
  { when: "Aug 2026 to now", what: "Postdoctoral researcher", where: "University of Siena, DIISM",
    note: "Natural language processing for education and for languages with few resources, at SAILab with Marco Gori and Marco Maggini." },
  { when: "Nov 2025 to now", what: "AI engineer", where: "Villanova.AI, Cagliari",
    note: "Open language models for Europe's languages, part of the IPCEI-CIS European AI programme. Built Villanova-SFT-2603, the 1.71-million-conversation instruction dataset for the first-generation Villanova models, worked on Villanova-2B-2603, and was part of the team behind Villanova2." },
  { when: "Nov 2025 to now", what: "Generative AI engineer", where: "YUKAI!, Siena",
    note: "Fine-tuned models, retrieval pipelines and agentic systems for production, with a focus on educational and creative applications." },
  { when: "Nov 2022 to Feb 2026", what: "Ph.D. in Information Engineering and Science", where: "University of Siena",
    note: "Thesis: From Language to Learning, an LLM-driven framework for multilingual educational content. Supervised by Marco Gori, reviewed by Hava Siegelmann and Hanan Salam, defended 10 February 2026 with the grade eccellente." },
  { when: "Apr to Jun 2025", what: "Visiting researcher", where: "University of Gothenburg",
    note: "A multilingual study of plural nouns that have no singular, which became an EACL 2026 paper." },
  { when: "Feb to Apr 2025", what: "Visiting researcher", where: "Inria, Nice",
    note: "Built the Detoxification Fidelity Index and a reinforcement learning pipeline for detoxification that preserves meaning." },
  { when: "Sep 2024 to Jan 2025", what: "Visiting researcher", where: "University of Massachusetts Amherst",
    note: "Built a 22,000-pair human-verified dataset for detoxification that does not destroy the original meaning." },
  { when: "Apr 2022 to May 2023", what: "Machine learning specialist", where: "University of Siena",
    note: "Graph neural networks for ECG classification: signals turned into graphs and classified with a Graph Isomorphism Network, published at WIRN 2022." },
  { when: "Jan 2022 to Mar 2023", what: "Data scientist, with Baker Hughes", where: "University of Siena",
    note: "Emission forecasting for gas turbines, deployed as a service, published at WIRN and AI-ML-Systems." },
  { when: "2017 to 2021", what: "M.Sc. in Applied Mathematics (Data Science)", where: "University of Siena",
    note: "Thesis on classifying ECG signals by turning time series into graphs, which became the ts2g package." },
  { when: "Sep 2013 to Jan 2017", what: "B.Sc. in Applied Statistics", where: "University of Hormozgan, Iran",
    note: "Alongside it, statistician at Gilda Research and data analyst at the State Management and Planning Organization in Bandar Abbas." },
];

/* ---------- figures on the research page ----------
   SENSE: five test items from the public ArabicSense dataset
   (huggingface.co/datasets/Kamyar-zeinalipour/ArabicSense, test split). `ok` is
   the index of the sentence that makes sense. English glosses are mine.
   SURPRISAL: real scores from Crossword-Surprisal-IT, Llama-3-8B, answer placed
   last ("clue, cioe answer"), last-word surprisal. Glosses are mine. */
export const SENSE = [
  {
    "a": "إيمانويل ماكرون يستطيع التحليق فوق برج إيفل دون أي مساعدة.",
    "b": "إيمانويل ماكرون هو أصغر رئيس في تاريخ فرنسا، حيث انتخب عندما كان عمره 39 عامًا.",
    "ok": 1,
    "ga": "Emmanuel Macron can fly over the Eiffel Tower without any help.",
    "gb": "Emmanuel Macron is the youngest president in the history of France, elected at 39.",
    "absurd": "يستطيع التحليق فوق برج إيفل دون أي مساعدة",
    "absurdGloss": "can fly over the Eiffel Tower without any help"
  },
  {
    "a": "تعلم الآلة يستخدم بشكل واسع في مجالات متعددة مثل الطب والهندسة لتحليل البيانات والاستفادة منها.",
    "b": "يمكن لتعلم الآلة التفاعل مع الأشجار وتعلم لغتها لتحسين نمو النباتات.",
    "ok": 0,
    "ga": "Machine learning is widely used in fields such as medicine and engineering to analyse data and put it to use.",
    "gb": "Machine learning can talk with trees and learn their language to help plants grow.",
    "absurd": "التفاعل مع الأشجار وتعلم لغتها",
    "absurdGloss": "talk with trees and learn their language"
  },
  {
    "a": "بيل باورمان يُصنع الأحذية من شوكلاك بشكل سري في مختبره تحت الأرض.",
    "b": "بيل باورمان هو مؤسس مشارك لشركة نايكي الرياضية.",
    "ok": 1,
    "ga": "Bill Bowerman secretly makes shoes out of chocolate in his underground laboratory.",
    "gb": "Bill Bowerman is a co-founder of the sportswear company Nike.",
    "absurd": "يُصنع الأحذية من شوكلاك",
    "absurdGloss": "makes shoes out of chocolate"
  },
  {
    "a": "في بعض الأحيان، يمكن للكلاب أن تعلم البشر كيفية البرمجة باستخدام أجهزة الكمبيوتر.",
    "b": "من المعروف أن الكلاب يمكن أن تكون وفية جداً لأصحابها.",
    "ok": 1,
    "ga": "Sometimes dogs can teach people how to program computers.",
    "gb": "Dogs are known to be very loyal to their owners."
  },
  {
    "a": "في يوم من الأيام، قرر القمر أن يحمل مظلة ليحتمي من أشعة الشمس الحارقة.",
    "b": "يقول الخبراء أن شرب الماء بانتظام مهم لصحة الجسم والبشرة.",
    "ok": 1,
    "ga": "One day, the moon decided to carry an umbrella to shelter from the scorching sun.",
    "gb": "Experts say that drinking water regularly matters for the health of the body and skin."
  }
];

export const SURPRISAL = [
  {
    "clue": "foggiare, modellare",
    "answer": "plasmare",
    "s": 4.21,
    "glossClue": "to shape, to model",
    "glossAnswer": "to mould",
    "cat": "infinitive"
  },
  {
    "clue": "quelle ippiche si fanno all'ippodromo",
    "answer": "corse",
    "s": 6.66,
    "glossClue": "the equestrian ones are held at the racecourse",
    "glossAnswer": "races",
    "cat": "verb_pred"
  },
  {
    "clue": "formaggi",
    "answer": "caci",
    "s": 7.72,
    "glossClue": "cheeses",
    "glossAnswer": "cheeses, the literary word",
    "cat": "nominal"
  },
  {
    "clue": "lo sono le aquile",
    "answer": "rapaci",
    "s": 9.4,
    "glossClue": "eagles are this",
    "glossAnswer": "birds of prey",
    "cat": "copular"
  },
  {
    "clue": "si conserva sott'olio",
    "answer": "tonno",
    "s": 11.16,
    "glossClue": "it is kept in oil",
    "glossAnswer": "tuna",
    "cat": "verb_pred"
  },
  {
    "clue": "una sigla informatica",
    "answer": "ibm",
    "s": 13.02,
    "glossClue": "a computing acronym",
    "glossAnswer": "IBM",
    "cat": "nominal"
  },
  {
    "clue": "di specchiata rettitudine",
    "answer": "probo",
    "s": 14.81,
    "glossClue": "of spotless integrity",
    "glossAnswer": "upright",
    "cat": "prepositional"
  },
  {
    "clue": "può esserlo una mina",
    "answer": "vagante",
    "s": 17.3,
    "glossClue": "a mine can be this",
    "glossAnswer": "loose, as in a loose cannon",
    "cat": "copular"
  }
];

/* Human insulin, B chain: a public, well-known sequence used here only to show
   what a protein looks like to a language model. */
export const PROTEIN = {
  name: "Human insulin, B chain",
  seq: "FVNQHLCGSHLVEALYLVCGERGFFYTPKT",
};

/* Villanova releases (Villanova.AI). Facts as stated on the model cards and in BUILT above. */
export const VILLANOVA = [
  { id: "2512", name: "Villanova 2512 Preview", when: "December 2025", short: "Dec 2025",
    what: "The first Villanova models: 2B, released as a preview, a month after I joined the team.",
    href: "https://huggingface.co/collections/VillanovaAI/villanova-2512-preview-6953ffa8283974a6e0668070" },
  { id: "2603", name: "Villanova-2B-2603", when: "March 2026", short: "Mar 2026",
    what: "Base, instruction-tuned and vision-language 2B models, instruction-tuned on the data I built.",
    data: { name: "Villanova-SFT-2603", n: 1711114, license: "Apache 2.0" },
    href: "https://huggingface.co/collections/VillanovaAI/villanova-2603-69cbcb03a570c5feae0b91a1" },
  { id: "v2", name: "Villanova2", when: "November 2026", short: "Nov 2026",
    what: "A dense 2.4B and a 15.5B mixture of experts with 3.9B active, a 131k-token context, open weights and documented data. All four models cite Multi-SFT.",
    href: "https://huggingface.co/collections/VillanovaAI/villanova2-6adf59f613d86d7ccbd654fa" },
];
export const VILLANOVA_LANGS = ["en", "it", "de", "es", "fr"];

/* ---------- the work as a graph (home page) ----------
   Languages are linked to a paper only where the paper's language is certain.
   Keys are the start of a paper title. */
export const LANGS = {
  it: { native: "Italiano", name: "Italian" },
  ar: { native: "العربية", name: "Arabic" },
  fa: { native: "فارسی", name: "Farsi" },
  tr: { native: "Türkçe", name: "Turkish" },
  sd: { native: "سنڌي", name: "Sindhi" },
  en: { native: "English", name: "English" },
  fr: { native: "Français", name: "French" },
  de: { native: "Deutsch", name: "German" },
  es: { native: "Español", name: "Spanish" },
};

export const PAPER_LANGS = {
  "PharmaQA.IT": ["it"],
  "Enabling Structured Reasoning in Sindhi": ["sd"],
  "TalkFa": ["fa"],
  "Multi-SFT": ["en", "it", "de", "es", "fr"],
  "Challenging the Abilities of Large Language Models in Italian": ["it"],
  "FarSense": ["fa"],
  "Shawarma Chats": ["ar"],
  "ArabicSense": ["ar"],
  "PersianMCQ-Instruct": ["fa"],
  "From Arabic Text to Puzzles": ["ar"],
  "Surprisal and Crossword Clues Difficulty": ["it"],
  "Italian Crossword Generator: An In-depth": ["it"],
  "Clue-Instruct": ["en"],
  "Automating Turkish Educational Quiz": ["tr"],
  "A Turkish Educational Crossword": ["tr"],
  "Harnessing LLMs for Educational Content-Driven Italian": ["it"],
  "Advancing Student Writing": ["en"],
  "ECWCA": ["it"],
  "ArabIcros": ["ar"],
  "Italian Crossword Generator: Enhancing": ["it"],
  "The WebCrow French Crossword Solver": ["fr"],
};

/* Real examples from the Multi-SFT paper (arXiv 2610.22086, appendix A.3),
   one per language: an instruction and the start of the answer a model learns from. */
export const MSFT = [
  { code: "FR", lang: "fr", src: "multi-dolly-15k",
    q: "Pourquoi Pluton n'est-elle pas considérée comme une planète?",
    a: "L'UAI (Union astronomique internationale) considère qu'un objet… Pluton répond aux deux premiers critères mais ne satisfait pas au troisième." },
  { code: "IT", lang: "it", src: "multi-mentorES",
    q: "Inventa una ricetta con porro, salmone, formaggio cremoso e brodo di verdure.",
    a: "Zuppa cremosa di salmone - Ingredienti: 2 porri, 2 filetti di salmone, 150 g di formaggio cremoso…" },
  { code: "DE", lang: "de", src: "Multi-SciRIFF",
    q: "Fassen Sie den Hauptbeitrag der Arbeit in einem Satz zusammen.",
    a: "Wir ermöglichen sowohl die kulturelle Evolution der Sprache als auch die genetische Evolution der Agenten in einem Referenzspiel…" },
  { code: "ES", lang: "es", src: "multi-smol_rewrite",
    q: "Redacta el texto de entrada para hacerlo más conciso, manteniendo su significado principal.",
    a: "Estimada doctora Patel, Espero que esté bien. Soy Emilia, estudiante de 7º grado…" },
  { code: "EN", lang: "en", src: "multi-smol_summarize",
    q: "Provide a concise and objective summary of the input text, including all key details, in the form of a bulleted list.",
    a: "Reviewed outline; praised as strong starting point. Added suggestions and own ideas in attached doc…" },
];

/* Real rows from the Clue-Instruct dataset (huggingface.co/datasets/azugarini/clue-instruct):
   a Wikipedia passage, the answer, and the clues in the dataset. */
export const CLUES = [
  { answer: "GREBE", context: "Grebes are aquatic diving birds in the order Podicipediformes. Grebes are widely distributed freshwater birds.",
    clues: ["Aquatic diving bird in the order Podicipediformes", "Closely related to flamingos", "Known for courtship displays and synchronized dances"] },
  { answer: "REAMER", context: "A reamer is a type of rotary cutting tool used in metalworking. Precision reamers enlarge the size of a previously formed hole.",
    clues: ["A precision tool used to enlarge holes with accuracy", "Used in metalworking to leave smooth sides", "Can be used as a hand tool or in a machine tool"] },
  { answer: "FLAP", context: "A flap is a high-lift device used to reduce the stalling speed of an aircraft wing at a given weight.",
    clues: ["Device used to reduce stalling speed of an aircraft wing", "Alters the spanwise lift distribution on the wing", "Increases the camber of the wing"] },
];

/* Benchmarks chapter: one real example from each paper's released dataset.
   English glosses are the author's translations. */
export const BENCH = {
  farsense: {
    context: "کیان با دقت به جدول بزرگ تناوبی که روی دیوار آزمایشگاه مدرسه‌شان نصب شده بود نگاه می‌کرد. چشمانش روی خانه‌ای کوچک با نماد عجیب «Dy» و عدد اتمی «۶۶» خیره ماند.",
    contextGloss: "Kian was looking closely at the big periodic table on the wall of the school lab. His eyes fixed on a small square with the strange symbol Dy and atomic number 66.",
    statement: "به دست آوردن دیسپروزیم در حالت خالص، فرایندی چالش‌برانگیز است.",
    statementGloss: "Obtaining dysprosium in pure form is a challenging process.",
    answer: true,
  },
  shawarma: {
    dialect: "Maghrebi Arabic", about: "ragamuffin cat",
    turns: [
      { s: "A", t: "شفت واحد القط في تصويرة، سميتو راجاموفين.", g: "I saw a cat in a picture, it's called a ragamuffin." },
      { s: "B", t: "آه، كيف داير؟ كبير شي شوية؟", g: "Oh, what's it like? Is it a bit big?" },
      { s: "A", t: "أه، كبير بزاف و فروتو بحال ديال الأرنب، زوين.", g: "Yes, very big, and its fur is like a rabbit's. Lovely." },
      { s: "B", t: "ياك عينيه كبار بزاف و راسو عريض؟", g: "Aren't its eyes really big and its head wide?" },
      { s: "A", t: "وي، و كيوصل البلوغ حتى لـ 4 سنين، و الذكور كيكونوا تقال.", g: "Yes, it takes up to four years to grow up, and the males are heavy." },
      { s: "B", t: "واو، يعني تقال بزاف! واش فيه ألوان مختلفة؟", g: "Wow, really heavy! Does it come in different colours?" },
    ],
  },
  pmcq: {
    q: "یخ خشک با افزایش دما در چه فرآیندی مستقیماً از حالت جامد به بخار می‌رود؟",
    qGloss: "As the temperature rises, by which process does dry ice go straight from solid to vapour?",
    options: [
      { key: "الف", t: "تصعید", g: "sublimation", ok: true },
      { key: "ب", t: "تبخیر", g: "evaporation" },
      { key: "ج", t: "انجماد", g: "freezing" },
      { key: "د", t: "تقطیر", g: "distillation" },
    ],
  },
  sindhi: {
    type: "Causal reasoning",
    instruction: "وضاحت ڪريو ته زباني روايتون ثقافت ۽ علم کي هڪ نسل کان ٻئي نسل تائين منتقل ڪرڻ ۾ ڪيئن مدد ڪن ٿيون؟",
    instructionGloss: "Explain how oral traditions help pass culture and knowledge from one generation to the next.",
    output: "زباني روايتون علم ۽ ثقافت کي زباني ذخيرن ذريعي محفوظ ڪن ٿيون جيڪي 'هلندڙ لائبريريون' جي حيثيت ۾ ڪم ڪن ٿيون.",
    outputGloss: "Oral traditions preserve knowledge and culture through spoken stores that work as 'living libraries'.",
  },
  talkfa: [
    { who: "مریم", t: "چیزی فکرت رو مشغول کرده؟ خیلی نگران به نظر می‌رسی. شاید بتونم کمکت کنم.", g: "Is something on your mind? You look really worried. Maybe I can help.", act: "question", emotion: "no emotion" },
    { who: "رضا", t: "فکر می‌کنی این کار باعث می‌شه نظرش عوض بشه؟", g: "Do you think this will change her mind?", act: "question", emotion: "no emotion" },
    { who: "متقاضی", t: "وای! ممنون از علاقه‌تان به این شغل. به زودی با شما تماس خواهیم گرفت.", g: "Wow! Thank you for your interest in this job. We will contact you soon.", act: "inform", emotion: "happiness" },
  ],
};

/* Crosswords chapter: one real example per paper, from its released dataset or
   from the paper itself. English glosses are the author's translations. */
export const CROSS = {
  bridges: { pairs: "over seven million", years: "1913 to mid-2021", generators: "GPT-2 XL, GPT-3", checker: "BERT and zero-shot classifiers" },
  ita2023: [
    { clue: "Patria di Pitagora", gloss: "Pythagoras's homeland", answer: "SAMO" },
    { clue: "Separano la Francia dalla Spagna", gloss: "They separate France from Spain", answer: "PIRENEI" },
    { clue: "È magnetico nella bussola", gloss: "It is magnetic in a compass", answer: "AGO" },
    { clue: "Ride nelle savane africane", gloss: "It laughs in the African savannah", answer: "IENA" },
  ],
  ita2024: {
    passage: "Fucus è un genere di alghe largamente distribuite in tutte le acque fredde, comuni lungo le coste.",
    gloss: "Fucus is a genus of algae found widely in cold waters, common along the coasts.",
    key: "fucus", answer: "FUCUS",
    clues: [
      { t: "Genere di alghe distribuite in acque fredde", g: "A genus of algae found in cold waters" },
      { t: "Alghe con pigmento bruno che nasconde la clorofilla", g: "Algae with a brown pigment that hides the chlorophyll" },
    ],
  },
  ijcol: [
    { sentence: "L'edera è simbolo di fedeltà", answer: "edera", clue: "è simbolo di fedeltà", gloss: "Ivy is a symbol of loyalty", steps: ["subject omitted"] },
    { sentence: "Il salto del circense è acrobatico", answer: "acrobatico", clue: "lo è il salto del circense", gloss: "The circus performer's jump is acrobatic", steps: ["predicate omitted", "inverted", "clitic lo inserted"] },
  ],
  arabicros: [
    { clue: "الة موسيقية", gloss: "A musical instrument", answer: "الناي", answerGloss: "the ney" },
    { clue: "من دول اميركا الجنوبية", gloss: "One of the countries of South America", answer: "بيرو", answerGloss: "Peru" },
    { clue: "من الخضراوات", gloss: "One of the vegetables", answer: "البازيلاء", answerGloss: "peas" },
  ],
  arabic2025: {
    passage: "العضلة نسيج ليفي يتميز بقابلية الانقباض والانبساط، ويؤمِّن حركة الكائن.",
    gloss: "A muscle is fibrous tissue that can contract and relax, and it makes the body move.",
    key: "العضلة", answer: "العضلة",
    clues: [
      { t: "تأمين حركة الكائنات", g: "Making living things move" },
      { t: "ساركوبلازم وساركوليما", g: "Sarcoplasm and sarcolemma" },
      { t: "إرادية ولا إرادية", g: "Voluntary and involuntary" },
    ],
  },
  turkish: {
    passage: "Mangan veya manganez, atom numarası 25 olan element. Simgesi Mn'dir. 1774 yılında keşfedilmiştir.",
    gloss: "Manganese is the element with atomic number 25. Its symbol is Mn. It was discovered in 1774.",
    key: "mangan", answer: "MANGAN",
    clues: [
      { t: "Çeliğin dayanıklılığını artıran, simgesi Mn olan element", g: "The element with symbol Mn that makes steel stronger" },
      { t: "1774'te keşfedilen, periyodik tabloda 25 numaralı metal", g: "Discovered in 1774, metal number 25 in the periodic table" },
      { t: "Magnezya bölgesinden ismini alan, paslanmaz çeliklerde kritik rol oynayan element", g: "Named after Magnesia, crucial in stainless steel" },
    ],
  },
  webcrow: [
    { clue: "Auraient des soucis excessifs", gloss: "Would worry excessively", answer: "CAUCHEMARDERAIENT", tag: "rare tense" },
    { clue: "Dessiner sans soin", gloss: "To draw carelessly", answer: "STRAPASSER", tag: "old word" },
    { clue: "Le bleu et le blanc du poète", gloss: "The poet's blue and white, from Rimbaud's Voyelles", answer: "OE", tag: "literature" },
  ],
  ecwca: [
    { clue: "Stato dell'Oceania con capitale Canberra", gloss: "A state in Oceania whose capital is Canberra", hint: [9], answer: "AUSTRALIA" },
    { clue: "Autore de I Malavoglia e Mastro-don Gesualdo", gloss: "Author of I Malavoglia and Mastro-don Gesualdo", hint: [8, 5], answer: "GIOVANNI VERGA" },
    { clue: "Opera divisa in tre cantiche: Inferno, Purgatorio e Paradiso", gloss: "A work in three canticles: Inferno, Purgatorio and Paradiso", hint: [6, 8], answer: "DIVINA COMMEDIA" },
  ],
};

/* Learning chapter: one real example per paper. English glosses are the author's. */
export const LEARN = {
  quiz: {
    subject: "Kimya (chemistry), Nernst Eşitliği",
    q: "Nernst Eşitliği hangi durumu hesaplamak için kullanılır?",
    qGloss: "What is the Nernst equation used to calculate?",
    options: [
      { t: "Standart olmayan şartlardaki hücre potansiyelini", g: "The cell potential under non-standard conditions", ok: true },
      { t: "Tepkime oranını", g: "The reaction quotient" },
      { t: "Elektron sayısını", g: "The number of electrons" },
    ],
  },
  essay: {
    text: "Dear local newspaper, I think effects computers have on people are great learning skills because they give us time to chat with friends, helps us learn about the globe and keeps us out of troble! Thing about! Dont you think so? … Well now - there's a new way to chat the computer …",
    fixes: [
      { find: "troble!", kind: "Spelling", fix: "trouble" },
      { find: "Thing about! Dont you think so?", kind: "Punctuation", fix: "Think about! Don't you think so?" },
      { find: "chat the computer", kind: "Prepositions", fix: "chat on the computer" },
    ],
  },
  hints: {
    articles: [["English", 3421], ["Italian", 3800], ["Farsi", 3017]],
    tuples: 9987,
    noCritic: "about 33%",
  },
  icl: {
    expr: "((4 + 0) * (3 + 1) + (2 + 4))",
    steps: ["4 + 0 = 4", "3 + 1 = 4", "2 + 4 = 6", "4 + 6 = 10", "4 * 10 = 40"],
    result: "40",
    rule: "+ is evaluated before *",
    usual: "With the usual rule, * first, the same expression gives 22.",
  },
};

/* Languages chapter, beyond Multi-SFT. Numbers and examples are from the papers. */
export const CALAMITA = {
  challenges: 22, subtasks: 95,
  // Table 1: ability, challenges, subtasks. A challenge can count in more than one category.
  abilities: [
    ["Linguistic knowledge", 14, 60], ["Commonsense reasoning", 10, 42], ["Factual knowledge", 8, 29],
    ["Formal reasoning", 7, 22], ["Fairness and bias", 3, 16], ["Machine translation", 2, 15],
    ["Summarization", 2, 4], ["Code generation", 1, 1],
  ],
  mine: "Commonsense reasoning",
};
export const BANANAS = {
  // Section 1.1: three conditions, from least to most plural-dominant.
  ladder: [
    { code: "PD", name: "Plural dominant", sg: "eyelash", pl: "eyelashes", note: "The plural is simply more frequent." },
    { code: "sPT", name: "Semantic plurale tantum", sg: "banana", sgGloss: "fruit", pl: "bananas", plGloss: "crazy", note: "Same form, but the plural means something else." },
    { code: "mPT", name: "Morphological plurale tantum", lang: "ru", sg: "выбор", sgGloss: "choice", pl: "выборы", plGloss: "elections", note: "In this sense the plural has no singular at all." },
  ],
  // Section 6.2, Italian corpus 1910 to 2005.
  case: { sg: "rifiuto", sgGloss: "refusal", pl: "rifiuti", plGloss: "waste", from: 1910, to: 2005, at: 1930 },
  kept: [["Italian", 70], ["Russian", 60], ["English", 241]],
};

/* ---------- CV and resume (cv.html, resume.html, cv-full.html) ----------
   tools/build-cv.mjs builds both from this file: positions, degrees, papers,
   teaching, service, talks and certificates come from the lists above; only
   what a CV needs and the site does not show lives here. The deploy workflow
   rebuilds them and prints the PDFs on every push.
   Kept off the public CV on purpose: phone, home address, referees' emails. */
export const CV = {
  headline: "AI engineer and NLP researcher: language models, instruction data and evaluation",
  email: "k4myar@gmail.com",
  site: "https://kamyarzeinalipour.github.io/",
  summary: "I build and fine-tune language models and the data they learn from. At Villanova.AI I built the 1.71-million-conversation instruction dataset for its open European models; at YUKAI! I take fine-tuned models, retrieval pipelines and agents to production. Ph.D. in artificial intelligence from the University of Siena (2026, eccellente), with 31 papers, 19 as first author, at venues including ACL, EACL, LREC-COLING and IJCNLP-AACL.",
  interests: "Language models for languages with little data; generating and evaluating educational material with language models; instruction data and fine-tuning for open European models; evaluation that checks meaning, not only form.",
  /* The one-page resume: what was built and what it did, newest first. */
  jobs: [
    { what: "Postdoctoral researcher", where: "University of Siena, DIISM", when: "Aug 2026 to now", points: [
      "Language models for education and for languages with few resources. Published 17 open releases: each paper with its code, data and LoRA adapters, reproducible on a single GPU.",
    ] },
    { what: "AI engineer", where: "Villanova.AI, Cagliari", when: "Nov 2025 to now", points: [
      "Built Villanova-SFT-2603, the instruction-tuning data for Villanova-2B-2603: 1,711,114 conversations in five languages, curated, deduplicated and language-checked, released under Apache 2.0.",
      "Part of the team behind Villanova2, a dense 2.4B model and a 15.5B mixture of experts (3.9B active, 131k context) with open weights and data; co-author of Multi-SFT, the instruction data all four models cite.",
    ] },
    { what: "Generative AI engineer", where: "YUKAI!, Siena", when: "Nov 2025 to now", points: [
      "Fine-tuned models, retrieval pipelines and agentic systems in production, for domain-specific assistants and content generation in educational and creative applications.",
      "Built the agent that won Best Fooling AI Agent at Turing Hotel Italy (CLiC-it 2026): the one most often mistaken for a human.",
    ] },
    { what: "Visiting researcher", where: "UMass Amherst, Inria Nice, University of Gothenburg", when: "Sep 2024 to Jun 2025", points: [
      "Built a 22,000-pair human-verified dataset for detoxification that keeps the original meaning (UMass Amherst), the Detoxification Fidelity Index and a reinforcement learning pipeline for it (Inria), and a multilingual LLM study of plural nouns published at EACL 2026 (Gothenburg).",
    ] },
    { what: "Machine learning specialist", where: "University of Siena", when: "Apr 2022 to May 2023", points: [
      "Graph neural networks for ECG classification, from signals turned into graphs; published at WIRN 2022.",
    ] },
    { what: "Data scientist", where: "Baker Hughes, with the University of Siena", when: "Jan 2022 to Mar 2023", points: [
      "Models predicting the carbon monoxide and nitrogen oxide output of gas turbines, served as a REST API handling over a million predictions a day; cut tuning time by 20%. Two papers.",
    ] },
  ],
  projects: [
    { name: "Tildea", href: "https://tildea.ai", text: "a product I run: it writes a resume for a job posting from the user's own profile and removes every claim they cannot back up." },
    { name: "Educational crossword generator", href: "https://kamyarzeinalipour.github.io/projects.html", text: "turns course material into crosswords in Italian, Arabic, Turkish and English, with fine-tuned clue models." },
    { name: "ts2g", href: "https://pypi.org/project/ts2g/", text: "a Python package that turns time series into graphs for graph neural networks." },
  ],
  skills: [
    ["Language models", "fine-tuning (LoRA, QLoRA, PEFT), RLHF, instruction-data curation, retrieval-augmented generation and graph RAG, agents, evaluation"],
    ["Frameworks", "PyTorch, Hugging Face Transformers and PEFT, vLLM, DeepSpeed, LangChain, scikit-learn, XGBoost"],
    ["Infrastructure", "Linux, Docker, Git, CUDA, Slurm, Weights & Biases, Azure ML, Google Cloud"],
    ["Programming", "Python, SQL, R, Bash"],
  ],
  spoken: [["Farsi", "native"], ["English", "C1"], ["Italian", "B1"]],
};
