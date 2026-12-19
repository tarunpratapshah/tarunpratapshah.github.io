/**
 * All site content lives here. Edit this file to update the website;
 * the components only read from it.
 *
 * Anything marked `placeholder: true` (or a URL left as PLACEHOLDER) is NOT
 * shown on the site. To publish it, fill in the real value and delete the flag.
 *
 * Source for the factual content: Tarun CV.pdf (Dec 2026).
 * Deliberately NOT published from the CV: home address, phone number,
 * visa / right-to-work details, and referee contact details.
 */

export const PLACEHOLDER = ''

export type Link = { label: string; href: string; placeholder?: boolean }

export type TimelineEntry = {
  start: string
  end: string
  role: string
  place: string
  location?: string
  specialty?: string
  summary: string
  current?: boolean
}

export type Citation = {
  authors: string
  title: string
  venue: string
  year: string
  type: string
  doi?: string
  url?: string
  note?: string
  placeholder?: boolean
}

export type Item = {
  title: string
  detail?: string
  date?: string
  placeholder?: boolean
}

export type SkillGroup = { label: string; items: { name: string; placeholder?: boolean }[] }

export type GalleryImage = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  wide?: boolean // spans two columns
  full?: boolean // spans the whole row
}

export type Interest = {
  icon: 'travel' | 'book' | 'sport' | 'camera' | 'hands' | 'community'
  title: string
  text: string
  placeholder?: boolean
}

export const profile = {
  name: 'Tarun Pratap Shah',
  honorific: 'Dr',
  postNominals: 'MBBS, MRCS',
  tagline: 'Doctor in Trauma & Orthopaedics, working towards a career in surgery.',
  designation: 'Trust Grade F2, Trauma & Orthopaedics',
  institution: 'Hull Royal Infirmary, Hull University Teaching Hospitals NHS Trust',
  intro:
    'I have worked as a doctor for more than six years, in emergency departments, intensive care, general practice and hospital wards in Nepal and the UK. I hold full GMC registration and passed MRCS in 2023. My main clinical interest is trauma and orthopaedic surgery.',
  registration: [
    { label: 'GMC', value: '7902131 (full registration, licence to practise)' },
    { label: 'RCSEd member', value: '231473' },
  ],
  email: 'tarunpratap.shah@nhs.net',
  cv: { href: 'cv/Tarun-Pratap-Shah-CV.pdf', filename: 'Tarun-Pratap-Shah-CV.pdf' },
  links: [
    { label: 'LinkedIn', href: PLACEHOLDER, placeholder: true },
    { label: 'Google Scholar', href: PLACEHOLDER, placeholder: true },
    { label: 'ORCID', href: PLACEHOLDER, placeholder: true },
  ] as Link[],
  portrait: {
    src: 'images/portrait.webp',
    alt: 'Portrait of Dr Tarun Pratap Shah in a grey suit and blue tie',
    width: 900,
    height: 1351,
  },
  siteUrl: '', // e.g. https://tarunshah.github.io/ once deployed
}

export const about = {
  bio: [
    'I qualified in medicine (MBBS) from Kathmandu University in 2016 after an internship at Nepalgunj Medical College that rotated through surgery, medicine, paediatrics, obstetrics and the specialties. I then spent several years as a senior house officer in Nepal, in emergency medicine, ICU and NICU, orthopaedics and spinal rehabilitation, and in community general practice running medical camps.',
    'Since moving to the UK in 2024 I have worked in general surgery, orthopaedics, emergency medicine and respiratory medicine across three NHS trusts. I now work in trauma and orthopaedics at Hull Royal Infirmary, clerking admissions from ED and fracture clinic and looking after inpatients alongside the orthogeriatric team.',
  ],
  statementLabel: 'How I work',
  statement:
    'Good care on a busy take depends on clear notes, a complete handover and knowing when to escalate. I try to leave every shift with the next team knowing exactly what I knew.',
  // Drafted from the CV; Tarun may want to rewrite this in his own words.
}

