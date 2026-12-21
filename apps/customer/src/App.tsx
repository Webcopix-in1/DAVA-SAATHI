import { useApp } from './context/AppContext';
import { useKeyboardSafety } from './hooks/useKeyboardSafety';
import { BottomNav } from './components/BottomNav';
import { ProfileMenu } from './components/ProfileMenu';
import { ScreenSkeleton } from './components/Skeleton';
import { UndoBanner } from './components/UndoBanner';
import { SplashPage } from './pages/SplashPage';
import { HomePage } from './pages/HomePage';
import { MedicineRequestPage } from './pages/MedicineRequestPage';
import { PrescriptionPage } from './pages/PrescriptionPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { PaymentPage } from './pages/PaymentPage';
import { MyRequestsPage } from './pages/MyRequestsPage';
import { NearbyShopsPage } from './pages/NearbyShopsPage';
import { HelpPage } from './pages/HelpPage';
import { ReviewsPage } from './pages/ReviewsPage';

function CurrentScreen() {
  const { route } = useApp();
  switch (route.screen) {
    case 'splash':
      return <SplashPage />;
    case 'home':
      return <HomePage />;
    case 'medicine':
      return <MedicineRequestPage />;
    case 'prescription':
      return <PrescriptionPage />;
    case 'confirmation':
      return <ConfirmationPage />;
    case 'payment':
      return <PaymentPage />;
    case 'requests':
      return <MyRequestsPage />;
    case 'nearby':
      return <NearbyShopsPage />;
    case 'help':
      return <HelpPage />;
    case 'reviews':
      return <ReviewsPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  const { toast, route, ready, undo } = useApp();
  useKeyboardSafety();

  if (!ready) {
    return (
      <div className="app-shell">
        <ScreenSkeleton screen={route.screen} />
      </div>
    );
  }

  return (
    <div className={`app-shell${undo ? ' has-undo' : ''}`}>
      <CurrentScreen />
      <BottomNav />
      <ProfileMenu />
      <UndoBanner />
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
