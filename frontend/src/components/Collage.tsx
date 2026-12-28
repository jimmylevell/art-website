import { useEffect, useRef } from 'react';
import Frond from './Frond';

const SHEETS = [
  { sheet: '#2438c9', leaf: '#ffffff', depth: 10, place: 'left-[4%] top-[6%] w-[44%] h-[52%]', turn: '-3deg' },
  { sheet: '#ffc533', leaf: '#ff6a4d', depth: 22, place: 'left-[42%] top-0 w-[40%] h-[40%]', turn: '2deg' },
  { sheet: '#ff9ecb', leaf: '#0b6b54', depth: 30, place: 'left-[54%] top-[32%] w-[42%] h-[48%]', turn: '-2deg' },
  { sheet: '#0b6b54', leaf: '#ffc533', depth: 18, place: 'left-0 top-[52%] w-[36%] h-[44%]', turn: '3deg' },
  { sheet: '#ff6a4d', leaf: '#15152e', depth: 38, place: 'left-[30%] top-[58%] w-[34%] h-[40%]', turn: '-5deg' },
];

/** Sheets of painted paper that shift slightly with the pointer. */
const Collage = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (event: PointerEvent) => {
      root.current?.style.setProperty('--x', String(event.clientX / window.innerWidth - 0.5));
      root.current?.style.setProperty('--y', String(event.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="relative aspect-square w-full">
      {SHEETS.map(({ sheet, leaf, depth, place, turn }, index) => (
        <div
          key={sheet}
          className={`absolute transition-transform duration-500 ease-out ${place}`}
          style={{ transform: `translate(calc(var(--x, 0) * ${depth}px), calc(var(--y, 0) * ${depth}px)) rotate(${turn})` }}
        >
          <div className="lay-down h-full w-full p-[8%]" style={{ background: sheet, animationDelay: `${index * 90}ms` }}>
            <Frond color={leaf} className="h-full w-full" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Collage;
