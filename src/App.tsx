import { Suspense, lazy, useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/MotionPrimitives';
import { IntroStage, resolveInitialIntroStage } from './utils/introLifecycle';
import { useHashRoute } from './hooks/useHashRoute';
import { HomePage } from './pages/HomePage';

const RobloxPage = lazy(() =>
  import('./pages/RobloxPage').then((m) => ({ default: m.RobloxPage }))
);
const InnovationPage = lazy(() =>
  import('./pages/InnovationPage').then((m) => ({ default: m.InnovationPage }))
);
const GameVaultPage = lazy(() =>
  import('./pages/GameVaultPage').then((m) => ({ default: m.GameVaultPage }))
);
const CreativeLabPage = lazy(() =>
  import('./pages/CreativeLabPage').then((m) => ({ default: m.CreativeLabPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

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

function RouteFallback() {
  return (
    <div
      className="min-h-[65vh] bg-[#101923] pt-28 pb-20 px-5 sm:px-8"
      aria-busy="true"
      aria-label="Loading section"
    >
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="h-3 w-28 bg-[#202B36]" />
        <div className="h-12 w-2/3 max-w-xl bg-[#151B22] border border-[#354452]/50" />
        <div className="h-4 w-1/2 max-w-md bg-[#151B22]" />
      </div>
    </div>
  );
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
            <Suspense fallback={<RouteFallback />}>{renderPage()}</Suspense>
          </PageTransition>
        </main>

        <Footer currentBase={route.base} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
