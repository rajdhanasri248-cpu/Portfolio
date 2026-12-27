export const PROFILE = {
  name: 'Dhanasri R.',
  fullName: 'Dhanasri Rajkumar',
  headline: 'Building Intelligent Systems. Solving Real Problems.',
  role: 'Aspiring Software Engineer · AI/ML Enthusiast · Researcher',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'rajdhanasri248@gmail.com',
  githubUrl: 'https://github.com/rajdhanasri248-cpu',
  linkedinUrl: 'https://www.linkedin.com/in/dhanasri-rajkumar-790062329/',
  resumePath: '/assets/aistudio/Dhanasri_R_Resume_f30c9ec5.pdf',
  portraitPath: '/src/assets/images/dhanasri_dark_portrait_1798345935611.jpg',
  education: {
    institution: 'Kalaignar Karunanidhi Institute of Technology (KIT), Coimbatore',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024 – 2028',
    year: 'Third Year Undergraduate',
  },
  intro:
    'Third-year Computer Science Engineering student focused on scalable backend systems, applied AI, and deterministic engineering. Co-authored an IEEE-published hybrid quantum-classical machine learning paper and solved over 1,000 algorithmic problems across LeetCode and CodeChef.',
};

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '1,000+',
    label: 'Problems Solved',
    detail: 'LeetCode & CodeChef combined',
  },
  {
    value: '1601',
    label: 'LeetCode Peak Rating',
    detail: '370+ solved · 50 & 100 Days Badges',
  },
  {
    value: '1527',
    label: 'CodeChef Peak Rating',
    detail: '640+ solved · Gold Problem Solver',
  },
  {
    value: 'IEEE',
    label: 'Published Researcher',
    detail: 'ICSSCA-2026 · Hybrid Quantum ML',
  },
];

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'AI & ML'
  | 'Development'
  | 'Tools & Data';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  context: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'AI & ML',
  'Development',
  'Tools & Data',
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming',
    context: 'ML pipelines, quantum simulation & FastAPI backends',
  },
  {
    name: 'C++',
    category: 'Programming',
    context: 'Competitive programming, DSA & algorithmic optimization',
  },
  {
    name: 'SQL',
    category: 'Programming',
    context: 'Relational modeling, indexing & idempotency constraints',
  },
  {
    name: 'TypeScript',
    category: 'Programming',
    context: 'Type-safe React frontends & Node.js service APIs',
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    context: 'Interactive web interfaces & asynchronous workflows',
  },
  {
    name: 'Machine Learning',
    category: 'AI & ML',
    context: 'Feature fusion, stratified cross-validation & ablation studies',
  },
  {
    name: 'Deep Learning',
    category: 'AI & ML',
    context: 'Lightweight CNN architectures & signal classification research',
  },
  {
    name: 'Generative AI',
    category: 'AI & ML',
    context: 'Campus workshops as Google Student Ambassador & AI tooling',
  },
  {
    name: 'LLMs',
    category: 'AI & ML',
    context: 'Structured failure classification with deterministic policy gates',
  },
  {
    name: 'Quantum ML (PennyLane)',
    category: 'AI & ML',
    context: '4–8 qubit variational circuits for IEEE-published research',
  },
  {
    name: 'FastAPI',
    category: 'Development',
    context: 'High-throughput Python APIs for ML & monitoring workflows',
  },
  {
    name: 'REST APIs',
    category: 'Development',
    context: 'Resource modeling, webhook verification & reconciliation',
  },
  {
    name: 'React',
    category: 'Development',
    context: 'Component-driven dashboards & interactive visualizations',
  },
  {
    name: 'Node.js & Express',
    category: 'Development',
    context: 'Server-side payment orders & audit-logged event pipelines',
  },
  {
    name: 'Webhooks',
    category: 'Development',
    context: 'Signed Razorpay event handling & idempotent ingestion',
  },
  {
    name: 'Git',
    category: 'Tools & Data',
    context: 'Version control, branching workflows & collaborative reviews',
  },
  {
    name: 'GitHub',
    category: 'Tools & Data',
    context: 'Repository hosting, documentation & project maintenance',
  },
  {
    name: 'VS Code',
    category: 'Tools & Data',
    context: 'Primary environment for full-stack, Python & C++ engineering',
  },
  {
    name: 'MongoDB',
    category: 'Tools & Data',
    context: 'CRUD, schema design, aggregation & indexing (Skill Badges)',
  },
  {
    name: 'SQLite',
    category: 'Tools & Data',
    context: 'Lightweight embedded persistence & transactional prototyping',
  },
];

