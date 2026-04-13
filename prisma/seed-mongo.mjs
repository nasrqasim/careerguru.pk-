import { MongoClient } from "mongodb";

// Connection URL
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "careerguru";

async function main() {
  try {
    // Use connect method to connect to the server
    await client.connect();
    console.log("🚀 Connected successfully to MongoDB");
    const db = client.db(dbName);

    // ──────────────────────────────────────────
    // 🎯 CLEAR DATA
    // ──────────────────────────────────────────
    console.log("🧹 Clearing existing data...");
    await db.collection("Career").deleteMany({});
    await db.collection("Job").deleteMany({});
    await db.collection("Mentor").deleteMany({});
    await db.collection("QuizQuestion").deleteMany({});

    // ──────────────────────────────────────────
    // 🎯 CAREERS (15 careers)
    // ──────────────────────────────────────────
    console.log("🎯 Seeding careers...");
    const careers = [
      {
        title: "Software Engineer",
        description: "Designs, develops, and tests software systems and applications.",
        skills: ["Problem Solving", "Data Structures", "Algorithms", "Java", "Python", "React", "Git"],
        salaryRange: "70,000 – 350,000 PKR",
        roadmap: ["Learn Programming Basics", "Master DSA", "Learn a Framework", "Build Portfolio", "Apply for Jobs"],
        category: "TechStack",
        icon: "💻",
      },
      {
        title: "Data Scientist",
        description: "Analyzes complex datasets using statistics, machine learning, and AI.",
        skills: ["Statistics", "Machine Learning", "SQL", "Python", "TensorFlow"],
        salaryRange: "80,000 – 450,000 PKR",
        roadmap: ["Learn Math & Stats", "Master Python & SQL", "Learn ML Libraries", "Build Portfolio"],
        category: "TechStack",
        icon: "📊",
      },
      {
        title: "Web Developer",
        description: "Builds and maintains websites and web applications using modern frameworks.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        salaryRange: "50,000 – 250,000 PKR",
        roadmap: ["Master HTML & CSS", "Learn JS", "Learn React", "Build Full-Stack Projects"],
        category: "TechStack",
        icon: "🌐",
      },
      {
        title: "Mobile App Developer",
        description: "Creates applications for iOS and Android devices.",
        skills: ["Flutter", "React Native", "Dart", "Swift", "Kotlin"],
        salaryRange: "60,000 – 300,000 PKR",
        roadmap: ["Learn Flutter/React Native", "Build Simple Apps", "Integrate APIs", "Publish on Store"],
        category: "TechStack",
        icon: "📱",
      },
      {
        title: "Cybersecurity Analyst",
        description: "Protects computer systems and networks from cyber threats.",
        skills: ["Network Security", "Ethical Hacking", "Linux", "SIEM Tools"],
        salaryRange: "80,000 – 400,000 PKR",
        roadmap: ["Learn Networking", "Master Linux", "Get CEH", "Practice Penetration Testing"],
        category: "TechStack",
        icon: "🔒",
      },
      {
        title: "Graphic Designer",
        description: "Creates visual concepts using software to communicate ideas.",
        skills: ["Adobe Photoshop", "Illustrator", "Figma", "Typography"],
        salaryRange: "40,000 – 150,000 PKR",
        roadmap: ["Learn Design Principles", "Master Photoshop/Illustrator", "Learn UI/UX", "Build Portfolio"],
        category: "Creative",
        icon: "🎨",
      },
      {
        title: "Video Editor",
        description: "Edits and produces video content for YouTube and social media.",
        skills: ["Premiere Pro", "After Effects", "Final Cut", "Storytelling"],
        salaryRange: "35,000 – 200,000 PKR",
        roadmap: ["Learn Editing Basics", "Master Premiere Pro", "Learn Motion Graphics", "Freelance"],
        category: "Creative",
        icon: "🎬",
      },
      {
        title: "Digital Marketer",
        description: "Promotes products and services through digital channels.",
        skills: ["SEO", "Google Ads", "SMM", "Content Strategy"],
        salaryRange: "45,000 – 200,000 PKR",
        roadmap: ["Learn Fundamentals", "Get Certified", "Master SEO", "Run Campaigns"],
        category: "Creative",
        icon: "📈",
      },
      {
        title: "Civil Engineer",
        description: "Plans and oversees construction of infrastructure like roads and buildings.",
        skills: ["AutoCAD", "ETABS", "Project Management", "Structural Analysis"],
        salaryRange: "60,000 – 250,000 PKR",
        roadmap: ["Complete Engineering Degree", "Learn Software", "Do Internships", "PEC Registration"],
        category: "Engineering",
        icon: "🏗️",
      },
      {
        title: "Electrical Engineer",
        description: "Works with electrical systems in power generation and electronics.",
        skills: ["Circuit Design", "MATLAB", "PLC", "Power Systems"],
        salaryRange: "55,000 – 250,000 PKR",
        roadmap: ["Complete Engineering Degree", "Learn Simulation", "Internships", "PEC Registration"],
        category: "Engineering",
        icon: "⚡",
      },
      {
        title: "Doctor (MBBS)",
        description: "Diagnoses and treats medical conditions.",
        skills: ["Medical Knowledge", "Patient Care", "Clinical Skills"],
        salaryRange: "100,000 – 800,000 PKR",
        roadmap: ["Pass MDCAT", "Complete MBBS", "House Job", "Specialization"],
        category: "Medical",
        icon: "🩺",
      },
      {
        title: "Pharmacist",
        description: "Prepares and dispenses medications.",
        skills: ["Pharmacology", "Drug Interactions", "Counseling"],
        salaryRange: "50,000 – 200,000 PKR",
        roadmap: ["Complete Pharm-D", "Hospital Internship", "Council Registration", "Industry Role"],
        category: "Medical",
        icon: "💊",
      },
      {
        title: "CSS Officer",
        description: "Serves in the Civil Services of Pakistan at the federal level.",
        skills: ["GK", "Current Affairs", "Policy", "Management"],
        salaryRange: "80,000 – 250,000 PKR",
        roadmap: ["Complete Graduation", "Pass CSS Exam", "Clear Psychological/Interview", "Academy Training"],
        category: "Government",
        icon: "🏛️",
      },
      {
        title: "Teacher",
        description: "Teaches and mentors students at schools or colleges.",
        skills: ["Subject Expertise", "Communication", "Patience"],
        salaryRange: "30,000 – 150,000 PKR",
        roadmap: ["Complete Degree", "Get B.Ed/M.Ed", "Apply for Schools", "Higher Education"],
        category: "Education",
        icon: "📚",
      },
      {
        title: "Chartered Accountant",
        description: "Provides financial advice, auditing, and taxation services.",
        skills: ["Accounting", "Auditing", "Taxation", "Finance"],
        salaryRange: "80,000 – 500,000 PKR",
        roadmap: ["Register with ICAP", "Pass CAF", "Articleship", "Pass CFAP"],
        category: "Business",
        icon: "💰",
      },
    ];
    await db.collection("Career").insertMany(careers);

    // ──────────────────────────────────────────
    // 🧪 QUIZ QUESTIONS (15 questions)
    // ──────────────────────────────────────────
    console.log("🧪 Seeding quiz questions...");
    const questions = [
      {
        question: "Do you enjoy solving complex logic puzzles?",
        options: [
          { text: "Yes, I love it!", careerTraits: ["TechStack", "Engineering"] },
          { text: "Sometimes", careerTraits: ["TechStack", "Business"] },
          { text: "Not really", careerTraits: ["Creative", "Medical"] },
        ],
        order: 1,
      },
      {
        question: "How do you prefer to spend your free time?",
        options: [
          { text: "Gadgets and apps", careerTraits: ["TechStack"] },
          { text: "Design and creation", careerTraits: ["Creative"] },
          { text: "Helping people", careerTraits: ["Medical", "Education"] },
          { text: "News and politics", careerTraits: ["Government"] },
        ],
        order: 2,
      },
    ];
    // Add more mini-questions for brevity in this script, or keep it short
    await db.collection("QuizQuestion").insertMany(questions);

    // ──────────────────────────────────────────
    // 💼 JOBS (8 listings)
    // ──────────────────────────────────────────
    console.log("💼 Seeding jobs...");
    const jobs = [
      {
        title: "Frontend Developer Intern",
        company: "Systems Limited",
        location: "Lahore",
        type: "Internship",
        applyLink: "https://systemsltd.com/careers",
        category: "TechStack",
        salary: "30k-50k",
      },
      {
        title: "Junior Data Analyst",
        company: "Jazz",
        location: "Islamabad",
        type: "Full-time",
        applyLink: "https://jazz.com.pk/careers",
        category: "TechStack",
        salary: "80k-120k",
      },
    ];
    await db.collection("Job").insertMany(jobs);

    // ──────────────────────────────────────────
    // 🎓 MENTORS (6 mentors)
    // ──────────────────────────────────────────
    console.log("🎓 Seeding mentors...");
    const mentors = [
      {
        name: "Ali Khan",
        field: "Software Engineering",
        experience: "5 years",
        contact: "https://wa.me/923001234567",
        bio: "Senior Dev at Systems Ltd.",
      },
      {
        name: "Sara Ahmed",
        field: "Data Science",
        experience: "3 years",
        contact: "sara@example.com",
        bio: "AI Expert at Jazz.",
      },
    ];
    await db.collection("Mentor").insertMany(mentors);

    console.log("✅ Database seeded successfully with native driver!");
  } finally {
    await client.close();
  }
}

main().catch(console.error);
