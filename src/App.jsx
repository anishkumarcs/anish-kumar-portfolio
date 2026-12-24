
import Navbar from './components/Navbar';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Aspirations from './sections/Aspirations';
import Contact from './sections/Contact';
import Footer from './components/Footer';

import './styles/navbar.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/skills.css';
import './styles/projects.css';
import './styles/experience.css';
import './styles/education.css';
import './styles/aspirations.css';
import './styles/contact.css';
import './styles/footer.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Aspirations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
