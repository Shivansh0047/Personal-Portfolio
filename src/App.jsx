import React from 'react';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Skills from './pages/Skills.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Nav />
      <div style={{ flex: 1 }}>
        <section id="hero" style={{ padding: '4rem 0 3rem' }}>
          <Home />
        </section>
        <section id="about" style={{ padding: '4rem 0' }}>
          <About />
        </section>
        <section id="projects" style={{ padding: '4rem 0' }}>
          <Projects />
        </section>
        <section id="skills" style={{ padding: '4rem 0' }}>
          <Skills />
        </section>
        <section id="contact" style={{ padding: '4rem 0 5rem' }}>
          <Contact />
        </section>
      </div>
      <Footer />
    </div>
  );
}

export default App;
