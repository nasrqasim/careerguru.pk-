import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const mentors = [
    {
      name: "Amir Saleem",
      field: "CSS Examination",
      experience: "15+ Years",
      contact: "https://wa.me/923000000001",
      bio: "Veteran CSS mentor specializing in Political Science and Current Affairs. Guided 200+ successful aspirants into the civil service.",
    },
    {
      name: "Qaisar Roonjha",
      field: "AI Trainer",
      experience: "10+ Years",
      contact: "https://wa.me/923000000002",
      bio: "Specializing in Generative AI and Deep Learning. Focused on bridging the gap between industry requirements and academic knowledge.",
    },
    {
      name: "Saeed Anwar",
      field: "Programming Expert",
      experience: "18+ Years",
      contact: "https://wa.me/923000000003",
      bio: "Full-stack architect with deep expertise in distributed systems and systems programming. Mentor to hundreds of software engineers.",
    },
    {
      name: "Muhammad Ali",
      field: "Medical Expert (MDCAT)",
      experience: "12+ Years",
      contact: "https://wa.me/923000000004",
      bio: "MDCAT specialist focused on Biology and Chemistry. Helped thousands of students secure seats in top-tier medical colleges.",
    },
    {
      name: "Nasr Qasim",
      field: "Website Development",
      experience: "8+ Years",
      contact: "https://wa.me/923000000005",
      bio: "Advanced web technologies instructor specializing in modern frontend frameworks and responsive design strategies.",
    },
    {
      name: "Kapil Kumar",
      field: "Web Development",
      experience: "7+ Years",
      contact: "https://wa.me/923000000006",
      bio: "Full-stack developer with a passion for JavaScript ecosystems and teaching scalable architecture to beginners.",
    },
    {
      name: "Asadullah",
      field: "Model Training & Python Expert",
      experience: "9+ Years",
      contact: "https://wa.me/923000000007",
      bio: "Python specialist focused on Machine Learning model training and data preprocessing at scale.",
    },
    {
      name: "Waheed",
      field: "Graphic Designer",
      experience: "11+ Years",
      contact: "https://wa.me/923000000008",
      bio: "Visual storyteller and UI/UX designer. Expert in brand identity and high-fidelity digital assets.",
    },
    {
      name: "Muhammad Sajid",
      field: "Video Editing",
      experience: "14+ Years",
      contact: "https://wa.me/923000000009",
      bio: "Cinematic editor and motion graphics artist. Specialized in commercial grade video production and post-processing.",
    },
    {
      name: "Imran Umer",
      field: "Teachers Trainers",
      experience: "20+ Years",
      contact: "https://wa.me/923000000010",
      bio: "Expert in pedagogy and modern educational methodologies. Training the next generation of Pakistan's educators.",
    },
    {
      name: "Shakil Ahmed",
      field: "English Specialist",
      experience: "25+ Years",
      contact: "https://wa.me/923000000011",
      bio: "Linguistics expert and communication coach. Specializing in IELTS, GRE, and business communication mastery.",
    },
    {
      name: "Abdullah Ehsaan",
      field: "ISSB Mentor",
      experience: "15+ Years",
      contact: "https://wa.me/923000000012",
      bio: "Guiding the youth towards a career in the Armed Forces. Specialized in ISSB psychological and physical preparation.",
    },
    {
      name: "Waleed Ahmed",
      field: "Mechanical Engineering",
      experience: "10+ Years",
      contact: "https://wa.me/923000000013",
      bio: "Specialist in CAD/CAM design and industrial thermodynamics. Focused on practical engineering solutions in the modern era.",
    },
    {
      name: "Haris Ahmed",
      field: "Trading Mentor",
      experience: "8+ Years",
      contact: "https://wa.me/923000000014",
      bio: "Financial analyst and trading strategist. Expert in technical analysis and risk management in global markets.",
    },
    {
      name: "Khalilullah",
      field: "Cricket Expert",
      experience: "22+ Years",
      contact: "https://wa.me/923000000015",
      bio: "Sports performance coach specializing in cricket techniques and mental strength for professional athletes.",
    },
  ];

  console.log("🚀 Seeding mentors via Prisma...");
  for (const mentor of mentors) {
    await prisma.mentor.create({
      data: mentor,
    });
  }
  console.log("✅ Mentors seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
