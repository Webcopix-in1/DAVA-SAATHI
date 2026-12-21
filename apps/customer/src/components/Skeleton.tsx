import { useApp } from '../context/AppContext';
import type { ScreenName } from '../types';

function Line({ w, h = 12 }: { w: number | string; h?: number }) {
  return <span className="sk sk-line" style={{ width: w, height: h }} />;
}

function Circle({ size = 40 }: { size?: number }) {
  return <span className="sk sk-circle" style={{ width: size, height: size }} />;
}

function Block({ h, radius = 18 }: { h: number; radius?: number }) {
  return <span className="sk sk-block" style={{ height: h, borderRadius: radius }} />;
}

function MainHeaderSkeleton() {
  return (
    <div className="sk-header">
      <div className="sk-header-brand">
        <Circle size={38} />
        <div className="sk-col">
          <Line w={110} h={13} />
          <Line w={70} h={9} />
        </div>
      </div>
      <Circle size={42} />
    </div>
  );
}

function FormHeaderSkeleton() {
  return (
    <div className="sk-form-header">
      <Circle size={44} />
      <Line w={150} h={16} />
      <Circle size={44} />
    </div>
  );
}

function Chip({ w = 150 }: { w?: number }) {
  return <span className="sk sk-chip" style={{ width: w }} />;
}

function HeroSkeleton() {
  return (
    <div className="sk-card">
      <Block h={190} radius={0} />
      <div className="sk-card-body">
        <div className="sk-row-between">
          <Line w="58%" h={24} />
          <Chip w={92} />
        </div>
        <Line w="78%" h={11} />
        <Block h={68} radius={20} />
        <Block h={68} radius={20} />
        <div className="sk-info-row">
          <Circle size={34} />
          <div className="sk-col grow">
            <Line w={70} h={9} />
            <Line w="85%" h={11} />
          </div>
        </div>
        <div className="sk-info-row">
          <Circle size={34} />
          <div className="sk-col grow">
            <Line w={90} h={9} />
            <Line w="60%" h={11} />
          </div>
        </div>
        <div className="sk-actions-row">
          <Block h={44} radius={16} />
          <Block h={44} radius={16} />
        </div>
      </div>
    </div>
  );
}

function ReviewCardSkeleton() {
  return (
    <div className="sk-card sk-pad">
      <div className="sk-row-between">
        <Line w={140} h={18} />
        <Chip w={72} />
      </div>
      <div className="sk-row">
        <Line w={58} h={34} />
        <div className="sk-col grow">
          <Line w={110} h={12} />
          <Line w={90} h={9} />
        </div>
      </div>
      <Line w="100%" h={11} />
      <Line w="74%" h={11} />
      <Block h={46} radius={16} />
    </div>
  );
}

function RequestCardSkeleton() {
  return (
    <div className="sk-card sk-pad">
      <div className="sk-row-between">
        <div className="sk-row">
          <Circle size={44} />
          <div className="sk-col">
            <Line w={64} h={9} />
            <Line w={150} h={14} />
          </div>
        </div>
        <Chip w={78} />
      </div>
      <Line w="70%" h={10} />
      <div className="sk-row-between">
        <Line w={120} h={10} />
        <Block h={40} radius={16} />
      </div>
    </div>
  );
}

function ShopCardSkeleton() {
  return (
    <div className="sk-card">
      <Block h={150} radius={0} />
      <div className="sk-card-body">
        <div className="sk-row-between">
          <Line w="55%" h={20} />
          <Chip w={86} />
        </div>
        <Line w="88%" h={11} />
        <Line w="64%" h={11} />
        <div className="sk-actions-row">
          <Block h={40} radius={16} />
          <Block h={40} radius={16} />
          <Block h={40} radius={16} />
        </div>
      </div>
    </div>
  );
}

function HeadingSkeleton() {
  return (
    <div className="sk-col sk-heading">
      <Chip w={86} />
      <Line w={180} h={26} />
      <Line w="72%" h={11} />
    </div>
  );
}

function TrackerSkeleton() {
  return (
    <div className="sk-card sk-pad">
      <Line w={150} h={16} />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <div className="sk-row" key={index}>
          <Circle size={24} />
          <Line w={index % 2 === 0 ? 150 : 120} h={12} />
        </div>
      ))}
    </div>
  );
}

function FormCardSkeleton({ tall = false }: { tall?: boolean }) {
  return (
    <div className="sk-card sk-pad">
      <Line w={140} h={15} />
      <Block h={52} radius={16} />
      {[0, 1, 2, 3].map((index) => (
        <div className="sk-row-between" key={index}>
          <div className="sk-col grow">
            <Line w="55%" h={12} />
            <Line w="36%" h={9} />
          </div>
          <Circle size={28} />
        </div>
      ))}
      {tall && <Block h={96} radius={16} />}
    </div>
  );
}

function NavSkeleton() {
  return (
    <div className="sk-nav" aria-hidden="true">
      <span />
      <span />
      <span className="sk-nav-center" />
      <span />
      <span />
    </div>
  );
}

interface ScreenSkeletonProps {
  screen: ScreenName;
}

