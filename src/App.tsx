import { About } from './components/About';
import { AchievementsAndProfiles } from './components/AchievementsAndProfiles';
import { Contact } from './components/Contact';
import { ExperienceAndEducation } from './components/ExperienceAndEducation';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceAndEducation />
        <AchievementsAndProfiles />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