export const experience: TimelineEntry[] = [
  {
    start: 'Oct 2026',
    end: 'Present',
    role: 'Trust Grade F2',
    place: 'Hull Royal Infirmary, Hull University Teaching Hospitals',
    specialty: 'Trauma & Orthopaedics',
    summary:
      'Clerking emergency admissions referred from ED and fracture clinic, post-take ward rounds and ongoing inpatient care, working with orthogeriatricians, nurse specialists, ACPs and therapists.',
    current: true,
  },
  {
    start: 'Oct 2025',
    end: 'Oct 2026',
    role: 'Trust Grade Junior Clinical Fellow',
    place: 'Diana, Princess of Wales Hospital, Northern Lincolnshire & Goole NHS FT',
    specialty: 'Respiratory Medicine',
    summary:
      'Managed the medical take, ran ward rounds, reviewed deteriorating patients and supervised junior doctors. Streamlined the morning ward round and gained confidence in chest drain care.',
  },
  {
    start: 'Apr 2025',
    end: 'Oct 2025',
    role: 'Trust Grade Bank SHO',
    place: 'Kettering General Hospital, University Hospitals of Northamptonshire',
    specialty: 'Emergency Medicine',
    summary:
      'Triage, rapid assessment and treatment of acute illness and injury, coordinating investigations with the wider team and giving complete handovers.',
  },
  {
    start: 'Nov 2024',
    end: 'Mar 2025',
    role: 'Clinical Attachment',
    place: 'Diana, Princess of Wales Hospital, Grimsby',
    specialty: 'Trauma & Orthopaedics, then General Surgery',
    summary:
      'Ward rounds, trauma meetings, MDTs, pre-operative review and theatre observation, shadowing on-call registrars and consultants. Learned NHS systems for notes, requests, referrals and discharge letters.',
  },
  {
    start: 'Oct 2023',
    end: 'Feb 2024',
    role: 'Senior House Officer',
    place: 'Bhaktapur International Hospital',
    location: 'Bhaktapur, Nepal',
    specialty: 'General Ward, ICU and A&E',
    summary: 'Consultation, examination, investigation and prescribing, patient counselling and follow-up.',
  },
  {
    start: 'Jan 2023',
    end: 'Jul 2023',
    role: 'Senior House Officer',
    place: 'Bhaktapur Hospital (Provincial Hospital)',
    location: 'Bhaktapur, Nepal',
    specialty: 'A&E',
    summary: 'First assessment of new arrivals, identifying and prioritising life-threatening illness and injury, and acting on blood results and X-rays.',
  },
  {
    start: 'Dec 2021',
    end: 'Dec 2022',
    role: 'Senior House Officer (CT2)',
    place: 'Scheer Memorial Adventist Hospital',
    location: 'Banepa, Nepal',
    specialty: 'A&E',
    summary: 'Fast-paced assessment and primary management of emergency patients with the multidisciplinary team.',
  },
  {
    start: 'Oct 2020',
    end: 'Nov 2021',
    role: 'Senior House Officer (CT2)',
    place: 'Kavya Hospital',
    location: 'Janakpurdham, Nepal',
    specialty: 'ICU & NICU',
    summary: 'Performed and interpreted arterial blood gases and guided ventilator adjustments. Also SHO rota coordinator.',
  },
  {
    start: 'Nov 2018',
    end: 'Sep 2020',
    role: 'Senior House Officer (CT1)',
    place: 'Social Eco Innovative Trust Nepal (SEIT Nepal)',
    location: 'Dhanusha, Nepal',
    specialty: 'General Practice',
    summary: 'Community consultations and prescribing, and organising and running medical camps.',
  },
  {
    start: 'Apr 2018',
    end: 'Oct 2018',
    role: 'Senior House Officer (FY2)',
    place: 'Dirghayau Guru Hospital',
    location: 'Kathmandu, Nepal',
    specialty: 'A&E',
    summary: 'Assessment and management of emergency patients with the interdisciplinary team.',
  },
  {
    start: 'Feb 2018',
    end: 'Apr 2018',
    role: 'Senior House Officer (FY2)',
    place: 'Kathmandu University Hospital',
    location: 'Dhulikhel, Nepal',
    specialty: 'Trauma & Orthopaedics, Spinal Rehabilitation',
    summary: 'Orthopaedic outpatient and inpatient care, assisting in theatre, and rehabilitation of spinal injury patients.',
  },
  {
    start: 'Nov 2015',
    end: 'Oct 2016',
    role: 'Internship (FY1)',
    place: 'Nepalgunj Medical College, Kathmandu University',
    location: 'Nepal',
    specialty: 'Rotating internship',
    summary:
      'Rotations in general, plastic and orthopaedic surgery, urology, ENT, ophthalmology, anaesthesia, radiology, emergency, internal medicine, paediatrics, psychiatry, dermatology and obstetrics & gynaecology.',
  },
]

