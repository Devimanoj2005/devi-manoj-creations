import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProfileIntro from "@/components/ProfileIntro";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ProfileIntro />
      <About />
      <Skills />
      <Experience />
      <Leadership />
      <Achievements />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