export const CS_FUNDAMENTALS = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
];

export type ProjectCategory = 'All' | 'Systems & AI' | 'Web Apps' | 'Research & IoT';

export interface ProjectItem {
  id: 'twiggy' | 'revpay' | 'brainplot' | 'microguard' | 'ecg';
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  period: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  visualNote: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Systems & AI',
  'Web Apps',
  'Research & IoT',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'twiggy',
    title: 'Twiggy Genie',
    subtitle: 'AI-Native Food Ordering Platform, Commerce API & MCP Server',
    category: 'Systems & AI',
    period: 'Dec 2026',
    summary:
      'Full-stack food ordering platform across 120 restaurants and 3,000 dishes in 6 Indian cities, powered by a remote Streamable HTTP MCP server and server-side safety guardrails.',
    problem:
      'Giving an AI assistant direct access to real ordering APIs introduces serious risks: allergen violations, diet mismatches, cross-city orders, budget overruns, forged checkout IDs, and prompt injections hidden inside untrusted menu descriptions.',
    approach: [
      'Built a three-part architecture combining a Commerce API (SSE order lifecycle from PLACED to DELIVERED), a remote Streamable HTTP MCP server (/mcp) using @modelcontextprotocol/sdk with HMAC-SHA256 Bearer auth, and a streaming Genie web app with voice ordering and tool-call traces.',
      'Registered 10 Zod-typed MCP tools (search_restaurants, get_menu, add_to_cart, view_cart, preview_order, place_order, track_order, cancel_order, clear_cart, get_user_profile) enforcing strict structured schemas.',
      'Hardened every mutation with server-side guardrails covering 3 dietary modes, 7 allergens, city boundary checks, closed-restaurant traps, ₹2,000 double-confirmation gates, single-use confirmation IDs, and prompt-injection stripping across 8 trap restaurants — verified by automated MCP trap tests.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'MCP SDK', 'Zod', 'SSE'],
    githubUrl: 'https://github.com/rajdhanasri248-cpu/Twiggy-genie',
    liveDemoUrl: 'https://twiggy-genie-omega-steel.vercel.app',
    visualNote: 'Interactive architecture preview of the MCP server, guardrails, and SSE lifecycle',
  },
  {
    id: 'revpay',
    title: 'REVPay / LiquiMesh',
    subtitle: 'AI-Powered Revenue Recovery & Financial Workflow System',
    category: 'Systems & AI',
    period: 'Sep 2026',
    summary:
      'A diagnose → decide → execute → audit payment recovery pipeline that pairs LLM failure classification with strict deterministic policy gates.',
    problem:
      'Failed digital payments silently erode revenue, yet handing direct financial execution authority to a probabilistic LLM introduces unacceptable treasury, compliance, and risk exposure.',
    approach: [
      'Designed a four-stage diagnose → decide → execute → audit pipeline where an LLM classifies failure causes (expired card, insufficient funds, bank-side failure, checkout abandonment) alongside a confidence score.',
      'Isolated the LLM completely from funds: a separate deterministic policy engine gates every recovery action across policy, authority, treasury, risk, and expected-value checks.',
      'Built the full payment lifecycle with server-created Razorpay orders, signed webhook verification, reconciliation, unique DB constraints for event idempotency, and an immutable audit timeline.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Razorpay', 'LLMs', 'Webhooks'],
    githubUrl: 'https://github.com/rajdhanasri248-cpu/revpay',
    liveDemoUrl: 'https://revpay.vercel.app',
    visualNote: 'Interactive architecture preview of the deterministic recovery pipeline',
  },
  {
    id: 'brainplot',
    title: 'BrainPlot',
    subtitle: 'Personal Productivity & Study Workflow Web Application',
    category: 'Web Apps',
    period: 'May 2026',
    summary:
      'An integrated daily planning dashboard uniting task calendars, habit tracking, study-time logs, mood-tagged journaling, and checkpoint-based goals.',
    problem:
      'Students often juggle fragmented note apps, timers, and spreadsheets that disconnect day-to-day execution habits from long-term semester and career milestones.',
    approach: [
      'Architected a unified web workspace connecting calendar-based task scheduling with habit streaks and focused study-time tracking.',
      'Added a mood-tagged reflection journal to surface personal patterns between focus habits, energy levels, and weekly consistency.',
      'Structured yearly goals around checkpoint-based progress so ambitious engineering targets translate into actionable weekly milestones.',
    ],
    stack: ['React', 'TypeScript', 'Web App', 'State Design'],
    githubUrl: 'https://github.com/rajdhanasri248-cpu/Brain-plot',
    liveDemoUrl: 'https://brainplot.netlify.app/',
    visualNote: 'Interface preview of calendar, habit consistency, and goal checkpoints',
  },
  {
    id: 'microguard',
    title: 'MicroGuard AI',
    subtitle: 'IoT-Based Environmental Monitoring Dashboard',
    category: 'Research & IoT',
    period: 'Applied Project',
    summary:
      'An IoT monitoring dashboard designed to ingest sensor streams, track threshold deviations, and surface structured anomaly alerts in real time.',
    problem:
      'Raw continuous sensor streams make manual monitoring error-prone, delaying early detection when environmental or device telemetry drifts outside safe operating bounds.',
    approach: [
      'Structured the dashboard around clear sensor telemetry views, threshold baselines, and concise alert escalation paths.',
      'Paired REST API ingestion concepts with Python-based anomaly detection workflows for clean separation between sensing and presentation.',
      'Focused on legible dark-mode data visualization and calm alert hierarchy to prevent operator fatigue during continuous monitoring.',
    ],
    stack: ['Python', 'Machine Learning', 'FastAPI', 'REST APIs', 'React'],
    githubUrl: 'https://github.com/rajdhanasri248-cpu/imot',
    liveDemoUrl: 'https://imot-5m3m.vercel.app/',
    visualNote: 'Conceptual dashboard preview of telemetry streams and threshold monitoring',
  },
  {
    id: 'ecg',
    title: 'ECG Rhythm Analysis',
    subtitle: 'AI-Based Cardiac Signal Classification Research',
    category: 'Research & IoT',
    period: 'Research Exploration',
    summary:
      'A cardiac signal analysis workflow applying deep learning to classify ECG rhythm patterns and study automated arrhythmia screening pipelines.',
    problem:
      'Manual inspection of long-duration electrocardiogram waveforms is time-intensive and demands reliable feature extraction to flag irregular cardiac rhythm patterns consistently.',
    approach: [
      'Explored preprocessing and waveform segmentation stages to prepare clean cardiac signal inputs for downstream neural models.',
      'Evaluated deep learning classification approaches aimed at distinguishing rhythmic patterns with interpretable diagnostic visualizations.',
      'Documented evaluation methodology carefully to emphasize reproducibility and rigorous validation over isolated headline scores.',
    ],
    stack: ['Python', 'Jupyter Notebook', 'Deep Learning', 'Signal Processing', 'Machine Learning'],
    githubUrl: 'https://github.com/rajdhanasri248-cpu/heart-rhythm-arrhythmia-detection',
    visualNote: 'Conceptual waveform visualization illustrating rhythm segmentation stages',
  },
];

