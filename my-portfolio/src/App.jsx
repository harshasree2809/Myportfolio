import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <div id="about">
        <About />
      </div>
      <main className="container my-5">
        <section id="skills" className="my-5 py-5">
          <Skills />
        </section>
        <section id="projects" className="my-5 py-5">
          <Projects />
        </section>
        <section id="experience" className="my-5 py-5">
          <Experience />
        </section>
        <section id="education" className="my-5 py-5">
          <Education />
        </section>
        <section id="contact" className="my-5 py-5">
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;