export const education = {
  degrees: [
    {
      year: '2023',
      title: 'MRCS (Part A and Part B)',
      institution: 'Royal College of Surgeons of Edinburgh (member no. 231473)',
      detail: 'Membership of the Royal College of Surgeons. Part B taken in Kolkata, India.',
    },
    {
      year: '2016',
      title: 'MBBS, Bachelor of Medicine and Bachelor of Surgery',
      institution: 'Kathmandu University, Nepal',
      detail: 'Clinical training and internship at Nepalgunj Medical College.',
    },
  ],
  courses: [
    { title: 'Care of the Critically Ill Surgical Patient (CCrISP)', detail: 'Royal College of Surgeons of England' },
    { title: 'Advanced Trauma Life Support (ATLS)', detail: 'Royal College of Surgeons of England', date: 'Valid to Dec 2029' },
    { title: 'Advanced Life Support (ALS)', detail: 'Resuscitation Council UK', date: 'Valid to Jan 2029' },
    { title: 'Basic Principles of Fracture Management Essentials', detail: 'AO Trauma' },
    { title: 'Surgical Skills Course', detail: 'NDA-UK' },
    { title: 'Basic Life Support', detail: 'Kettering General Hospital' },
    { title: 'Edward Jenner Programme, Module 0', detail: 'NHS Leadership Academy' },
  ] as Item[],
}

export const research = {
  interests: [
    'Trauma and orthopaedic surgery',
    'Hip fracture care and national guideline compliance',
    'Antimicrobial stewardship',
    'Quality improvement in referral pathways',
  ],
  projects: [
    {
      title: 'Compliance with NICE and BOAST guidelines in the early management of neck of femur fractures',
      date: 'Jul 2026',
      type: 'Audit',
      role: 'Participant',
      detail: 'Assessed early care against national standards for IV fluids, analgesia and VTE prophylaxis.',
    },
    {
      title: 'Improving referrals to the Heart Failure Nurse Service',
      date: 'Jul 2026',
      type: 'Quality improvement project',
      role: 'Assistant',
      detail: 'Appropriate referrals of eligible heart failure patients rose from 38% to 60% after the intervention.',
    },
    {
      title: 'Antibiotic prescribing audit',
      date: 'Jun 2025',
      type: 'Audit',
      role: 'Lead auditor, designed and ran the full cycle',
      detail: 'Measured compliance with local antimicrobial prescribing standards: 76.59% adherence, below target. Presented regionally.',
    },
    {
      title: 'Colorectal screening criteria',
      date: 'Jun 2025',
      type: 'Audit',
      role: 'Participant, data collection',
      detail: 'Reviewed whether widening the age criteria for colorectal screening would support earlier cancer detection.',
    },
  ],
  ongoing: { title: 'Ongoing research', detail: 'Add current projects here.', placeholder: true } as Item,
}

export const publications: Citation[] = [
  {
    authors: 'Ranjan A, Shah NK, Shrivastava A, Sah AK, Shah TP, Shah RK',
    title: 'Management of tibial metaphyseal fracture using JESS fixator',
    venue: 'International Journal of Orthopaedics Research',
    year: '2021',
    type: 'Journal article',
    doi: PLACEHOLDER, // add DOI, e.g. 10.xxxx/xxxxx
    note: 'Published 15 Sep 2021',
  },
  {
    authors: 'Shah TP, et al.',
    title: 'Further articles, case reports or reviews',
    venue: 'Journal',
    year: 'Year',
    type: 'Case report / Review',
    placeholder: true,
  },
]

export const activities: Item[] = [
  { title: 'Antibiotic Prescribing Audit', detail: 'Regional oral presentation', date: '2025' },
  { title: 'Pneumothorax', detail: 'Departmental teaching, NHS', date: '2026' },
  { title: 'Carpal and Metacarpal Bones', detail: 'Departmental teaching, NHS', date: '2025' },
  { title: 'X-rays in Emergency', detail: 'Local presentation', date: '2023' },
  { title: 'Bedside teaching for final-year Kathmandu University students', detail: 'Fracture management and X-ray interpretation' },
  { title: 'Conferences, workshops and posters', detail: 'Add conferences attended, posters and collaborations here.', placeholder: true },
]

