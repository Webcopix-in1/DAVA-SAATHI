import { useApp } from './context/AppContext';
import { useKeyboardSafety } from './hooks/useKeyboardSafety';
import { BottomNav } from './components/BottomNav';
import { ProfileMenu } from './components/ProfileMenu';
import { SplashPage } from './pages/SplashPage';
import { HomePage } from './pages/HomePage';
import { MedicineRequestPage } from './pages/MedicineRequestPage';
import { PrescriptionPage } from './pages/PrescriptionPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { MyRequestsPage } from './pages/MyRequestsPage';
import { NearbyShopsPage } from './pages/NearbyShopsPage';
import { HelpPage } from './pages/HelpPage';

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
    case 'requests':
      return <MyRequestsPage />;
    case 'nearby':
      return <NearbyShopsPage />;
    case 'help':
      return <HelpPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  const { toast } = useApp();
  useKeyboardSafety();

  return (
    <div className="app-shell">
      <CurrentScreen />
      <BottomNav />
      <ProfileMenu />
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
