import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CourseList from "./components/CourseList";
import FeatureCard from "./components/FeatureCard";
import Footer from "./components/Footer";
import { courses, features } from "./data/courses";
import heroImage from "../assets/images/hero-learning.png";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Courses", href: "#courses" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  return (
    <>
      <Navbar brand="SkillHub" links={navLinks} />
      <Hero
        label="Corporate Training Platform"
        title="Upgrade Your Skills, Build a Stronger Future"
        description="Tingkatkan kompetensi profesional melalui program pelatihan yang dirancang untuk kebutuhan karyawan."
        image={heroImage}
      />
      <CourseList
        title="Required Courses"
        subtitle="Kursus yang perlu diselesaikan oleh seluruh karyawan."
        courses={courses}
      />
      <section id="about" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-brand-900">Learning Today, Leading Tomorrow</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <FeatureCard key={f.id} {...f} />
            ))}
          </div>
        </div>
      </section>
      <Footer brand="SkillHub" tagline="Platform untuk mengembangkan kompetensi dan potensi karyawan." />
    </>
  );
}