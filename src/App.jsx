import About from './components/About';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import PageLoader from './components/PageLoader';
import Process from './components/Process';
import Projects from './components/Projects';
import Services from './components/Services';
import Skills from './components/Skills';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <PageLoader />
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero theme={theme} />
        <About />
        <Projects />
        <Skills />
        <Process />
        <Education />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