export function ScreenSkeleton({ screen }: ScreenSkeletonProps) {
  const { t } = useApp();
  const withNav = ['home', 'requests', 'nearby', 'help'].includes(screen);

  let content: JSX.Element;
  switch (screen) {
    case 'splash':
      content = (
        <div className="sk-splash">
          <Circle size={92} />
          <Chip w={150} />
          <Line w={230} h={38} />
          <Line w="78%" h={13} />
          <Line w="62%" h={13} />
          <Block h={56} radius={22} />
        </div>
      );
      break;
    case 'requests':
      content = (
        <>
          <HeadingSkeleton />
          <Block h={52} radius={16} />
          <Block h={46} radius={16} />
          <RequestCardSkeleton />
          <RequestCardSkeleton />
          <RequestCardSkeleton />
        </>
      );
      break;
    case 'nearby':
      content = (
        <>
          <HeadingSkeleton />
          <Block h={52} radius={16} />
          <ShopCardSkeleton />
          <ShopCardSkeleton />
        </>
      );
      break;
    case 'help':
      content = (
        <>
          <HeadingSkeleton />
          <div className="sk-chip-grid">
            <Block h={52} radius={16} />
            <Block h={52} radius={16} />
            <Block h={52} radius={16} />
            <Block h={52} radius={16} />
          </div>
          <div className="sk-card sk-pad">
            <div className="sk-row">
              <Circle size={40} />
              <div className="sk-col">
                <Line w={140} h={14} />
                <Line w={100} h={9} />
              </div>
            </div>
            <Block h={64} radius={18} />
            <Block h={46} radius={16} />
          </div>
        </>
      );
      break;
    case 'reviews':
      content = (
        <>
          <HeadingSkeleton />
          <div className="sk-card sk-pad">
            <div className="sk-row">
              <Line w={70} h={40} />
              <div className="sk-col grow">
                <Line w={120} h={14} />
                <Line w={90} h={9} />
              </div>
            </div>
          </div>
          <RequestCardSkeleton />
          <RequestCardSkeleton />
          <RequestCardSkeleton />
        </>
      );
      break;
    case 'medicine':
      content = (
        <>
          <div className="sk-steps">
            <Chip w={78} />
            <Chip w={78} />
            <Chip w={78} />
          </div>
          <Line w="76%" h={12} />
          <FormCardSkeleton />
          <div className="sk-card sk-pad">
            <Line w={150} h={14} />
            <Line w="70%" h={10} />
            <Block h={40} radius={16} />
          </div>
          <Block h={56} radius={22} />
        </>
      );
      break;
    case 'prescription':
      content = (
        <>
          <div className="sk-steps">
            <Chip w={78} />
            <Chip w={78} />
            <Chip w={78} />
          </div>
          <Line w="80%" h={12} />
          <Block h={76} radius={20} />
          <div className="sk-card sk-pad">
            <Line w={170} h={15} />
            <div className="sk-actions-row">
              <Block h={112} radius={20} />
              <Block h={112} radius={20} />
            </div>
            <div className="sk-actions-row">
              <Block h={84} radius={16} />
              <Block h={84} radius={16} />
              <Block h={84} radius={16} />
            </div>
          </div>
          <Block h={56} radius={22} />
        </>
      );
      break;
    case 'confirmation':
      content = (
        <>
          <div className="sk-confirm-hero">
            <Circle size={64} />
            <Line w={200} h={24} />
            <Line w="72%" h={12} />
          </div>
          <div className="sk-card sk-pad">
            <Line w={130} h={10} />
            <div className="sk-row-between">
              <Line w={170} h={22} />
              <Block h={40} radius={16} />
            </div>
          </div>
          <TrackerSkeleton />
          <div className="sk-card sk-pad">
            <Line w={150} h={15} />
            <Line w="80%" h={11} />
            <div className="sk-row-between">
              <Line w="45%" h={12} />
              <Line w={60} h={12} />
            </div>
            <div className="sk-row-between">
              <Line w="52%" h={12} />
              <Line w={50} h={12} />
            </div>
          </div>
        </>
      );
      break;
    case 'payment':
      content = (
        <>
          <Block h={64} radius={18} />
          <div className="sk-card sk-pad">
            <Line w={120} h={10} />
            <Line w={110} h={36} />
            <Line w="80%" h={11} />
          </div>
          <div className="sk-card sk-pad sk-center">
            <Block h={168} radius={18} />
            <Line w="70%" h={11} />
            <Block h={52} radius={18} />
          </div>
        </>
      );
      break;
    case 'home':
    default:
      content = (
        <>
          <div className="sk-row-between sk-qr-row">
            <Chip w={168} />
            <Chip w={96} />
          </div>
          <HeroSkeleton />
          <ReviewCardSkeleton />
          <div className="sk-col">
            <Line w={170} h={18} />
            <Line w="60%" h={10} />
          </div>
          <div className="sk-mini-grid">
            <Block h={150} radius={22} />
            <Block h={150} radius={22} />
          </div>
        </>
      );
      break;
  }

  const isFormScreen = ['medicine', 'prescription', 'confirmation', 'payment', 'reviews'].includes(screen);

  return (
    <div className={`page${withNav ? ' with-nav' : ''}`} aria-busy="true" aria-hidden="true">
      <span className="sr-only" role="status">
        {t('loadingDemo')}
      </span>
      {screen === 'splash' ? null : isFormScreen ? <FormHeaderSkeleton /> : <MainHeaderSkeleton />}
      <main className="page-content">{content}</main>
      {withNav ? <NavSkeleton /> : null}
    </div>
  );
}
