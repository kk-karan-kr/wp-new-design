import { CSSProperties } from 'react';

type Props = {
  index: number;
  active: number;
  children: React.ReactNode;
};

export default function StageScreen({ index, active, children }: Props) {
  const isActive = index === active;
  const dist = 'min(max((var(--i) - var(--pos)), (var(--pos) - var(--i))), 1)';

  const style = {
    '--i': index,
    transform:
      'translateY(calc((var(--i) - var(--pos)) * 100%)) scale(calc(1 - ' + dist + ' * 0.06))',
    opacity: 'calc(1 - ' + dist + ' * 0.6)',
    pointerEvents: isActive ? 'auto' : 'none',
    zIndex: isActive ? 2 : 1,
  } as CSSProperties;

  return (
    <section aria-hidden={!isActive} className="absolute inset-0 h-full w-full will-change-transform" style={style}>
      {children}
    </section>
  );
}
