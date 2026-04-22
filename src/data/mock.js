// ─── CLINIC INFO ────────────────────────────────────────────────────────────
export const clinicInfo = {
  name: 'Demo Clinic',
  tagline: 'Where Healing Begins',
  shortName: 'Demo Clinic',
  phone: '+250 788 123 456',
  whatsapp: '+250788123456',
  email: 'info@democlinic.rw',
  address: 'KG 14 Ave, Kiyovu, Kigali, Rwanda',
  hours: 'Mon – Sat: 7:30am – 6:00pm  |  Sun: 9:00am – 1:00pm',
  established: '2015',
  builtBy: 'Thick Tek Solutions',
  builtByUrl: 'https://thicktek.com',
};

// ─── SERVICES ───────────────────────────────────────────────────────────────
export const services = [
  {
    id: 1,
    icon: 'Stethoscope',
    title: 'General Consultation',
    short: 'Comprehensive health assessments for adults and children by experienced physicians.',
    description:
      'Our general consultation service provides thorough health evaluations, diagnosis, and treatment planning. Our physicians take time to understand your full health picture — from symptoms to lifestyle — and offer clear, compassionate guidance.',
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=700&h=450&fit=crop&q=80',
    color: 'forest',
  },
  {
    id: 2,
    icon: 'Smile',
    title: 'Dental Care',
    short: 'Full-service dental care — routine cleaning to advanced cosmetic treatments.',
    description:
      'From regular checkups and cleaning to fillings, extractions, and cosmetic procedures, our dental team delivers pain-free care in a modern, comfortable setting. We treat patients of all ages.',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=700&h=450&fit=crop&q=80',
    color: 'gold',
  },
  {
    id: 3,
    icon: 'Leaf',
    title: 'Preventive & Natural Care',
    short: 'Vaccinations, screenings, herbal wellness and evidence-based preventive health.',
    description:
      'Prevention is the foundation of good health. We blend modern screenings and immunisation programs with evidence-based natural wellness approaches — drawing on both contemporary medicine and Africa\'s rich healing traditions.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=700&h=450&fit=crop&q=80',
    color: 'forest',
  },
  {
    id: 4,
    icon: 'Baby',
    title: 'Child & Family Health',
    short: 'Dedicated pediatric care and family health services for every life stage.',
    description:
      'From newborn wellness visits to adolescent care, our pediatric team provides compassionate support for children\'s health. We also offer family health planning and parent education programs.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=700&h=450&fit=crop&q=80',
    color: 'gold',
  },
  {
    id: 5,
    icon: 'Heart',
    title: 'Cardiology',
    short: 'Heart health consultations, ECG, and cardiovascular risk management.',
    description:
      'Our cardiology service offers ECG testing, blood pressure monitoring, cholesterol management, and specialist consultations. Early detection and lifestyle guidance are central to our approach.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&h=450&fit=crop&q=80',
    color: 'forest',
  },
  {
    id: 6,
    icon: 'TestTube',
    title: 'Laboratory & Diagnostics',
    short: 'On-site laboratory for fast, accurate blood work and diagnostic testing.',
    description:
      'Our in-house laboratory provides rapid results for blood panels, urinalysis, glucose testing, and more. Quick diagnostics mean faster treatment decisions and peace of mind for patients.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=700&h=450&fit=crop&q=80',
    color: 'gold',
  },
];

// ─── DOCTORS ────────────────────────────────────────────────────────────────
export const doctors = [
  {
    id: 1,
    name: 'Dr. Amina Uwimana',
    title: 'Medical Director',
    specialization: 'Internal Medicine',
    bio: 'With over 14 years of clinical experience across Kigali and Nairobi, Dr. Uwimana leads our team with warmth and precision. She holds her MD from the University of Rwanda and a fellowship in Internal Medicine from Aga Khan University.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=600&fit=crop&crop=face&q=80',
    available: true,
    languages: ['Kinyarwanda', 'English', 'French'],
  },
  {
    id: 2,
    name: 'Dr. Emmanuel Nkurunziza',
    title: 'Senior Physician',
    specialization: 'Cardiology',
    bio: 'Dr. Nkurunziza specializes in cardiovascular health and preventive wellness. A graduate of Makerere University School of Medicine, he brings a data-driven approach to heart health and chronic disease management.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=600&fit=crop&crop=face&q=80',
    available: true,
    languages: ['Kinyarwanda', 'English'],
  },
  {
    id: 3,
    name: 'Dr. Clarisse Ingabire',
    title: 'Pediatrician',
    specialization: 'Child & Family Health',
    bio: 'Dr. Ingabire is our beloved children\'s health specialist. Known for her gentle approach and clear communication with parents, she has been caring for Kigali\'s youngest patients for over 8 years.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&h=600&fit=crop&crop=face&q=80',
    available: true,
    languages: ['Kinyarwanda', 'English', 'French'],
  },
  {
    id: 4,
    name: 'Dr. Patrick Habimana',
    title: 'Dental Surgeon',
    specialization: 'General & Cosmetic Dentistry',
    bio: 'Dr. Habimana brings modern dentistry to Kigali with expertise in cosmetic procedures, implants, and pain-free treatments. He trained at the University of Nairobi and holds a certificate in Advanced Restorative Dentistry.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&h=600&fit=crop&crop=face&q=80',
    available: true,
    languages: ['Kinyarwanda', 'English'],
  },
];