export const RESEARCH_PAPER = {
  title:
    'A Hybrid Quantum–Classical Neural Network for Chilli Leaf Disease Classification: A Variational Quantum Feature-Fusion Approach',
  venue: 'IEEE Xplore · Presented at ICSSCA-2026',
  date: 'August 2026',
  authorship: '4th of 5 authors · Dhanasri R.',
  summary:
    'An empirical study investigating how low-qubit variational quantum circuits can complement lightweight classical convolutional networks for multi-class plant disease classification.',
  contributions: [
    'Co-authored a hybrid neural architecture coupling a lightweight classical CNN feature extractor with a 4–8 qubit variational quantum circuit simulated via PennyLane for five-class chilli leaf disease classification.',
    'Designed a rigorous evaluation protocol on a public 500-image, 5-class dataset using stratified 5-fold cross-validation across 3 random seeds.',
    'Conducted systematic ablation experiments varying qubit count and quantum circuit depth to measure feature-fusion stability and representation trade-offs.',
  ],
  tags: [
    'IEEE Xplore',
    'ICSSCA-2026',
    'PennyLane',
    '4–8 Qubits',
    '5-Fold Stratified CV × 3 Seeds',
  ],
  bibtex: `@inproceedings{chilli_hybrid_qcnn_2026,
  title={A Hybrid Quantum--Classical Neural Network for Chilli Leaf Disease Classification: A Variational Quantum Feature-Fusion Approach},
  booktitle={Proceedings of the International Conference on Smart Systems, Computing and Automation (ICSSCA-2026)},
  publisher={IEEE Xplore},
  year={2026},
  month={August}
}`,
};

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  description: string;
  category: string;
}

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    period: 'Nov 2026 – Present',
    role: 'Google Student Ambassador',
    organization: 'Google India · 2026 Semester 2 Cohort',
    description:
      'Selected for the 2026 Semester 2 cohort to champion Gemini and generative-AI tools on campus through hands-on workshops, technical sessions, and educational content.',
    category: 'Leadership',
  },
  {
    period: '2026',
    role: 'ICPC Asia West Amritapuri Regional Ambassador',
    organization: 'ICPC Asia West Amritapuri',
    description:
      'Representing the regional collegiate programming ecosystem on campus, fostering competitive programming discipline, algorithmic rigor, and team problem-solving.',
    category: 'Community',
  },
  {
    period: '2026',
    role: 'Additional Secretary',
    organization: 'Entrepreneurship Cell (E-Cell)',
    description:
      'Coordinating student-led initiatives, technical programs, speaker sessions, and collaborative events connecting engineering students with product thinking.',
    category: 'Leadership',
  },
  {
    period: 'Aug 2026',
    role: 'Idea Submission Accepted',
    organization: 'ISRO Bharatiya Antariksh Hackathon 2026',
    description:
      'Selected at the idea-submission stage for India’s national space-technology hackathon, applying engineering problem framing to real-world aerospace challenges.',
    category: 'Hackathon',
  },
];

