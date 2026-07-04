import Nav from "./components/Nav";
import Hero from "./components/Hero";
import AboutSkills from "./components/AboutSkills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <Hero />
        <AboutSkills />
        <Experience />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