// ─── TESTIMONIALS ───────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: 'Grace Mukamana',
    role: 'Patient since 2019',
    location: 'Remera, Kigali',
    text: 'I have been coming to Demo Clinic for five years. The doctors listen — really listen. Dr. Uwimana explained my diagnosis so clearly that I finally understood my own health. I wouldn\'t go anywhere else.',
    rating: 5,
    initials: 'GM',
  },
  {
    id: 2,
    name: 'Jean-Baptiste Nzabahimana',
    role: 'Patient since 2021',
    location: 'Kiyovu, Kigali',
    text: 'Dr. Habimana transformed my smile and my confidence. I was terrified of dental work after bad experiences elsewhere, but the team here made every visit calm and painless. Truly world-class.',
    rating: 5,
    initials: 'JN',
  },
  {
    id: 3,
    name: 'Diane Nyiransabimana',
    role: 'Patient since 2020',
    location: 'Kimihurura, Kigali',
    text: 'My children see Dr. Ingabire and we trust her completely. She knows each child by name and notices details that other doctors miss. The clinic itself is spotless and always calm.',
    rating: 5,
    initials: 'DN',
  },
  {
    id: 4,
    name: 'Olivier Hakizimana',
    role: 'Patient since 2022',
    location: 'Nyamirambo, Kigali',
    text: 'Fast lab results, clear communication, and a reception team that actually makes you feel welcome. This is what healthcare should feel like in Kigali.',
    rating: 5,
    initials: 'OH',
  },
];

