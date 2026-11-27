import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/MotionPrimitives';
import { useHashRoute } from './hooks/useHashRoute';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';
import { GamesPage } from './pages/GamesPage';

export default function App() {
  const { route, navigate } = useHashRoute();

  const renderPage = () => {
    switch (route.base) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/projects':
        return <ProjectsPage selectedSlug={route.param} onNavigate={navigate} />;
      case '/experiments':
        return <ExperimentsPage onNavigate={navigate} />;
      case '/journal':
        return <JournalPage selectedSlug={route.param} onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/games':
        return <GamesPage selectedSlug={route.param} onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1E8] text-[#242923]">
      <IntroCurtain />
      <Navbar currentBase={route.base} onNavigate={navigate} />

      <main className="flex-1">
        <PageTransition routeKey={route.full}>{renderPage()}</PageTransition>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
