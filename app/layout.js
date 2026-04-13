import "../styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/lib/AuthContext";

export const metadata = {
  title: "CareerGuru.pk | The Intelligent Career Ecosystem of Pakistan",
  description:
    "Revolutionizing Pakistan's professional landscape through neural career mapping, elite mentorship, and verified talent trajectories.",
  keywords:
    "career coaching, tech jobs pakistan, mentorship, career roadmap, recruitment, AI career assessment",
  openGraph: {
    title: "CareerGuru.pk | Architect Your Peak",
    description:
      "The premium ecosystem for careers in Pakistan. Connect with elite mentors and land your dream role.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
      </head>
      <body className="antialiased">
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
