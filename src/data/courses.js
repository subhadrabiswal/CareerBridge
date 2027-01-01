// 40 realistic Odisha and India courses across all 12 career areas
// Every area includes degree/diploma options plus at least one 'skill' lower-barrier path

export const COURSES = [
  // ================= 1. ENGINEERING (4) =================
  {
    id: 'btech-cse',
    name: 'B.Tech Computer Science & IT',
    area: 'engineering',
    level: 'degree',
    needsStream: ['Science'],
    keySubjects: { Maths: 0.45, Physics: 0.25, Chemistry: 0.15, English: 0.15 },
    track: 'QUANT',
    about: 'Build software, websites, and mobile apps for IT companies and startups.',
    path: {
      early: 'Focus on Class 8–10 Maths and Science, and practise basic coding or logic puzzles.',
      late: 'Choose Physics, Chemistry, and Maths in Class 11–12 and prepare for JEE Main / OJEE.',
    },
    exams: [
      { name: 'JEE Main', note: 'indicative - check the official website', subjects: ['Maths', 'Physics', 'Chemistry'] },
      { name: 'OJEE', note: 'indicative - check the official website', subjects: ['Maths', 'Physics', 'Chemistry'] },
    ],
  },
  {
    id: 'btech-civil',
    name: 'B.Tech Civil / Mechanical Engineering',
    area: 'engineering',
    level: 'degree',
    needsStream: ['Science'],
    keySubjects: { Maths: 0.4, Physics: 0.35, Chemistry: 0.15, English: 0.1 },
    track: 'QUANT',
    about: 'Design roads, bridges, buildings, solar systems, and industrial machines.',
    path: {
      early: 'Build strong geometry and physics fundamentals in Class 8–10.',
      late: 'Take PCM in Class 11–12 and target JEE Main or OJEE B.Tech counselling.',
    },
    exams: [
      { name: 'JEE Main', note: 'indicative - check the official website', subjects: ['Maths', 'Physics', 'Chemistry'] },
      { name: 'OJEE', note: 'indicative - check the official website', subjects: ['Maths', 'Physics', 'Chemistry'] },
    ],
  },
  {
    id: 'diploma-polytechnic',
    name: 'Polytechnic Engineering Diploma',
    area: 'engineering',
    level: 'diploma',
    needsStream: null,
    keySubjects: { Maths: 0.45, Physics: 0.35, English: 0.2 },
    track: 'QUANT',
    about: 'A 3-year practical engineering diploma you can join right after Class 10.',
    path: {
      early: 'Keep Class 10 Maths and Science strong and apply through DET Odisha.',
      late: 'Apply via DET Odisha Lateral Entry after Class 12 Science or ITI.',
    },
    exams: [
      { name: 'Polytechnic (DET Odisha)', note: 'indicative - check the official website', subjects: ['Maths', 'Science', 'English'] },
    ],
  },
  {
    id: 'skill-coding-it',
    name: 'ITI / Certificate in Computer Operator & Programming (COPA)',
    area: 'engineering',
    level: 'skill',
    needsStream: null,
    keySubjects: { Maths: 0.5, English: 0.3, Science: 0.2 },
    track: 'QUANT',
    about: 'A 1-year job-ready computer and office software course with low fees.',
    path: {
      early: 'Complete Class 10 and apply through SAMS Odisha ITI (SCVT) counselling.',
      late: 'Join a 1-year COPA or NIELIT IT certificate alongside or after Class 12.',
    },
    exams: [
      { name: 'ITI (SCVT Odisha)', note: 'indicative - check the official website', subjects: ['Maths', 'English'] },
    ],
  },

  // ================= 2. HEALTHCARE (4) =================
  {
    id: 'mbbs-medical',
    name: 'MBBS / BDS (Doctor)',
    area: 'healthcare',
    level: 'degree',
    needsStream: ['Science'],
    keySubjects: { Biology: 0.5, Chemistry: 0.25, Physics: 0.15, English: 0.1 },
    track: 'SCIENCE',
    about: 'Become a qualified doctor serving in government hospitals, PHCs, and clinics.',
    path: {
      early: 'Score well in Class 8–10 Science and build curiosity about human biology.',
      late: 'Choose Physics, Chemistry, and Biology in Class 11–12 and prepare for NEET UG.',
    },
    exams: [
      { name: 'NEET', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Physics'] },
    ],
  },
  {
    id: 'bsc-nursing',
    name: 'B.Sc Nursing',
    area: 'healthcare',
    level: 'degree',
    needsStream: ['Science'],
    keySubjects: { Biology: 0.4, Chemistry: 0.25, Physics: 0.15, English: 0.2 },
    track: 'SCIENCE',
    about: 'Train as a registered nurse for district hospitals, AIIMS, and community health.',
    path: {
      early: 'Focus on Class 8–10 Science and clear English communication.',
      late: 'Take PCB in Class 11–12 and appear for Odisha State Nursing / NEET admissions.',
    },
    exams: [
      { name: 'NEET', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Physics'] },
      { name: 'Odisha Nursing Admission', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'English'] },
    ],
  },
  {
    id: 'dpharm-bpharm',
    name: 'Diploma / B.Pharm (Pharmacy)',
    area: 'healthcare',
    level: 'diploma',
    needsStream: ['Science'],
    keySubjects: { Chemistry: 0.4, Maths: 0.25, Biology: 0.2, English: 0.15 },
    track: 'SCIENCE',
    about: 'Learn medicines, lab testing, and pharmacy management with less Biology pressure.',
    path: {
      early: 'Build steady marks in Class 8–10 Science and Maths.',
      late: 'With PCM or PCB in Class 11–12, apply through OJEE for B.Pharm or D.Pharm.',
    },
    exams: [
      { name: 'OJEE', note: 'indicative - check the official website', subjects: ['Chemistry', 'Physics', 'Maths', 'Biology'] },
    ],
  },
  {
    id: 'skill-lab-assistant',
    name: 'Certificate in Medical Lab Technician / Health Worker (ANM)',
    area: 'healthcare',
    level: 'skill',
    needsStream: null,
    keySubjects: { Science: 0.4, English: 0.35, Maths: 0.25 },
    track: 'SCIENCE',
    about: 'Short practical training to work as a lab assistant or rural health worker.',
    path: {
      early: 'Finish Class 10 Science and look for state paramedical or ANM training centres.',
      late: 'Apply for DMLT / ANM / Health Worker courses after Class 12.',
    },
    exams: [
      { name: 'Odisha Paramedical / DMET Admission', note: 'indicative - check the official website', subjects: ['Science', 'English'] },
    ],
  },

  // ================= 3. TEACHING (3) =================
  {
    id: 'integrated-bed',
    name: 'Integrated B.A./B.Sc + B.Ed (School Teacher)',
    area: 'teaching',
    level: 'degree',
    needsStream: null,
    keySubjects: { English: 0.35, Language: 0.35, 'Social Science': 0.3 },
    track: 'VERBAL',
    about: 'Become a trained government or private school teacher in Odisha.',
    path: {
      early: 'Practise reading clearly in Odia, Hindi, and English and helping classmates.',
      late: 'Take any stream in Class 11–12 and appear for CUET / Odisha State B.Ed entrance.',
    },
    exams: [
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'Language', 'Social Science'] },
      { name: 'Odisha TET/CTET', note: 'indicative - check the official website', subjects: ['English', 'Language', 'Maths', 'Social Science'] },
    ],
  },
  {
    id: 'deled-ct',
    name: 'D.El.Ed / CT (Primary Teacher Diploma)',
    area: 'teaching',
    level: 'diploma',
    needsStream: null,
    keySubjects: { Language: 0.4, English: 0.3, Maths: 0.3 },
    track: 'VERBAL',
    about: 'A 2-year diploma after Class 12 to teach Classes 1–8 in Odisha schools.',
    path: {
      early: 'Build strong Class 8–10 basics across Language, Maths, and Social Science.',
      late: 'Score 50%+ in Class 12 and apply for Odisha D.El.Ed (CT) and OTET.',
    },
    exams: [
      { name: 'Odisha TET/CTET', note: 'indicative - check the official website', subjects: ['Language', 'English', 'Maths'] },
    ],
  },
  {
    id: 'skill-early-childhood',
    name: 'Certificate in Early Childhood & Anganwadi Education',
    area: 'teaching',
    level: 'skill',
    needsStream: null,
    keySubjects: { Language: 0.5, English: 0.3, 'Social Science': 0.2 },
    track: 'VERBAL',
    about: 'Short training to teach young children in playschools, balwadis, and NGOs.',
    path: {
      early: 'Finish Class 10 and practise storytelling and child-friendly activities.',
      late: 'Join a 6–12 month ECCE certificate after Class 10 or 12.',
    },
    exams: [
      { name: 'State ECCE / NIOS Certificate', note: 'indicative - check the official website', subjects: ['Language', 'English'] },
    ],
  },

  // ================= 4. GOVERNMENT & CIVIL SERVICES (3) =================
  {
    id: 'ba-civil-services',
    name: 'Graduation + OPSC / OSSC CGL (Officer & Clerk)',
    area: 'civil',
    level: 'degree',
    needsStream: null,
    keySubjects: { 'Social Science': 0.25, History: 0.25, Maths: 0.25, English: 0.25 },
    track: 'VERBAL',
    about: 'Prepare for Odisha administrative, revenue, and secretariat officer roles.',
    path: {
      early: 'Read newspapers and master Class 8–10 History, Civics, and Geography.',
      late: 'Choose a degree via CUET and start daily GK + reasoning practice for OSSC CGL.',
    },
    exams: [
      { name: 'OSSC CGL/CHSL', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Social Science'] },
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'History', 'Political Science'] },
    ],
  },
  {
    id: 'osssc-ri-amin',
    name: 'OSSSC / OSSC CHSL (RI, Amin, Junior Clerk)',
    area: 'civil',
    level: 'diploma',
    needsStream: null,
    keySubjects: { Maths: 0.35, English: 0.35, Language: 0.3 },
    track: 'VERBAL',
    about: 'State government clerical, Revenue Inspector, and district office jobs after Class 12.',
    path: {
      early: 'Strengthen Class 8–10 Maths, Odia grammar, and English basics.',
      late: 'Complete Class 12 in any stream and practise OSSC CHSL and OSSSC mock tests.',
    },
    exams: [
      { name: 'OSSSC', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Language'] },
      { name: 'OSSC CGL/CHSL', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Language'] },
    ],
  },
  {
    id: 'skill-csc-deo',
    name: 'Data Entry & Citizen Seva Kendra (CSC) Operator',
    area: 'civil',
    level: 'skill',
    needsStream: null,
    keySubjects: { English: 0.45, Language: 0.35, Maths: 0.2 },
    track: 'VERBAL',
    about: 'Learn typing, online government forms, and digital services for rural centres.',
    path: {
      early: 'Practise typing and digital literacy after Class 10.',
      late: 'Get a PGDCA / DEO certificate and apply for district data entry or CSC work.',
    },
    exams: [
      { name: 'OSSSC', note: 'indicative - check the official website', subjects: ['English', 'Language', 'Maths'] },
    ],
  },

  // ================= 5. RAILWAYS (3) =================
  {
    id: 'rrb-ntpc-graduate',
    name: 'RRB NTPC (Station Master / Commercial Clerk)',
    area: 'railways',
    level: 'degree',
    needsStream: null,
    keySubjects: { Maths: 0.45, English: 0.3, 'Social Science': 0.25 },
    track: 'QUANT',
    about: 'Manage railway stations, tickets, and train operations across Indian Railways.',
    path: {
      early: 'Focus on Class 8–10 speed maths, percentages, and India GK.',
      late: 'Complete Class 12 or graduation and prepare for RRB NTPC CBT-1 & CBT-2.',
    },
    exams: [
      { name: 'RRB NTPC/Group D/ALP', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Social Science'] },
    ],
  },
  {
    id: 'rrb-alp-technician',
    name: 'RRB Assistant Loco Pilot (ALP) & Technician',
    area: 'railways',
    level: 'diploma',
    needsStream: null,
    keySubjects: { Maths: 0.4, Physics: 0.35, English: 0.25 },
    track: 'QUANT',
    about: 'Operate trains or maintain railway engines and electrical signals.',
    path: {
      early: 'Finish Class 10 with good Maths and Science, then join ITI or Polytechnic.',
      late: 'Take PCM in Class 12 or complete a Diploma/ITI to qualify for RRB ALP.',
    },
    exams: [
      { name: 'RRB NTPC/Group D/ALP', note: 'indicative - check the official website', subjects: ['Maths', 'Science', 'Physics'] },
      { name: 'Polytechnic (DET Odisha)', note: 'indicative - check the official website', subjects: ['Maths', 'Science'] },
    ],
  },
  {
    id: 'skill-rrb-groupd',
    name: 'ITI + RRB Group D / Track Maintainer',
    area: 'railways',
    level: 'skill',
    needsStream: null,
    keySubjects: { Maths: 0.5, Science: 0.5 },
    track: 'QUANT',
    about: 'Entry-level permanent Indian Railways technical and track support jobs after Class 10/ITI.',
    path: {
      early: 'Complete Class 10 and enrol in an NCVT/SCVT ITI trade like Fitter or Electrician.',
      late: 'Combine ITI with daily basic Maths and Science practice for RRB Group D.',
    },
    exams: [
      { name: 'ITI (SCVT)', note: 'indicative - check the official website', subjects: ['Maths', 'Science'] },
      { name: 'RRB NTPC/Group D/ALP', note: 'indicative - check the official website', subjects: ['Maths', 'Science'] },
    ],
  },

  // ================= 6. BANKING & FINANCE (3) =================
  {
    id: 'bcom-ibps-po',
    name: 'B.Com / BBA + Bank PO & Clerk (IBPS / SBI)',
    area: 'banking',
    level: 'degree',
    needsStream: null,
    keySubjects: { Maths: 0.3, Accountancy: 0.25, Economics: 0.2, English: 0.25 },
    track: 'QUANT',
    about: 'Work as an officer or clerk in public sector banks like SBI and UCO Bank.',
    path: {
      early: 'Build fast mental calculation and strong English reading in Class 8–10.',
      late: 'Take Commerce (or any stream) in Class 11–12 and prepare for IBPS/SBI after degree.',
    },
    exams: [
      { name: 'IBPS/SBI', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Economics'] },
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['Accountancy', 'Economics', 'English'] },
    ],
  },
  {
    id: 'ca-accounting',
    name: 'Chartered Accountancy (CA Foundation) & Tax',
    area: 'banking',
    level: 'diploma',
    needsStream: ['Commerce', 'Science'],
    keySubjects: { Accountancy: 0.45, Maths: 0.3, Economics: 0.25 },
    track: 'QUANT',
    about: 'Specialize in business auditing, GST, and financial accounting.',
    path: {
      early: 'Practise ratio, percentage, and profit-loss problems in Class 8–10.',
      late: 'Take Commerce with Maths in Class 11–12 and register for CA Foundation.',
    },
    exams: [
      { name: 'CA Foundation (ICAI)', note: 'indicative - check the official website', subjects: ['Accountancy', 'Maths', 'Economics'] },
    ],
  },
  {
    id: 'skill-tally-gst',
    name: 'Certificate in Tally, GST & Bank Mitra',
    area: 'banking',
    level: 'skill',
    needsStream: null,
    keySubjects: { Maths: 0.5, English: 0.3, Accountancy: 0.2 },
    track: 'QUANT',
    about: 'A short practical course for shop accounting, GST billing, and rural banking.',
    path: {
      early: 'Complete Class 10 Maths and learn basic computer spreadsheets.',
      late: 'Join a 3–6 month Tally Prime + GST certificate after Class 12.',
    },
    exams: [
      { name: 'IBPS/SBI', note: 'indicative - check the official website', subjects: ['Maths', 'English'] },
    ],
  },

  // ================= 7. DEFENCE & POLICE (3) =================
  {
    id: 'nda-defence-officer',
    name: 'NDA / CDS (Army, Navy, Air Force Officer)',
    area: 'defence',
    level: 'degree',
    needsStream: null,
    keySubjects: { Maths: 0.45, English: 0.3, 'Social Science': 0.25 },
    track: 'MIXED',
    about: 'Join the Indian Armed Forces as a commissioned officer after Class 12.',
    path: {
      early: 'Stay physically fit, join NCC/sports, and focus on Class 8–10 Maths and English.',
      late: 'Prepare for UPSC NDA written exam (Maths + General Ability) during Class 11–12.',
    },
    exams: [
      { name: 'NDA', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Social Science'] },
    ],
  },
  {
    id: 'odisha-police-si',
    name: 'Odisha Police SI & Sub-Inspector',
    area: 'defence',
    level: 'diploma',
    needsStream: null,
    keySubjects: { English: 0.35, Language: 0.35, 'Social Science': 0.3 },
    track: 'MIXED',
    about: 'Lead local policing and citizen safety across Odisha police stations.',
    path: {
      early: 'Build discipline, running stamina, and strong Odia & English writing.',
      late: 'Complete graduation in any stream and prepare for Odisha Police SI written & physical.',
    },
    exams: [
      { name: 'Odisha Police SI', note: 'indicative - check the official website', subjects: ['English', 'Language', 'Social Science'] },
    ],
  },
  {
    id: 'skill-agniveer-constable',
    name: 'Agniveer & Odisha Police Constable',
    area: 'defence',
    level: 'skill',
    needsStream: null,
    keySubjects: { Maths: 0.4, Science: 0.3, English: 0.3 },
    track: 'MIXED',
    about: 'Join the Army, Navy, Air Force, or State Police right after Class 10 or 12.',
    path: {
      early: 'Focus on daily running, Class 10 Maths, Science, and General Knowledge.',
      late: 'Apply for Agniveer or Odisha Police Constable recruitment after Class 10/12.',
    },
    exams: [
      { name: 'Agniveer', note: 'indicative - check the official website', subjects: ['Maths', 'Science', 'English'] },
      { name: 'Odisha Police Constable', note: 'indicative - check the official website', subjects: ['Maths', 'English', 'Language'] },
    ],
  },

  // ================= 8. BUSINESS & ENTREPRENEURSHIP (3) =================
  {
    id: 'bba-mba-business',
    name: 'BBA / Integrated Management (Business & Marketing)',
    area: 'business',
    level: 'degree',
    needsStream: null,
    keySubjects: { Economics: 0.25, 'Business Studies': 0.25, Maths: 0.25, English: 0.25 },
    track: 'QUANT',
    about: 'Learn how to manage companies, sales teams, and growing startups.',
    path: {
      early: 'Understand profit-loss, communication, and teamwork in Class 8–10.',
      late: 'Take Commerce or any stream in Class 11–12 and apply for BBA via CUET.',
    },
    exams: [
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['Business Studies', 'Economics', 'English'] },
    ],
  },
  {
    id: 'diploma-retail-coop',
    name: 'Diploma in Retail, Agri-Business & Cooperative Management',
    area: 'business',
    level: 'diploma',
    needsStream: null,
    keySubjects: { Maths: 0.4, English: 0.35, Economics: 0.25 },
    track: 'QUANT',
    about: 'Run retail stores, FPO cooperatives, and rural supply chains effectively.',
    path: {
      early: 'Practise Class 8–10 commercial maths and clear speaking.',
      late: 'Join a 1–2 year business or retail management diploma after Class 12.',
    },
    exams: [
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'Economics', 'Maths'] },
    ],
  },
  {
    id: 'skill-digital-marketing-msme',
    name: 'Certificate in Small Business, E-Commerce & Digital Marketing',
    area: 'business',
    level: 'skill',
    needsStream: null,
    keySubjects: { English: 0.45, Maths: 0.35, Language: 0.2 },
    track: 'QUANT',
    about: 'Sell local Odisha products online and manage small enterprise finances.',
    path: {
      early: 'Learn smartphone sales tools, pricing, and customer communication.',
      late: 'Complete a short PMKVY / MSME entrepreneurship certificate.',
    },
    exams: [
      { name: 'PMKVY / MSME Entrepreneurship Assessment', note: 'indicative - check the official website', subjects: ['English', 'Maths'] },
    ],
  },

  // ================= 9. AGRICULTURE & ALLIED (4) =================
  {
    id: 'bsc-agriculture-ouat',
    name: 'B.Sc Agriculture (OUAT)',
    area: 'agriculture',
    level: 'degree',
    needsStream: ['Science'],
    keySubjects: { Biology: 0.35, Chemistry: 0.3, Physics: 0.2, Maths: 0.15 },
    track: 'SCIENCE',
    about: 'Study modern crop science, soil health, and irrigation at OUAT Bhubaneswar.',
    path: {
      early: 'Focus on Class 8–10 Science, plants, and local farming methods.',
      late: 'Choose PCB or PCM in Class 11–12 and appear for OUAT admission.',
    },
    exams: [
      { name: 'OUAT admission', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Physics', 'Maths'] },
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Physics'] },
    ],
  },
  {
    id: 'bvsc-fisheries',
    name: 'B.V.Sc (Veterinary) & Fisheries Science',
    area: 'agriculture',
    level: 'degree',
    needsStream: ['Science'],
    keySubjects: { Biology: 0.5, Chemistry: 0.3, Physics: 0.2 },
    track: 'SCIENCE',
    about: 'Care for livestock, poultry, and coastal/inland fisheries in Odisha.',
    path: {
      early: 'Develop interest in animal care and Class 8–10 Biology topics.',
      late: 'Take PCB in Class 11–12 and apply via NEET / OUAT admission.',
    },
    exams: [
      { name: 'OUAT admission', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Physics'] },
      { name: 'NEET', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Physics'] },
    ],
  },
  {
    id: 'diploma-agro-polytechnic',
    name: 'Diploma in Agro-Polytechnic (OUAT)',
    area: 'agriculture',
    level: 'diploma',
    needsStream: ['Science'],
    keySubjects: { Biology: 0.35, Chemistry: 0.35, Maths: 0.3 },
    track: 'SCIENCE',
    about: 'A 2-year practical diploma in horticulture, seeds, and farm technology.',
    path: {
      early: 'Keep Class 10 Science strong to enter Science stream in Class 11.',
      late: 'Apply for OUAT Agro-Polytechnic centres across Odisha after Class 12.',
    },
    exams: [
      { name: 'OUAT admission', note: 'indicative - check the official website', subjects: ['Biology', 'Chemistry', 'Maths'] },
    ],
  },
  {
    id: 'skill-organic-dairy',
    name: 'Certificate in Organic Farming, Soil Testing & Dairy Care',
    area: 'agriculture',
    level: 'skill',
    needsStream: null,
    keySubjects: { Science: 0.5, Maths: 0.3, Language: 0.2 },
    track: 'SCIENCE',
    about: 'Hands-on training from Krishi Vigyan Kendras for modern profitable farming.',
    path: {
      early: 'Join school eco-clubs and learn soil and water conservation basics.',
      late: 'Enrol in free KVK / Skill India agriculture certificates after Class 10 or 12.',
    },
    exams: [
      { name: 'ASCI / KVK Skill Assessment', note: 'indicative - check the official website', subjects: ['Science', 'Maths'] },
    ],
  },

  // ================= 10. CREATIVE ARTS & DESIGN (3) =================
  {
    id: 'bdes-nift-nid',
    name: 'B.Des (Fashion, Product & Graphic Design)',
    area: 'creative',
    level: 'degree',
    needsStream: null,
    keySubjects: { English: 0.45, Language: 0.3, Maths: 0.25 },
    track: 'CREATIVE',
    about: 'Design textiles, digital graphics, and products at NIFT Bhubaneswar or NID.',
    path: {
      early: 'Keep a daily sketchbook and observe local Odisha crafts like Pattachitra and Ikat.',
      late: 'Complete Class 12 in any stream and prepare a portfolio for NIFT/NID.',
    },
    exams: [
      { name: 'NIFT/NID', note: 'indicative - check the official website', subjects: ['English', 'Maths'] },
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'Language'] },
    ],
  },
  {
    id: 'bfa-fine-arts',
    name: 'Bachelor of Fine Arts & Animation (BFA)',
    area: 'creative',
    level: 'diploma',
    needsStream: null,
    keySubjects: { English: 0.4, Language: 0.4, 'Social Science': 0.2 },
    track: 'CREATIVE',
    about: 'Train in painting, sculpture, 2D/3D animation, and visual media.',
    path: {
      early: 'Participate in drawing competitions and build a small folder of artworks.',
      late: 'Apply after Class 12 to B.K. College of Art & Crafts (Bhubaneswar) or CUET Fine Arts.',
    },
    exams: [
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'Language'] },
    ],
  },
  {
    id: 'skill-handicraft-media',
    name: 'Certificate in Graphic Design, Video Editing & Handicrafts',
    area: 'creative',
    level: 'skill',
    needsStream: null,
    keySubjects: { English: 0.5, Language: 0.5 },
    track: 'CREATIVE',
    about: 'Practical creative skills for local media studios, printing, and craft businesses.',
    path: {
      early: 'Practise poster making, photography, or handloom design at home.',
      late: 'Take a 6-month graphic/video or craft design certificate after Class 10 or 12.',
    },
    exams: [
      { name: 'Media & Handicraft Skill Certificate', note: 'indicative - check the official website', subjects: ['English', 'Language'] },
    ],
  },

  // ================= 11. LAW & PUBLIC SERVICE (3) =================
  {
    id: 'ballb-integrated',
    name: '5-Year Integrated BA LLB (Advocate & Judiciary)',
    area: 'law',
    level: 'degree',
    needsStream: null,
    keySubjects: { English: 0.35, 'Political Science': 0.25, History: 0.2, 'Social Science': 0.2 },
    track: 'VERBAL',
    about: 'Study law directly after Class 12 to become an advocate, judge, or legal advisor.',
    path: {
      early: 'Read stories and news, and practise clear speaking in Class 8–10 Social Science.',
      late: 'Choose any stream in Class 11–12 and prepare for CLAT or university law entrances.',
    },
    exams: [
      { name: 'CLAT', note: 'indicative - check the official website', subjects: ['English', 'Political Science', 'History'] },
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'Political Science'] },
    ],
  },
  {
    id: 'llb-after-grad',
    name: '3-Year LLB / Public Policy',
    area: 'law',
    level: 'diploma',
    needsStream: null,
    keySubjects: { English: 0.4, Language: 0.3, 'Social Science': 0.3 },
    track: 'VERBAL',
    about: 'Enter the legal profession or social welfare services after graduation.',
    path: {
      early: 'Develop strong reading habits in Odia, Hindi, and English.',
      late: 'Complete a BA/B.Com/B.Sc degree first, then take the Odisha / CUET LLB entrance.',
    },
    exams: [
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['English', 'Social Science'] },
    ],
  },
  {
    id: 'skill-paralegal-ngo',
    name: 'Certificate in Paralegal Aid & Panchayat Documentation',
    area: 'law',
    level: 'skill',
    needsStream: null,
    keySubjects: { Language: 0.45, English: 0.35, 'Social Science': 0.2 },
    track: 'VERBAL',
    about: 'Assist rural families with legal aid forms, RTI applications, and citizen rights.',
    path: {
      early: 'Learn how local Gram Panchayat and block offices serve citizens.',
      late: 'Join a paralegal volunteer or NGO community law certificate after Class 10/12.',
    },
    exams: [
      { name: 'NALSA / State Legal Aid Training', note: 'indicative - check the official website', subjects: ['Language', 'English'] },
    ],
  },

  // ================= 12. SKILLED TRADES & VOCATIONAL (4) =================
  {
    id: 'bvoc-industrial',
    name: 'B.Voc (Bachelor of Vocation in Manufacturing / Renewable Energy)',
    area: 'skilled',
    level: 'degree',
    needsStream: null,
    keySubjects: { Maths: 0.4, Science: 0.35, English: 0.25 },
    track: 'MIXED',
    about: 'A 3-year practical degree combining workshop training with industry jobs.',
    path: {
      early: 'Keep Class 8–10 Maths and Science steady and enjoy hands-on labs.',
      late: 'Join a B.Voc programme after Class 12 or ITI through state/CUET admissions.',
    },
    exams: [
      { name: 'CUET', note: 'indicative - check the official website', subjects: ['Maths', 'English'] },
    ],
  },
  {
    id: 'polytechnic-vocational',
    name: 'Polytechnic Diploma in Electrical / Automobile',
    area: 'skilled',
    level: 'diploma',
    needsStream: null,
    keySubjects: { Maths: 0.45, Science: 0.35, English: 0.2 },
    track: 'MIXED',
    about: 'Become a junior technician or supervisor in power plants, solar, and auto service.',
    path: {
      early: 'Pass Class 10 with Maths and Science and apply for Polytechnic (DET Odisha).',
      late: 'Enter via DET Odisha Lateral Entry after Class 12 or ITI.',
    },
    exams: [
      { name: 'Polytechnic (DET Odisha)', note: 'indicative - check the official website', subjects: ['Maths', 'Science', 'English'] },
    ],
  },
  {
    id: 'skill-iti-electrician',
    name: 'ITI Electrician / Fitter (SCVT / NCVT)',
    area: 'skilled',
    level: 'skill',
    needsStream: null,
    keySubjects: { Maths: 0.5, Science: 0.5 },
    track: 'MIXED',
    about: 'High-demand 2-year ITI trade for railways, electricity boards, and self-employment.',
    path: {
      early: 'Complete Class 10 and apply online on SAMS Odisha for Government ITI seats.',
      late: 'Join ITI Electrician/Fitter or apprenticeship right after Class 10 or 12.',
    },
    exams: [
      { name: 'ITI (SCVT)', note: 'indicative - check the official website', subjects: ['Maths', 'Science'] },
    ],
  },
  {
    id: 'skill-solar-welder',
    name: 'ITI Welder / Solar Panel Technician',
    area: 'skilled',
    level: 'skill',
    needsStream: null,
    keySubjects: { Maths: 0.45, Science: 0.35, Language: 0.2 },
    track: 'MIXED',
    about: 'A 1-year trade ideal for Class 8/10 students seeking fast local employment.',
    path: {
      early: 'Pass Class 8 or 10 and apply to your nearest district ITI or Skill India centre.',
      late: 'Finish a 1-year Welder or Solar PV installer course with industry apprenticeship.',
    },
    exams: [
      { name: 'ITI (SCVT)', note: 'indicative - check the official website', subjects: ['Maths', 'Science'] },
    ],
  },
]





/*
  FILE: Catalog of 40 realistic Odisha and India courses across all 12 career areas.
  CONTAINS: COURSES array with area, level (degree/diploma/skill), stream rules, subject weights, track, early/late paths, and indicative exams.
  IMPORTS FROM: None.
  USED BY: src/utils/recommender.js, src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx.
*/
