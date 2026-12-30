import { NoticeBanner } from './components/NoticeBanner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GamesSection } from './components/GamesSection';
import { EngineSection } from './components/EngineSection';
import { TeamSection } from './components/TeamSection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="gritstone-grain min-h-screen bg-obsidian-950 text-stone-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-[2px] focus:border focus:border-forest-400 focus:bg-forest-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-stone-100"
      >
        Skip to main content
      </a>

      <div className="relative z-10">
        <NoticeBanner />
        <Header />

        <main id="main-content">
          <Hero />
          <GamesSection />
          <EngineSection />
          <TeamSection />
          <ApplicationsSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