// ─── HEALTH TIPS / BLOG ─────────────────────────────────────────────────────
export const healthTips = [
  {
    id: 1,
    title: 'Daily Habits That Protect Your Heart',
    category: 'Cardiology',
    date: 'April 14, 2026',
    author: 'Dr. Emmanuel Nkurunziza',
    readTime: '4 min read',
    summary: 'Small lifestyle changes — regular walks, reduced salt, and better sleep — can dramatically lower your risk of heart disease. Here is what our cardiologist recommends for Rwandans over 35.',
    content: `Heart disease is no longer a "foreign" problem — it is rising rapidly in urban Rwanda. The good news is that most risk factors are manageable with consistent daily habits.\n\n**Walk 30 minutes every day.** You don't need a gym. A brisk walk in your neighborhood protects your cardiovascular system as effectively as most medications.\n\n**Reduce your salt intake.** Traditional Rwandan meals can be high in sodium. Try using herbs and lemon instead of added salt in your cooking.\n\n**Sleep 7–8 hours.** Poor sleep elevates blood pressure over time. Prioritize consistent sleep, even on weekends.\n\n**Check your blood pressure every 6 months.** Hypertension is often silent. Visit us for a free blood pressure check anytime.`,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&h=500&fit=crop&q=80',
    featured: true,
  },
  {
    id: 2,
    title: 'Your Child\'s Vaccine Schedule: A Parent\'s Guide',
    category: 'Child Health',
    date: 'April 7, 2026',
    author: 'Dr. Clarisse Ingabire',
    readTime: '5 min read',
    summary: 'Immunization is your child\'s first and most powerful defence against serious illness. Dr. Ingabire walks through the Rwanda national vaccine calendar and what to expect at each visit.',
    content: `Rwanda has one of Africa's strongest immunization programs, but many parents still have questions about timing and what to expect.\n\n**Birth:** BCG and Polio (OPV0) — given within 24 hours.\n\n**6, 10, 14 weeks:** DTP-HepB-Hib, Pneumococcal, Rotavirus.\n\n**9 months:** Measles-Rubella and Yellow Fever.\n\n**15 months:** Second dose of Measles-Rubella.\n\nAt Demo Clinic, we send SMS reminders before each vaccine appointment so you never miss a date. We also offer a printed vaccine passport for your child's health records.`,
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=900&h=500&fit=crop&q=80',
    featured: true,
  },
  {
    id: 3,
    title: 'When Should You See a Doctor? 7 Signs to Never Ignore',
    category: 'General Health',
    date: 'March 28, 2026',
    author: 'Dr. Amina Uwimana',
    readTime: '3 min read',
    summary: 'Many Rwandans visit a doctor only when the problem is serious. But early detection saves lives. Dr. Uwimana lists the seven warning signs that mean you should book an appointment today.',
    content: `Waiting too long is one of the most common — and preventable — health mistakes. Here are seven signs that should prompt a same-week clinic visit:\n\n1. **Unexplained weight loss** of more than 4kg in a month.\n2. **Persistent fatigue** that doesn't improve with rest.\n3. **Chest pain or tightness**, even if mild.\n4. **A cough lasting more than 3 weeks** — especially with blood.\n5. **Frequent urination at night** combined with unusual thirst.\n6. **A skin mole or lesion that changes shape or colour.**\n7. **Recurring headaches** that are new or feel different from usual.\n\nWhen in doubt, come in. An early consultation costs less — financially and physically — than treating a delayed diagnosis.`,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&h=500&fit=crop&q=80',
    featured: false,
  },
  {
    id: 4,
    title: 'African Herbal Medicine: What Science Says',
    category: 'Natural Wellness',
    date: 'March 17, 2026',
    author: 'Dr. Amina Uwimana',
    readTime: '5 min read',
    summary: 'Africa\'s rich tradition of herbal medicine holds genuine promise when approached with evidence and care. Dr. Uwimana explores which plants have shown clinical benefit — and how to use them safely.',
    content: `Africa's herbal medicine tradition spans thousands of years. Many of the continent's plants contain active compounds that modern science is only beginning to validate.\n\n**Moringa (Moringa oleifera).** Called the "miracle tree" in East Africa, moringa leaves are rich in iron, calcium, and antioxidants. Studies have shown measurable benefit for blood sugar management and inflammatory conditions.\n\n**Umuhozi (Warburgia ugandensis).** Used across East Africa for respiratory infections, recent research has confirmed antimicrobial properties against common bacterial strains.\n\n**Umuravumba (Hagenia abyssinica).** Used in Rwanda as an anthelmintic (anti-worm), validated by clinical studies.\n\n**A word of caution.** Not all traditional remedies are safe for all people. Some herbs interact with prescription medications. Always tell your doctor about any herbal supplements you take.`,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&h=500&fit=crop&q=80',
    featured: false,
  },
  {
    id: 5,
    title: 'Understanding Malaria Prevention in Kigali',
    category: 'Preventive Care',
    date: 'March 5, 2026',
    author: 'Dr. Amina Uwimana',
    readTime: '4 min read',
    summary: 'Kigali\'s altitude reduces but doesn\'t eliminate malaria risk. Learn practical, evidence-based prevention steps that protect your family year-round.',
    content: `Kigali sits at over 1,500 metres above sea level, which reduces (but does not eliminate) malaria risk. During rainy seasons, cases still rise. Here is how to protect your family:\n\n**Sleep under treated mosquito nets.** LLIN (long-lasting insecticidal nets) remain the most effective single prevention tool.\n\n**Use EPA-approved insect repellent** on exposed skin in evenings and early mornings.\n\n**Eliminate standing water** around your home — gutters, plant trays, and containers breed mosquitoes.\n\n**Seek testing early.** Fever plus chills within 7–21 days should be tested immediately. Our laboratory provides rapid malaria results in under 30 minutes.`,
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f2?w=900&h=500&fit=crop&q=80',
    featured: false,
  },
  {
    id: 6,
    title: 'Dental Hygiene: 5 Mistakes Most People Make',
    category: 'Dental',
    date: 'February 20, 2026',
    author: 'Dr. Patrick Habimana',
    readTime: '3 min read',
    summary: 'Brushing twice a day is a start — but these five common habits could be quietly damaging your teeth and gums. Dr. Habimana explains what to change and why.',
    content: `Most people brush their teeth — but brushing incorrectly is almost as bad as not brushing at all. Here are five mistakes Dr. Habimana sees every week:\n\n**1. Brushing too hard.** Aggressive brushing erodes enamel and damages gums. Use soft-bristled brushes and light pressure.\n\n**2. Not brushing long enough.** Two minutes, twice a day. Set a timer — most people brush for under 45 seconds.\n\n**3. Skipping flossing.** A toothbrush misses 40% of tooth surfaces. Daily flossing removes plaque your brush cannot reach.\n\n**4. Rinsing immediately after brushing.** Rinsing washes away fluoride. Spit but don't rinse for 30 minutes after brushing.\n\n**5. Ignoring bleeding gums.** Bleeding is not normal. It is an early sign of gum disease that is easy to treat when caught early.`,
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900&h=500&fit=crop&q=80',
    featured: false,
  },
];

