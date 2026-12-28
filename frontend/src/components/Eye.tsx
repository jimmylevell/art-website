import { useEffect, useRef } from 'react';

const LASHES = [
  'M170 262 C130 232 104 196 96 150',
  'M262 190 C232 152 218 112 222 66',
  'M372 138 C354 100 350 62 362 22',
  'M500 116 C498 80 500 48 510 12',
  'M628 138 C644 102 660 66 688 32',
  'M738 190 C766 158 794 124 832 100',
  'M830 262 C868 238 900 214 942 204',
];

/** A paper cut-out eye that looks at the pointer. Stands in until a title image is uploaded. */
const Eye = () => {
  const iris = useRef<SVGGElement>(null);
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const look = (event: PointerEvent) => {
      if (!root.current || !iris.current) return;
      const box = root.current.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height * 0.6);
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(1, distance / 400);
      iris.current.style.transform = `translate(${(x / distance) * reach * 90}px, ${(y / distance) * reach * 34}px)`;
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => window.removeEventListener('pointermove', look);
  }, []);

  return (
    <svg ref={root} viewBox="50 -10 910 600" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id="eye-white">
          <path d="M90 352 C230 170 380 118 506 122 C660 126 800 220 912 340 C790 486 650 556 498 552 C340 548 200 478 90 352Z" />
        </clipPath>
      </defs>
      <g fill="none" stroke="#15152e" strokeWidth="30" strokeLinecap="round">
        {LASHES.map((path) => <path key={path} d={path} />)}
      </g>
      <path fill="#ffc533" d="M66 356 C214 140 372 92 508 96 C676 100 826 200 938 338 C806 510 658 584 496 578 C326 572 180 496 66 356Z" />
      <g clipPath="url(#eye-white)">
        <rect width="1000" height="600" fill="#ffffff" />
        <g ref={iris} className="transition-transform duration-300 ease-out">
          <path fill="#2438c9" d="M500 146 C616 140 690 226 692 334 C694 448 612 530 498 530 C386 530 308 444 310 336 C312 226 390 152 500 146Z" />
          <g fill="none" stroke="#ff9ecb" strokeWidth="20" strokeLinecap="round">
            <path d="M500 178V214M610 226L584 252M658 338H622M612 450L586 424M500 498V462M390 450L416 424M344 338H380M390 226L416 252" />
          </g>
          <path fill="#15152e" d="M502 248 C556 246 590 286 590 338 C590 392 552 428 500 428 C448 428 412 390 412 338 C412 286 450 250 502 248Z" />
          <path fill="#ffffff" d="M536 272 C558 270 570 284 568 302 C566 320 552 328 536 324 C520 320 514 306 518 292 C521 280 528 273 536 272Z" />
        </g>
        <path fill="#ff9ecb" d="M60 352 C230 120 380 60 506 64 C680 70 820 180 940 340 C800 236 660 178 506 176 C350 174 210 240 60 352Z" />
      </g>
    </svg>
  );
};

export default Eye;
