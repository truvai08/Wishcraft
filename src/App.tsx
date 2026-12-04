import { useEffect, useState } from 'react';
import { LandingStudio } from './components/LandingStudio.tsx';
import { GiftRouteView } from './components/GiftRouteView.tsx';

function parseRouteFromLocation(): { giftId: string | null; autostart: boolean } {
  const url = new URL(window.location.href);
  const autostart = url.searchParams.get('autostart') === '1';
  const queryGift = url.searchParams.get('gift');
  if (queryGift) {
    return { giftId: queryGift, autostart };
  }
  const match = url.pathname.match(/^\/(?:for|s)\/([^/]+)$/);
  if (match && match[1]) {
    return { giftId: decodeURIComponent(match[1]), autostart };
  }
  return { giftId: null, autostart };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRouteFromLocation());

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToGift = (id: string) => {
    const target = `/for/${encodeURIComponent(id)}`;
    window.history.pushState({}, '', target);
    setRoute({ giftId: id, autostart: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setRoute({ giftId: null, autostart: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route.giftId) {
    return (
      <GiftRouteView
        giftId={route.giftId}
        skipCurtain={route.autostart}
        onBackToStudio={navigateHome}
      />
    );
  }

  return <LandingStudio onOpenSurprise={navigateToGift} />;
}