// ─── APPOINTMENTS ────────────────────────────────────────────────────────────
export const appointmentRequests = [
  { id: 1,  name: 'Sandrine Mukamurera',    phone: '+250 783 441 207', reason: 'General check-up',            date: 'Apr 22, 2026', time: '09:00', status: 'confirmed', service: 'General Consultation',    doctor: 'Dr. Uwimana' },
  { id: 2,  name: 'Théodore Nsabimana',      phone: '+250 722 887 315', reason: 'Toothache — lower right',     date: 'Apr 22, 2026', time: '10:30', status: 'pending',   service: 'Dental Care',            doctor: 'Dr. Habimana' },
  { id: 3,  name: 'Aline Uwingabire',        phone: '+250 788 563 942', reason: 'Child 18-month vaccines',     date: 'Apr 23, 2026', time: '08:00', status: 'confirmed', service: 'Child Health',           doctor: 'Dr. Ingabire' },
  { id: 4,  name: 'Faustin Habiyambere',     phone: '+250 730 125 674', reason: 'Chest pain — recurring',      date: 'Apr 23, 2026', time: '11:00', status: 'urgent',    service: 'Cardiology',             doctor: 'Dr. Nkurunziza' },
  { id: 5,  name: 'Jeanne Mukandayisenga',   phone: '+250 785 778 023', reason: 'Blood pressure check',        date: 'Apr 24, 2026', time: '07:30', status: 'confirmed', service: 'General Consultation',   doctor: 'Dr. Uwimana' },
  { id: 6,  name: 'Claude Bizimana',         phone: '+250 788 321 090', reason: 'Diabetes follow-up',          date: 'Apr 24, 2026', time: '14:00', status: 'pending',   service: 'General Consultation',   doctor: 'Dr. Nkurunziza' },
  { id: 7,  name: 'Vestine Nyirabashyitsi',  phone: '+250 720 993 416', reason: 'Dental cleaning',             date: 'Apr 25, 2026', time: '09:30', status: 'confirmed', service: 'Dental Care',            doctor: 'Dr. Habimana' },
  { id: 8,  name: 'Alphonse Niyomugabo',    phone: '+250 783 554 811', reason: 'Persistent cough — 3 weeks',  date: 'Apr 25, 2026', time: '10:00', status: 'pending',   service: 'General Consultation',   doctor: 'Dr. Uwimana' },
  { id: 9,  name: 'Immaculée Kayitesi',      phone: '+250 788 102 337', reason: 'Pregnancy — first visit',     date: 'Apr 25, 2026', time: '13:30', status: 'confirmed', service: 'General Consultation',   doctor: 'Dr. Ingabire' },
  { id: 10, name: 'Damascène Tuyishime',     phone: '+250 722 447 865', reason: 'Lab work — fasting glucose',  date: 'Apr 26, 2026', time: '07:00', status: 'confirmed', service: 'Laboratory',             doctor: 'Dr. Nkurunziza' },
];