export interface AchievementItem {
  title: string;
  issuer: string;
  detail: string;
  category: 'Research' | 'Competitive Programming' | 'Hackathon' | 'Certification';
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'IEEE Xplore Publication (ICSSCA-2026)',
    issuer: 'IEEE · August 2026',
    detail:
      'Co-authored (4th of 5 authors) a hybrid quantum-classical neural network paper evaluated with stratified 5-fold cross-validation across 3 seeds.',
    category: 'Research',
  },
  {
    title: 'ISRO Bharatiya Antariksh Hackathon 2026',
    issuer: 'ISRO · August 2026',
    detail:
      'Idea submission accepted for the national hackathon focused on space-technology innovation and applied problem solving.',
    category: 'Hackathon',
  },
  {
    title: 'Salesforce Agentblazer Innovator',
    issuer: 'Salesforce · 2026',
    detail:
      'Recognized for completing AI-agent and cloud workflow learning milestones aligned with modern enterprise engineering.',
    category: 'Certification',
  },
  {
    title: 'MongoDB Skill Badges',
    issuer: 'MongoDB',
    detail:
      'Verified technical badges across CRUD Operations, Schema Design, and Aggregation & Indexing for scalable document data modeling.',
    category: 'Certification',
  },
  {
    title: 'LeetCode Consistency & Contest Rating',
    issuer: 'LeetCode · Peak Rating 1601',
    detail:
      '370+ algorithmic problems solved alongside both the 50 Days and 100 Days consistency badges.',
    category: 'Competitive Programming',
  },
  {
    title: 'CodeChef Problem Solver Gold Badge',
    issuer: 'CodeChef · Peak Rating 1527',
    detail:
      '640+ problems solved across data structures, algorithms, greedy techniques, and dynamic programming.',
    category: 'Competitive Programming',
  },
];
