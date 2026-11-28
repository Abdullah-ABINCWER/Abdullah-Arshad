import { useCallback, useState } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PrecisionCursor } from './components/PrecisionCursor';
import { PageTransition } from './components/MotionPrimitives';
import { IntroStage } from './components/DigitalFieldCanvas';
import { useHashRoute } from './hooks/useHashRoute';
import { HomePage } from './pages/HomePage';
import { RobloxPage } from './pages/RobloxPage';
import { InnovationPage } from './pages/InnovationPage';
import { GameVaultPage } from './pages/GameVaultPage';
import { CreativeLabPage } from './pages/CreativeLabPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const INTRO_STORAGE_KEY = 'abdullah_arshad_intro_v4_completed';

function getInitialIntroStage(): IntroStage {
  if (typeof window === 'undefined') return 'done';
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'done';
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1' ? 'done' : 1;
  } catch {
    return 1;
  }
}

export default function App() {
  const { route, navigate } = useHashRoute();
  const [introStage, setIntroStage] = useState<IntroStage>(getInitialIntroStage);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted environments
    }
    setIntroStage('done');
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (route.base !== '/') {
      navigate('/');
    }
    setIntroStage(1);
  };

  const renderPage = () => {
    switch (route.base) {
      case '/roblox':
        return <RobloxPage selectedSlug={route.param} onNavigate={navigate} />;
      case '/innovation':
        return <InnovationPage onNavigate={navigate} />;
      case '/game-vault':
        return <GameVaultPage selectedSlug={route.param} onNavigate={navigate} />;
      case '/creative-lab':
        return <CreativeLabPage />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} introStage={introStage} />;
    }
  };

  const hideNavbarForIntro = introStage !== 'done' && introStage !== 5;

  return (
    <div className="min-h-screen flex flex-col bg-[#101923] text-[#F0F2F4] overflow-x-clip">
      <PrecisionCursor />
      <CinematicIntro
        stage={introStage}
        isHomeRoute={route.base === '/'}
        onStageChange={setIntroStage}
        onComplete={handleIntroComplete}
      />
      <Navbar
        currentBase={route.base}
        onNavigate={navigate}
        hiddenDuringIntro={hideNavbarForIntro}
      />

      <main className="flex-1">
        <PageTransition routeKey={route.full}>{renderPage()}</PageTransition>
      </main>

      <Footer onNavigate={navigate} onReplayIntro={handleReplayIntro} />
    </div>
  );
}
