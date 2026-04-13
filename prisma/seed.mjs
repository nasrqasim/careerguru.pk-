import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // We comment these out because they trigger transactions which require a Replica Set
  // console.log("🧹 Clearing existing data...");
  // await prisma.assessment.deleteMany();
  // await prisma.career.deleteMany();
  // await prisma.job.deleteMany();
  // await prisma.mentor.deleteMany();
  // await prisma.quizQuestion.deleteMany();

  // ──────────────────────────────────────────
  // 🎯 CAREERS (15 careers)
  // ──────────────────────────────────────────
  console.log("🎯 Seeding careers...");
  const careers = [
    {
      title: "Software Engineer",
      description:
        "Designs, develops, and tests software systems and applications. Builds everything from mobile apps to enterprise-level platforms.",
      skills: [
        "Problem Solving",
        "Data Structures",
        "Algorithms",
        "Java",
        "Python",
        "React",
        "Git",
      ],
      salaryRange: "70,000 – 350,000 PKR",
      roadmap: [
        "Learn Programming Basics (Python/Java)",
        "Master Data Structures & Algorithms",
        "Learn a Framework (React, Spring, Django)",
        "Build 3-5 Portfolio Projects",
        "Contribute to Open Source",
        "Apply for Internships & Jobs",
      ],
      category: "TechStack",
      icon: "💻",
    },
    {
      title: "Data Scientist",
      description:
        "Analyzes complex datasets using statistics, machine learning, and AI to help organizations make data-driven decisions.",
      skills: [
        "Statistics",
        "Machine Learning",
        "SQL",
        "Python",
        "TensorFlow",
        "Data Visualization",
        "R",
      ],
      salaryRange: "80,000 – 450,000 PKR",
      roadmap: [
        "Learn Mathematics & Statistics",
        "Master Python & SQL",
        "Learn ML Libraries (scikit-learn, TensorFlow)",
        "Work on Kaggle Competitions",
        "Build Data Science Portfolio",
        "Apply at Tech Companies",
      ],
      category: "TechStack",
      icon: "📊",
    },
    {
      title: "Web Developer",
      description:
        "Builds and maintains websites and web applications using modern frameworks. High demand in Pakistan's freelance market.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Next.js",
        "MongoDB",
      ],
      salaryRange: "50,000 – 250,000 PKR",
      roadmap: [
        "Master HTML & CSS",
        "Learn JavaScript (ES6+)",
        "Learn React or Vue.js",
        "Learn Backend (Node.js/Express)",
        "Build Full-Stack Projects",
        "Freelance on Upwork/Fiverr",
      ],
      category: "TechStack",
      icon: "🌐",
    },
    {
      title: "Mobile App Developer",
      description:
        "Creates applications for iOS and Android devices. Flutter and React Native are popular for cross-platform development.",
      skills: [
        "Flutter",
        "React Native",
        "Dart",
        "Swift",
        "Kotlin",
        "Firebase",
        "REST APIs",
      ],
      salaryRange: "60,000 – 300,000 PKR",
      roadmap: [
        "Learn Dart & Flutter or React Native",
        "Build Simple Apps (Calculator, Todo)",
        "Learn State Management",
        "Integrate APIs & Firebase",
        "Publish Apps on Play Store",
        "Apply for Mobile Dev Roles",
      ],
      category: "TechStack",
      icon: "📱",
    },
    {
      title: "Cybersecurity Analyst",
      description:
        "Protects computer systems and networks from cyber threats. Growing field with increasing demand in Pakistan's banking and telecom sectors.",
      skills: [
        "Network Security",
        "Ethical Hacking",
        "Linux",
        "SIEM Tools",
        "Penetration Testing",
        "Firewalls",
      ],
      salaryRange: "80,000 – 400,000 PKR",
      roadmap: [
        "Learn Networking (CCNA)",
        "Master Linux Administration",
        "Get CEH (Certified Ethical Hacker)",
        "Practice on HackTheBox/TryHackMe",
        "Learn SIEM & Incident Response",
        "Apply at Banks/Telecom Companies",
      ],
      category: "TechStack",
      icon: "🔒",
    },
    {
      title: "Graphic Designer",
      description:
        "Creates visual concepts using software to communicate ideas. Pakistan has a booming design freelance market.",
      skills: [
        "Adobe Photoshop",
        "Illustrator",
        "Figma",
        "Typography",
        "Color Theory",
        "Branding",
      ],
      salaryRange: "40,000 – 150,000 PKR",
      roadmap: [
        "Learn Design Principles & Color Theory",
        "Master Adobe Photoshop & Illustrator",
        "Learn UI/UX with Figma",
        "Build a Portfolio (Behance/Dribbble)",
        "Start Freelancing on Fiverr",
        "Join Design Agencies",
      ],
      category: "Creative",
      icon: "🎨",
    },
    {
      title: "Video Editor / Content Creator",
      description:
        "Edits and produces video content for YouTube, social media, and corporate clients. Huge earning potential in Pakistan's digital media.",
      skills: [
        "Adobe Premiere Pro",
        "After Effects",
        "DaVinci Resolve",
        "Storytelling",
        "Motion Graphics",
        "Sound Design",
      ],
      salaryRange: "35,000 – 200,000 PKR",
      roadmap: [
        "Learn Video Editing Basics",
        "Master Premiere Pro & After Effects",
        "Create a YouTube Channel / Portfolio",
        "Learn Motion Graphics",
        "Freelance for Local Businesses",
        "Build a Content Agency",
      ],
      category: "Creative",
      icon: "🎬",
    },
    {
      title: "Digital Marketer",
      description:
        "Promotes products and services through digital channels. SEO, social media, and paid ads expertise in high demand across Pakistan.",
      skills: [
        "SEO",
        "Google Ads",
        "Social Media Marketing",
        "Content Strategy",
        "Analytics",
        "Email Marketing",
      ],
      salaryRange: "45,000 – 200,000 PKR",
      roadmap: [
        "Learn Digital Marketing Fundamentals",
        "Get Google Ads & Analytics Certified",
        "Master SEO & Content Marketing",
        "Run Campaigns for Local Businesses",
        "Build Case Studies",
        "Join a Marketing Agency / Freelance",
      ],
      category: "Creative",
      icon: "📈",
    },
    {
      title: "Civil Engineer",
      description:
        "Plans, designs, and oversees construction of infrastructure like roads, bridges, and buildings. Essential for Pakistan's CPEC projects.",
      skills: [
        "AutoCAD",
        "Structural Analysis",
        "Project Management",
        "ETABS",
        "Construction Laws",
        "Surveying",
      ],
      salaryRange: "60,000 – 250,000 PKR",
      roadmap: [
        "Complete BSc Civil Engineering",
        "Learn AutoCAD & ETABS",
        "Do Site Internships",
        "Get PEC Registration",
        "Join Construction Firms / NHA",
        "Specialize (Structural/Geo-tech)",
      ],
      category: "Engineering",
      icon: "🏗️",
    },
    {
      title: "Electrical Engineer",
      description:
        "Works with electrical systems in power generation, electronics, and telecommunications. Key role in Pakistan's energy sector.",
      skills: [
        "Circuit Design",
        "MATLAB",
        "PLC Programming",
        "Power Systems",
        "Embedded Systems",
        "PCB Design",
      ],
      salaryRange: "55,000 – 250,000 PKR",
      roadmap: [
        "Complete BSc Electrical Engineering",
        "Learn MATLAB & Simulation Tools",
        "Internship at Power/Telecom Company",
        "Get PEC Registration",
        "Join WAPDA/K-Electric/Telecom",
        "Pursue MEng for Specialization",
      ],
      category: "Engineering",
      icon: "⚡",
    },
    {
      title: "Doctor (MBBS)",
      description:
        "Diagnoses and treats medical conditions. One of the most respected and needed professions in Pakistan.",
      skills: [
        "Medical Knowledge",
        "Patient Care",
        "Empathy",
        "Clinical Skills",
        "Surgical Skills",
        "Communication",
      ],
      salaryRange: "100,000 – 800,000 PKR",
      roadmap: [
        "Pass MDCAT Exam",
        "Complete MBBS (5 Years)",
        "House Job (1 Year)",
        "FCPS / Specialization Exams",
        "Residency / Fellowship",
        "Private Practice or Hospital",
      ],
      category: "Medical",
      icon: "🩺",
    },
    {
      title: "Pharmacist",
      description:
        "Prepares and dispenses medications. Growing demand in Pakistan's pharmaceutical industry and hospital sector.",
      skills: [
        "Pharmacology",
        "Drug Interactions",
        "Patient Counseling",
        "Quality Control",
        "Research",
        "Clinical Pharmacy",
      ],
      salaryRange: "50,000 – 200,000 PKR",
      roadmap: [
        "Complete Pharm-D (5 Years)",
        "Internship at Hospital/Pharma Company",
        "Get Pharmacy Council Registration",
        "Work in Hospital/Community Pharmacy",
        "Specialize in Clinical Pharmacy",
        "Join Pharma Industry (GSK, Searle)",
      ],
      category: "Medical",
      icon: "💊",
    },
    {
      title: "CSS Officer",
      description:
        "Serves in the Civil Services of Pakistan at the federal level. Prestigious career in public administration and policy-making.",
      skills: [
        "General Knowledge",
        "Current Affairs",
        "Policy Analysis",
        "Management",
        "Essay Writing",
        "Analytical Thinking",
      ],
      salaryRange: "80,000 – 250,000 PKR + Benefits",
      roadmap: [
        "Complete Graduation (Any Field)",
        "Prepare for CSS Written Exam",
        "Pass Screening (English + Current Affairs)",
        "Clear All 6 Compulsory Papers",
        "Psychometric Test & Interview",
        "Attend Civil Services Academy",
      ],
      category: "Government",
      icon: "🏛️",
    },
    {
      title: "Teacher / Educator",
      description:
        "Teaches and mentors students at schools, colleges, or universities. Pakistan needs quality educators across all levels.",
      skills: [
        "Subject Expertise",
        "Communication",
        "Patience",
        "Curriculum Development",
        "Classroom Management",
        "EdTech Tools",
      ],
      salaryRange: "30,000 – 150,000 PKR",
      roadmap: [
        "Complete Bachelors in Education / Subject",
        "Get B.Ed or M.Ed Degree",
        "Apply at Schools / Colleges",
        "Develop Teaching Portfolio",
        "Pursue Higher Education (PhD)",
        "Start Online Teaching (Udemy/YouTube)",
      ],
      category: "Education",
      icon: "📚",
    },
    {
      title: "Chartered Accountant (CA)",
      description:
        "Provides financial advice, auditing, and taxation services. One of the highest-paying professions in Pakistan's corporate world.",
      skills: [
        "Accounting",
        "Auditing",
        "Taxation",
        "Financial Analysis",
        "IFRS",
        "Business Law",
      ],
      salaryRange: "80,000 – 500,000 PKR",
      roadmap: [
        "Complete Intermediate (Commerce)",
        "Register with ICAP",
        "Pass CAF Exams (6 Papers)",
        "Complete 3.5 Years Articleship",
        "Pass CFAP Exams (6 Papers)",
        "Join Big 4 or Start Practice",
      ],
      category: "Business",
      icon: "💰",
    },
  ];

  for (const career of careers) {
    await prisma.career.create({ data: career });
  }

  // ──────────────────────────────────────────
  // 🧪 QUIZ QUESTIONS (15 questions)
  // ──────────────────────────────────────────
  console.log("🧪 Seeding quiz questions...");
  const questions = [
    {
      question: "Do you enjoy solving complex logic puzzles and brain teasers?",
      options: [
        { text: "Yes, I love it!", careerTraits: ["TechStack", "Engineering"] },
        { text: "Sometimes", careerTraits: ["TechStack", "Business"] },
        {
          text: "Not really, I prefer other things",
          careerTraits: ["Creative", "Medical"],
        },
      ],
      order: 1,
    },
    {
      question: "How do you prefer to spend your free time?",
      options: [
        {
          text: "Tinkering with gadgets, apps, or code",
          careerTraits: ["TechStack"],
        },
        {
          text: "Drawing, designing, or creating videos",
          careerTraits: ["Creative"],
        },
        {
          text: "Helping people or volunteering",
          careerTraits: ["Medical", "Education"],
        },
        {
          text: "Reading news, politics, or current affairs",
          careerTraits: ["Government"],
        },
      ],
      order: 2,
    },
    {
      question: "Do you enjoy working with numbers, data, and spreadsheets?",
      options: [
        {
          text: "Absolutely! Numbers are my thing",
          careerTraits: ["TechStack", "Business"],
        },
        { text: "I can manage", careerTraits: ["Engineering", "Government"] },
        {
          text: "No, I prefer words and visuals",
          careerTraits: ["Creative", "Education"],
        },
      ],
      order: 3,
    },
    {
      question: "Would you be comfortable working long hours in a hospital?",
      options: [
        {
          text: "Yes, saving lives is worth it",
          careerTraits: ["Medical"],
        },
        {
          text: "Maybe, but I prefer other environments",
          careerTraits: ["Engineering", "TechStack"],
        },
        {
          text: "No, I want a desk/creative job",
          careerTraits: ["Creative", "Business"],
        },
      ],
      order: 4,
    },
    {
      question:
        "Are you interested in how governments and policies shape society?",
      options: [
        {
          text: "Yes, I want to serve the nation!",
          careerTraits: ["Government"],
        },
        {
          text: "Somewhat interested",
          careerTraits: ["Education", "Business"],
        },
        {
          text: "Not really my area",
          careerTraits: ["TechStack", "Creative"],
        },
      ],
      order: 5,
    },
    {
      question: "Do you like teaching and explaining concepts to others?",
      options: [
        {
          text: "Yes, I find it very rewarding",
          careerTraits: ["Education", "Medical"],
        },
        {
          text: "Sometimes, depends on the topic",
          careerTraits: ["TechStack", "Government"],
        },
        {
          text: "I'd rather work independently",
          careerTraits: ["Engineering", "Creative"],
        },
      ],
      order: 6,
    },
    {
      question:
        "Do you enjoy making things look beautiful — colors, layouts, aesthetics?",
      options: [
        {
          text: "Yes! Design is my passion",
          careerTraits: ["Creative"],
        },
        {
          text: "I appreciate good design but don't create it",
          careerTraits: ["TechStack", "Business"],
        },
        {
          text: "I care more about function than form",
          careerTraits: ["Engineering", "Medical"],
        },
      ],
      order: 7,
    },
    {
      question: "How do you feel about taking risks and starting a business?",
      options: [
        {
          text: "I'd love to be an entrepreneur!",
          careerTraits: ["Business", "Creative"],
        },
        {
          text: "Maybe later in my career",
          careerTraits: ["TechStack", "Engineering"],
        },
        {
          text: "I prefer stable, secure employment",
          careerTraits: ["Government", "Medical"],
        },
      ],
      order: 8,
    },
    {
      question:
        "Can you handle high-pressure situations with calm decision-making?",
      options: [
        {
          text: "Yes, I thrive under pressure",
          careerTraits: ["Medical", "Government", "Engineering"],
        },
        {
          text: "I manage, but prefer calm environments",
          careerTraits: ["TechStack", "Education"],
        },
        {
          text: "I avoid pressure when possible",
          careerTraits: ["Creative", "Business"],
        },
      ],
      order: 9,
    },
    {
      question:
        "Do you enjoy building things — whether physical structures or digital products?",
      options: [
        {
          text: "Yes! I love building digital products",
          careerTraits: ["TechStack"],
        },
        {
          text: "Yes! I love building physical structures",
          careerTraits: ["Engineering"],
        },
        {
          text: "I prefer analyzing and advising",
          careerTraits: ["Business", "Government"],
        },
        {
          text: "I prefer caring for people",
          careerTraits: ["Medical", "Education"],
        },
      ],
      order: 10,
    },
    {
      question: "How important is salary in choosing your career?",
      options: [
        {
          text: "Very important — I want high earning potential",
          careerTraits: ["TechStack", "Business", "Medical"],
        },
        {
          text: "Important, but passion matters more",
          careerTraits: ["Creative", "Education"],
        },
        {
          text: "I want stability and benefits over high salary",
          careerTraits: ["Government", "Engineering"],
        },
      ],
      order: 11,
    },
    {
      question: "Do you prefer working in a team or independently?",
      options: [
        {
          text: "Team — collaboration energizes me",
          careerTraits: ["Medical", "Engineering", "Business"],
        },
        {
          text: "Independent — I work best alone",
          careerTraits: ["Creative", "TechStack"],
        },
        {
          text: "A mix of both",
          careerTraits: ["Education", "Government"],
        },
      ],
      order: 12,
    },
    {
      question:
        "Are you comfortable with continuous learning and rapid tech changes?",
      options: [
        {
          text: "Yes, I love staying updated!",
          careerTraits: ["TechStack", "Creative"],
        },
        {
          text: "I'm okay with moderate changes",
          careerTraits: ["Engineering", "Business"],
        },
        {
          text: "I prefer stable, established fields",
          careerTraits: ["Government", "Medical"],
        },
      ],
      order: 13,
    },
    {
      question:
        "Would you enjoy working on Pakistan's infrastructure and development projects?",
      options: [
        {
          text: "Yes! CPEC and mega-projects excite me",
          careerTraits: ["Engineering", "Government"],
        },
        {
          text: "I'd rather work in the digital space",
          careerTraits: ["TechStack", "Creative"],
        },
        {
          text: "I'm more into healthcare and education",
          careerTraits: ["Medical", "Education"],
        },
      ],
      order: 14,
    },
    {
      question: "What kind of impact do you want to make in Pakistan?",
      options: [
        {
          text: "Build technology solutions for local problems",
          careerTraits: ["TechStack"],
        },
        {
          text: "Improve healthcare and save lives",
          careerTraits: ["Medical"],
        },
        {
          text: "Uplift education and mentor youth",
          careerTraits: ["Education"],
        },
        {
          text: "Build infrastructure and industry",
          careerTraits: ["Engineering", "Business"],
        },
        {
          text: "Reform governance and public policy",
          careerTraits: ["Government"],
        },
      ],
      order: 15,
    },
  ];

  for (const q of questions) {
    await prisma.quizQuestion.create({ data: q });
  }

  // ──────────────────────────────────────────
  // 💼 JOBS (8 listings)
  // ──────────────────────────────────────────
  console.log("💼 Seeding jobs...");
  const jobs = [
    {
      title: "Frontend Developer Intern",
      company: "Systems Limited",
      location: "Lahore (Remote available)",
      type: "Internship",
      applyLink: "https://systemsltd.com/careers",
      category: "TechStack",
      salary: "30,000 – 50,000 PKR",
      description:
        "Work with React and Next.js to build enterprise web applications for international clients.",
    },
    {
      title: "Junior Data Analyst",
      company: "Jazz (Mobilink)",
      location: "Islamabad",
      type: "Full-time",
      applyLink: "https://jazz.com.pk/careers",
      category: "TechStack",
      salary: "80,000 – 120,000 PKR",
      description:
        "Analyze telecom data to derive business insights and create dashboards using Power BI and Python.",
    },
    {
      title: "House Officer (Doctor)",
      company: "Aga Khan University Hospital",
      location: "Karachi",
      type: "Full-time",
      applyLink: "https://aku.edu/careers",
      category: "Medical",
      salary: "100,000 – 150,000 PKR",
      description:
        "Complete your house job at one of Pakistan's top hospitals with world-class mentorship.",
    },
    {
      title: "Graphic Designer",
      company: "Daraz Pakistan",
      location: "Lahore",
      type: "Full-time",
      applyLink: "https://careers.daraz.pk",
      category: "Creative",
      salary: "60,000 – 100,000 PKR",
      description:
        "Design marketing campaigns, product banners, and social media content for Pakistan's largest e-commerce platform.",
    },
    {
      title: "Civil Site Engineer",
      company: "NLC (National Logistics Cell)",
      location: "Multan / Gwadar",
      type: "Full-time",
      applyLink: "https://nlc.com.pk/careers",
      category: "Engineering",
      salary: "70,000 – 130,000 PKR",
      description:
        "Supervise CPEC road construction and infrastructure projects across southern Pakistan.",
    },
    {
      title: "Social Media Manager Intern",
      company: "Foodpanda Pakistan",
      location: "Karachi (Hybrid)",
      type: "Internship",
      applyLink: "https://foodpanda.pk/careers",
      category: "Creative",
      salary: "25,000 – 40,000 PKR",
      description:
        "Manage social media accounts, create viral content, and analyze engagement metrics.",
    },
    {
      title: "Backend Developer",
      company: "10Pearls",
      location: "Karachi / Remote",
      type: "Full-time",
      applyLink: "https://10pearls.com/careers",
      category: "TechStack",
      salary: "120,000 – 250,000 PKR",
      description:
        "Build scalable APIs and microservices using Node.js and cloud platforms for US-based clients.",
    },
    {
      title: "CSS Aspirant Coaching",
      company: "NOA (National Officers Academy)",
      location: "Islamabad",
      type: "Training",
      applyLink: "https://noa.gov.pk",
      category: "Government",
      salary: "Stipend Based",
      description:
        "Intensive CSS preparation program covering all compulsory and optional subjects with mock exams.",
    },
  ];

  for (const j of jobs) {
    await prisma.job.create({ data: j });
  }

  // ──────────────────────────────────────────
  // 🎓 MENTORS (6 mentors)
  // ──────────────────────────────────────────
  console.log("🎓 Seeding mentors...");
  const mentors = [
    {
      name: "Ali Khan",
      field: "Software Engineering",
      experience: "5 years at Systems Limited",
      contact: "https://wa.me/923001234567",
      bio: "Full-stack developer specializing in React & Node.js. Mentored 50+ students into tech careers. FAST Lahore alumnus.",
    },
    {
      name: "Dr. Sara Ahmed",
      field: "Data Science & AI",
      experience: "3 years at Jazz / Ex-Google",
      contact: "sara.ahmed@example.com",
      bio: "PhD in Machine Learning from LUMS. Built recommendation systems at scale. Passionate about teaching AI to beginners.",
    },
    {
      name: "Fatima Zahra",
      field: "Graphic Design & UI/UX",
      experience: "4 years Freelancer / Daraz",
      contact: "https://wa.me/923009876543",
      bio: "Senior UI/UX designer with clients across Pakistan and Middle East. Behance featured artist with 10k+ followers.",
    },
    {
      name: "Engr. Hassan Raza",
      field: "Civil Engineering",
      experience: "8 years at NLC / CPEC Projects",
      contact: "hassan.raza@example.com",
      bio: "Project Manager overseeing CPEC highway construction. PEC registered engineer with expertise in structural analysis.",
    },
    {
      name: "Dr. Ayesha Malik",
      field: "Medicine (MBBS / FCPS)",
      experience: "6 years at AKUH Karachi",
      contact: "https://wa.me/923211234567",
      bio: "FCPS in Internal Medicine. Passionate about guiding MDCAT aspirants and medical students through residency selection.",
    },
    {
      name: "Usman Tariq, CSS (PAS)",
      field: "Civil Services / Government",
      experience: "CSS 2019 Qualifier, DMG",
      contact: "usman.css@example.com",
      bio: "Qualified CSS in his first attempt with 7th position. Now serving as Assistant Commissioner. Guides aspirants for free.",
    },
  ];

  for (const m of mentors) {
    await prisma.mentor.create({ data: m });
  }

  console.log("✅ Seeding completed successfully!");
  console.log(`   📁 ${careers.length} careers`);
  console.log(`   📝 ${questions.length} quiz questions`);
  console.log(`   💼 ${jobs.length} jobs`);
  console.log(`   🎓 ${mentors.length} mentors`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
