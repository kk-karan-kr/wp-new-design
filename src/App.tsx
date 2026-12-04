import { useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Stage from '@/components/Stage';
import StageScreen from '@/components/StageScreen';
import StageBackground from '@/components/StageBackground';
import HeroStage from '@/components/stages/HeroStage';
import ServicesStage from '@/components/stages/ServicesStage';
import ProcessStage from '@/components/stages/ProcessStage';
import WorkStage from '@/components/stages/WorkStage';
import StatsStage from '@/components/stages/StatsStage';
import PricingStage from '@/components/stages/PricingStage';
import ContactStage from '@/components/stages/ContactStage';
import { useStageEngine } from '@/hooks/useStage';

const LABELS = ['Home', 'Services', 'Process', 'Work', 'Numbers', 'Pricing', 'Contact'];

export default function App() {
  const { containerRef, active, goTo } = useStageEngine(LABELS.length);

  const screens = useMemo(
    () => [
      <HeroStage key="hero" active={active === 0} />,
      <ServicesStage key="services" active={active === 1} />,
      <ProcessStage key="process" active={active === 2} />,
      <WorkStage key="work" active={active === 3} />,
      <StatsStage key="stats" active={active === 4} />,
      <PricingStage key="pricing" active={active === 5} />,
      <ContactStage key="contact" active={active === 6} />,
    ],
    [active]
  );

  return (
    <div className="relative h-screen overflow-hidden bg-[#f4f1ea] text-[#111110] antialiased">
      <StageBackground />
      <Navbar active={active} onGo={goTo} />
      <Stage active={active} total={LABELS.length} labels={LABELS} onGo={goTo} containerRef={containerRef}>
        {screens.map((screen, i) => (
          <StageScreen key={LABELS[i]} index={i} active={active}>
            {screen}
          </StageScreen>
        ))}
      </Stage>
    </div>
  );
}
