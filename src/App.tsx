import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/MotionPrimitives';
import { IntroStage, resolveInitialIntroStage } from './utils/introLifecycle';
import { useHashRoute } from './hooks/useHashRoute';
import { HomePage } from './pages/HomePage';
import { RobloxPage } from './pages/RobloxPage';
import { InnovationPage } from './pages/InnovationPage';
import { GameVaultPage } from './pages/GameVaultPage';
import { CreativeLabPage } from './pages/CreativeLabPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function getInitialIntroStage(): IntroStage {
  if (typeof window === 'undefined') return 'done';
  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  return resolveInitialIntroStage({
    search: window.location.search,
    reducedMotion,
  });
}

export default function App() {
  const { route, direction, navigate, flushScrollToTop } = useHashRoute();
  const [introStage, setIntroStage] = useState<IntroStage>(getInitialIntroStage);

  const handleIntroComplete = useCallback(() => {
    setIntroStage('done');
  }, []);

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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#101923] text-[#F0F2F4] overflow-x-clip">
        <CinematicIntro
          stage={introStage}
          onStageChange={setIntroStage}
          onComplete={handleIntroComplete}
        />
        <Navbar
          currentBase={route.base}
          routeKey={route.full}
          onNavigate={navigate}
          hiddenDuringIntro={hideNavbarForIntro}
        />

        <main className="flex-1">
          <PageTransition
            routeKey={route.full}
            direction={direction}
            onExitComplete={flushScrollToTop}
          >
            {renderPage()}
          </PageTransition>
        </main>

        <Footer currentBase={route.base} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
