import Header from '@/components/Header';
import Hero from '@/components/HeroSection';
import Projects from '@/components/ProjectsSection';
import Experience from '@/components/ExperienceSection';
import Stack from '@/components/StackSection';
import About from '@/components/AboutSection';
import Footer from '@/components/Footer';
import { ScrollProvider } from '@/Context/sectionActiveContex';

export default function Home() {
  return (
    <ScrollProvider>
      <Header />
      <main id='main'>
        <Hero />
        <Projects />
        <Experience />
        <Stack />
        <About />
      </main>
      <Footer />
    </ScrollProvider>
  );
}