export const awards: Item[] = [
  { title: 'MRCS, Royal College of Surgeons of Edinburgh', date: '2023', detail: 'Membership examination passed' },
  { title: 'GMC full registration with a licence to practise', date: '2024' },
  { title: 'President, NGMC Hopes', date: '2015–16', detail: 'Student-led non-profit organisation' },
  { title: 'Academic awards, scholarships and prizes', detail: 'None listed on the CV yet. Add any here.', placeholder: true },
]

export const skills: SkillGroup[] = [
  {
    label: 'Clinical',
    items: [
      { name: 'Unselected medical take' },
      { name: 'Acute surgical and trauma admissions' },
      { name: 'Peri-arrest stabilisation' },
      { name: 'Acute coronary syndromes' },
      { name: 'Sepsis' },
      { name: 'Acute respiratory failure' },
      { name: 'Orthogeriatric care' },
    ],
  },
  {
    label: 'Diagnostic',
    items: [{ name: 'Trauma X-ray interpretation' }, { name: 'ABG interpretation' }, { name: 'Triage and rapid assessment' }],
  },
  {
    label: 'Procedural',
    items: [
      { name: 'Central and peripheral venous access' },
      { name: 'Arterial blood gas sampling' },
      { name: 'Chest drain insertion' },
      { name: 'Urethral catheterisation' },
      { name: 'Phlebotomy' },
      { name: 'Assisting in orthopaedic theatre' },
    ],
  },
  {
    label: 'Research & audit',
    items: [{ name: 'Audit design and full cycle' }, { name: 'Quality improvement' }, { name: 'Data collection' }, { name: 'Teaching' }],
  },
  {
    label: 'Technology',
    items: [{ name: 'Electronic prescribing systems' }, { name: 'NHS electronic records and requesting' }, { name: 'Ventilator settings (ICU / NICU)' }],
  },
  {
    label: 'Languages',
    items: [{ name: 'English (OET)' }, { name: 'Nepali' }, { name: 'Hindi' }, { name: 'Maithili' }],
  },
]

export const gallery: GalleryImage[] = [
  {
    src: 'images/team.webp',
    alt: 'Dr Shah standing with ten colleagues in scrubs and lanyards in a hospital department',
    caption: 'With the team on the ward',
    width: 1400,
    height: 953,
    full: true,
  },
  {
    src: 'images/mrcs-portrait.webp',
    alt: 'Dr Shah in academic gown and light-blue hood holding a rolled diploma',
    caption: 'MRCS graduation',
    width: 900,
    height: 1125,
  },
  {
    src: 'images/mrcs-diploma.webp',
    alt: 'Dr Shah shaking hands with a college official in ceremonial robes while receiving his diploma',
    caption: 'Receiving the MRCS',
    width: 1400,
    height: 999,
    wide: true,
  },
  {
    src: 'images/presenting-audit.webp',
    alt: 'Dr Shah presenting audit aims and objectives to an audience',
    caption: 'Antibiotic Prescribing Audit',
    width: 900,
    height: 1196,
  },
  {
    src: 'images/presenting-background.webp',
    alt: 'Dr Shah at a lectern in front of a slide on antimicrobial resistance',
    caption: 'Antibiotic Prescribing Audit',
    width: 1200,
    height: 903,
    wide: true,
  },
]

export const beyond: Interest[] = [
  {
    icon: 'community',
    title: 'Community health camps',
    text: 'Organised and staffed medical camps in rural Dhanusha with SEIT Nepal.',
  },
  {
    icon: 'hands',
    title: 'Volunteering',
    text: 'President of NGMC Hopes, a student-run non-profit, during medical school.',
  },
  { icon: 'travel', title: 'Travel', text: 'Add a line about places or trips.', placeholder: true },
  { icon: 'book', title: 'Reading', text: 'Add favourite books or topics.', placeholder: true },
  { icon: 'sport', title: 'Sport', text: 'Add sports played or followed.', placeholder: true },
  { icon: 'camera', title: 'Photography', text: 'Add if relevant, or remove this item.', placeholder: true },
]