// ─── MESSAGES ────────────────────────────────────────────────────────────────
export const patientMessages = [
  { id: 1, name: 'Grace Mukamana',         phone: '+250 783 441 207', subject: 'Follow-up on prescription',   message: 'Good morning. Dr. Uwimana prescribed metformin last week but the pharmacy said they were out. Can the clinic issue an alternative or advise on another pharmacy?', date: 'Apr 21, 2026', time: '08:14', status: 'new' },
  { id: 2, name: 'Jean-Baptiste Nzaba.',   phone: '+250 722 887 315', subject: 'Dental appointment change',    message: 'Hello, I would like to reschedule my April 25 appointment to May 2 if there is availability. Please confirm. Thank you.', date: 'Apr 20, 2026', time: '17:42', status: 'responded' },
  { id: 3, name: 'Diane Nyiransabimana',   phone: '+250 788 563 942', subject: 'Child vaccine certificate',    message: 'We need a stamped copy of my daughter Emma\'s vaccination record for school registration. Is this something we can collect today?', date: 'Apr 20, 2026', time: '10:05', status: 'responded' },
  { id: 4, name: 'Olivier Hakizimana',     phone: '+250 730 125 674', subject: 'Blood test results',           message: 'Good afternoon. I came in on April 18 for a blood panel. I have not yet received my results — is there a delay?', date: 'Apr 19, 2026', time: '15:30', status: 'new' },
  { id: 5, name: 'Marie-Claire Ingabire',  phone: '+250 785 778 023', subject: 'Asking about fees',            message: 'Hello, I want to know the cost of a full dental cleaning and a panoramic X-ray. I am not insured. Thank you.', date: 'Apr 18, 2026', time: '11:20', status: 'responded' },
  { id: 6, name: 'Patrice Nkurunziza',     phone: '+250 720 993 416', subject: 'Referral letter request',      message: 'Dr. Nkurunziza mentioned he would write a referral letter for cardiology. I would like to pick it up this week if ready.', date: 'Apr 17, 2026', time: '09:00', status: 'new' },
];

// ─── SUBSCRIBERS ─────────────────────────────────────────────────────────────
export const subscribers = [
  { id: 1,  name: 'Grace Mukamana',          email: 'g.mukamana@gmail.com',    joinDate: 'Jan 12, 2026', status: 'active' },
  { id: 2,  name: 'Jean-Baptiste Nzabahimana',email: 'jb.nzaba@yahoo.com',      joinDate: 'Jan 19, 2026', status: 'active' },
  { id: 3,  name: 'Diane Nyiransabimana',    email: 'diane.nyira@gmail.com',   joinDate: 'Feb 3, 2026',  status: 'active' },
  { id: 4,  name: 'Olivier Hakizimana',      email: 'o.hakizi@gmail.com',      joinDate: 'Feb 14, 2026', status: 'active' },
  { id: 5,  name: 'Marie-Claire Ingabire',   email: 'mcingabire@outlook.com',  joinDate: 'Feb 27, 2026', status: 'active' },
  { id: 6,  name: 'Patrice Nkurunziza',      email: 'patrice.nk@gmail.com',    joinDate: 'Mar 5, 2026',  status: 'active' },
  { id: 7,  name: 'Sandrine Mukamurera',     email: 'sandrine.m@gmail.com',    joinDate: 'Mar 11, 2026', status: 'active' },
  { id: 8,  name: 'Théodore Nsabimana',      email: 'theo.nsabi@gmail.com',    joinDate: 'Mar 18, 2026', status: 'unsubscribed' },
  { id: 9,  name: 'Aline Uwingabire',        email: 'aline.uw@gmail.com',      joinDate: 'Mar 22, 2026', status: 'active' },
  { id: 10, name: 'Faustin Habiyambere',     email: 'faustin.h@gmail.com',     joinDate: 'Apr 1, 2026',  status: 'active' },
  { id: 11, name: 'Vestine Nyirabashyitsi',  email: 'vestine.n@gmail.com',     joinDate: 'Apr 8, 2026',  status: 'active' },
  { id: 12, name: 'Alphonse Niyomugabo',    email: 'alphonse.n@yahoo.com',    joinDate: 'Apr 14, 2026', status: 'active' },
];

// ─── ANALYTICS ────────────────────────────────────────────────────────────────
export const visitorData = [
  { month: 'Oct', visitors: 312, appointments: 47 },
  { month: 'Nov', visitors: 388, appointments: 53 },
  { month: 'Dec', visitors: 421, appointments: 61 },
  { month: 'Jan', visitors: 394, appointments: 58 },
  { month: 'Feb', visitors: 467, appointments: 72 },
  { month: 'Mar', visitors: 543, appointments: 84 },
  { month: 'Apr', visitors: 618, appointments: 91 },
];
export const serviceViews = [
  { name: 'General Consultation', views: 1240 },
  { name: 'Dental Care',          views: 987  },
  { name: 'Child Health',         views: 754  },
  { name: 'Cardiology',           views: 612  },
  { name: 'Preventive Care',      views: 543  },
  { name: 'Laboratory',           views: 421  },
];
export const dashboardStats = {
  totalAppointments: 10,
  newAppointments: 4,
  totalMessages: 6,
  newMessages: 3,
  totalSubscribers: 12,
  activeSubscribers: 11,
  monthlyVisitors: 618,
  visitorGrowth: 13.8,
};
