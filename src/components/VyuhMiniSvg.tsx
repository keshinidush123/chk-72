import { VYUH_DEFINITIONS, VyuhId } from '../game/vyuhs';

interface VyuhMiniSvgProps {
  vyuhId: VyuhId;
  className?: string;
  dotColor?: string;
  commanderColor?: string;
}

/**
 * Crisp schematic dot-formation emblem matching the attached
 * "આઠ વ્યૂહ, ચિત્રોમાં" PDF diagrams (each dot = soldier, gold dot = commander).
 */
export function VyuhMiniSvg({
  vyuhId,
  className = 'h-12 w-12',
  dotColor = '#274366',
  commanderColor = '#d49a28',
}: VyuhMiniSvgProps) {
  const def = VYUH_DEFINITIONS[vyuhId];
  const rDot = vyuhId === 'chakravyuha' ? 1.85 : 1.75;

  return (
    <svg
      viewBox="-115 -115 230 230"
      className={className}
      aria-hidden="true"
    >
      {def.dots.map((pt, i) => (
        <circle
          key={i}
          cx={pt.x * 96}
          cy={pt.y * 96}
          r={rDot}
          fill={dotColor}
        />
      ))}
      <circle
        cx={def.commanderDot.x * 96}
        cy={def.commanderDot.y * 96}
        r={5.8}
        fill={commanderColor}
        stroke="#fff6d4"
        strokeWidth="1.6"
      />
      {vyuhId === 'bahirgamana' && (
        <>
          <circle cx="0" cy="0" r="8" fill="#46bd74" stroke="#fff6d4" strokeWidth="2" />
          <path
            d="M0 -12 L0 -84 M-14 -68 L0 -85 L14 -68"
            fill="none"
            stroke="#ffe082"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
