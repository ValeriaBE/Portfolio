import './App.css';
import Sidebar from './components/Sidebar';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="portfolio-shell">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <header className="lg:col-span-4 lg:sticky lg:top-0 lg:h-screen py-12 lg:py-20 flex flex-col justify-between">
            <Sidebar />
          </header>

          <main className="lg:col-span-8 py-6 lg:py-20 space-y-24">
            <About />
            <Projects />
            <Experience />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;