export const COURSES = [
  {
    id: 'btech-cse',
    icon: 'Cpu',
    name: 'B.Tech Computer Science (CSE)',
    stream: 'Science / Maths',
    duration: '4 Years',
    summary: 'Learn software coding, web/mobile apps, and computer systems for IT & tech careers.',
    weights: { reasoning: 0.45, numerical: 0.4, language: 0.15 },
    interests: ['Technology', 'Engineering'],
    exams: [
      {
        name: 'JEE Main',
        level: 'National (After Class 12)',
        subjects: ['Maths', 'Physics', 'Chemistry'],
      },
      {
        name: 'OJEE (Odisha Joint Entrance Exam)',
        level: 'State (Odisha)',
        subjects: ['Maths', 'Physics', 'Chemistry'],
      },
    ],
  },
  {
    id: 'btech-civil',
    icon: 'HardHat',
    name: 'B.Tech Civil Engineering',
    stream: 'Science / Maths',
    duration: '4 Years',
    summary: 'Design roads, bridges, buildings, and rural water infrastructure across Odisha.',
    weights: { reasoning: 0.35, numerical: 0.5, language: 0.15 },
    interests: ['Engineering'],
    exams: [
      {
        name: 'JEE Main',
        level: 'National (After Class 12)',
        subjects: ['Maths', 'Physics', 'Chemistry'],
      },
      {
        name: 'OJEE',
        level: 'State (Odisha)',
        subjects: ['Maths', 'Physics', 'Chemistry'],
      },
    ],
  },
  {
    id: 'diploma-polytechnic',
    icon: 'Cog',
    name: 'Diploma / Polytechnic Engineering',
    stream: 'After Class 10 or 12',
    duration: '3 Years',
    summary: 'Practical hands-on engineering diploma in Mechanical, Electrical, or Civil trades.',
    weights: { reasoning: 0.4, numerical: 0.45, language: 0.15 },
    interests: ['Engineering', 'Technology'],
    exams: [
      {
        name: 'SCTE&VT Odisha Diploma Admission',
        level: 'State (After Class 10)',
        subjects: ['Maths', 'Physics', 'Chemistry'],
      },
      {
        name: 'OJEE Lateral Entry (for Class 12 / ITI)',
        level: 'State (Odisha)',
        subjects: ['Maths', 'Physics', 'Chemistry'],
      },
    ],
  },
  {
    id: 'bsc-agriculture',
    icon: 'Wheat',
    name: 'B.Sc Agriculture',
    stream: 'Science (Biology / Maths)',
    duration: '4 Years',
    summary: 'Modern crop science, soil management, and agri-business for rural development.',
    weights: { reasoning: 0.35, numerical: 0.35, language: 0.3 },
    interests: ['Agriculture', 'Healthcare'],
    exams: [
      {
        name: 'OUAT Entrance Exam',
        level: 'State (Odisha University of Agriculture & Technology)',
        subjects: ['Biology', 'Chemistry', 'Physics', 'Maths'],
      },
      {
        name: 'ICAR AIEEA (CUET)',
        level: 'National',
        subjects: ['Biology', 'Chemistry', 'Physics'],
      },
    ],
  },
  {
    id: 'bsc-nursing',
    icon: 'HeartPulse',
    name: 'B.Sc Nursing',
    stream: 'Science (Biology)',
    duration: '4 Years',
    summary: 'Train as a registered nurse for government hospitals, PHCs, and community health.',
    weights: { reasoning: 0.3, numerical: 0.25, language: 0.45 },
    interests: ['Healthcare'],
    exams: [
      {
        name: 'Odisha State B.Sc Nursing Entrance',
        level: 'State (DMET Odisha)',
        subjects: ['Biology', 'Chemistry', 'Physics', 'English'],
      },
      {
        name: 'NEET UG',
        level: 'National',
        subjects: ['Biology', 'Chemistry', 'Physics'],
      },
    ],
  },
  {
    id: 'allied-health',
    icon: 'Stethoscope',
    name: 'MBBS / Paramedical & Allied Health',
    stream: 'Science (Biology)',
    duration: '3–5.5 Years',
    summary: 'Become a doctor, lab technician, or pharmacist serving rural clinics and hospitals.',
    weights: { reasoning: 0.35, numerical: 0.3, language: 0.35 },
    interests: ['Healthcare'],
    exams: [
      {
        name: 'NEET UG',
        level: 'National (After Class 12)',
        subjects: ['Biology', 'Chemistry', 'Physics'],
      },
      {
        name: 'OJEE B.Pharm / Paramedical',
        level: 'State (Odisha)',
        subjects: ['Biology', 'Chemistry', 'Physics'],
      },
    ],
  },
  {
    id: 'bed-teaching',
    icon: 'BookOpen',
    name: 'B.A./B.Sc + B.Ed (Teaching)',
    stream: 'Any Stream',
    duration: '4 Years (Integrated)',
    summary: 'Become a trained school teacher in Odisha government or private schools.',
    weights: { reasoning: 0.35, numerical: 0.2, language: 0.45 },
    interests: ['Teaching'],
    exams: [
      {
        name: 'Odisha State B.Ed Entrance',
        level: 'State (SAMS Odisha)',
        subjects: ['English', 'Odia', 'General Knowledge', 'Social Science'],
      },
      {
        name: 'Odisha TET (OTET / OSSTET)',
        level: 'State Eligibility',
        subjects: ['Odia', 'English', 'Maths', 'Social Science'],
      },
    ],
  },
  {
    id: 'ba-civil-services',
    icon: 'Landmark',
    name: 'BA + Civil Services & State Exams',
    stream: 'Arts / Humanities / Any',
    duration: '3 Years + Prep',
    summary: 'Prepare for administrative, police, and government officer roles in Odisha & India.',
    weights: { reasoning: 0.4, numerical: 0.2, language: 0.4 },
    interests: ['Civil Services', 'Teaching'],
    exams: [
      {
        name: 'Odisha Police SI & Constable',
        level: 'State (OPRB)',
        subjects: ['General Knowledge', 'English', 'Odia', 'Maths'],
      },
      {
        name: 'OSSC / OSSSC Combined Graduate & Group-C',
        level: 'State (Odisha)',
        subjects: ['General Knowledge', 'Maths', 'English', 'Odia'],
      },
      {
        name: 'OPSC OAS / UPSC CSE',
        level: 'State & National Officer',
        subjects: ['Social Science', 'General Knowledge', 'English'],
      },
    ],
  },
  {
    id: 'bcom-bba',
    icon: 'Briefcase',
    name: 'B.Com / BBA (Business & Banking)',
    stream: 'Commerce / Any',
    duration: '3 Years',
    summary: 'Build skills in accounting, banking, rural entrepreneurship, and business management.',
    weights: { reasoning: 0.3, numerical: 0.45, language: 0.25 },
    interests: ['Business'],
    exams: [
      {
        name: 'CUET UG (Central Universities)',
        level: 'National',
        subjects: ['Maths', 'English', 'General Knowledge'],
      },
      {
        name: 'IBPS / SSC Banking & Clerical Prep',
        level: 'National (After Graduation)',
        subjects: ['Maths', 'English', 'General Knowledge'],
      },
    ],
  },
  {
    id: 'iti-trades',
    icon: 'Wrench',
    name: 'ITI Skilled Trades (Electrician / Fitter / Welder)',
    stream: 'After Class 8 or 10',
    duration: '1–2 Years',
    summary: 'Quick, job-ready technical training for railways, factories, and self-employment.',
    weights: { reasoning: 0.45, numerical: 0.4, language: 0.15 },
    interests: ['Engineering', 'Technology'],
    exams: [
      {
        name: 'SAMS Odisha ITI Admission',
        level: 'State Merit (Class 8/10)',
        subjects: ['Maths', 'Physics'],
      },
      {
        name: 'RRB Technician / ALP',
        level: 'National Railways',
        subjects: ['Maths', 'General Knowledge', 'Physics'],
      },
    ],
  },
  {
    id: 'fine-arts',
    icon: 'Palette',
    name: 'Bachelor of Fine Arts & Design (BFA)',
    stream: 'Arts / Any Stream',
    duration: '3–4 Years',
    summary: 'Turn creativity into careers in visual arts, Odia handicrafts, media, and design.',
    weights: { reasoning: 0.3, numerical: 0.15, language: 0.55 },
    interests: ['Creative Arts', 'Business'],
    exams: [
      {
        name: 'BK College of Art & Crafts (Bhubaneswar) Entrance',
        level: 'State (Odisha)',
        subjects: ['English', 'Odia', 'General Knowledge'],
      },
      {
        name: 'CUET Fine Arts / NID DAT',
        level: 'National',
        subjects: ['English', 'General Knowledge'],
      },
    ],
  },
]






/*
  FILE: Static catalog of career courses, aptitude weights, interests, and Odisha/national exams.
  CONTAINS: COURSES array with 11 courses, icon names, score weights, and exam/subject roadmaps.
  IMPORTS FROM: None.
  USED BY: src/utils/recommender.js, src/pages/student/Roadmap.jsx.
*/
