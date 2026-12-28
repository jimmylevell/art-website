interface FrondProps {
  color: string;
  className?: string;
}

/** A paper cut-out: thick round strokes that merge into one leaf shape. */
const Frond = ({ color, className }: FrondProps) => (
  <svg viewBox="0 0 200 300" className={className} aria-hidden="true">
    <g fill="none" stroke={color} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round">
      <path d="M100 280 C92 220 110 170 98 110 C92 80 104 50 112 24" />
      <path d="M99 236 C70 236 42 222 26 192" />
      <path d="M102 214 C134 212 160 194 174 162" />
      <path d="M103 168 C74 164 48 146 36 112" />
      <path d="M101 144 C130 138 152 118 162 86" />
      <path d="M97 100 C80 92 64 74 60 46" />
    </g>
  </svg>
);

export default Frond;
