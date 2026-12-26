import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import Skills from "@/components/skills/Skills";
import Education from "@/components/education/Education";
import Experience from "@/components/experience/Experience";
import FeaturedProjects from "@/components/projects/FeaturedProjects";
import Certificates from "@/components/certificates/Certificates";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";
import Splash from "@/components/layout/Splash";

export default function Home() {
  return (
    <>
      <Splash />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Education />
        <Experience />
        <FeaturedProjects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
