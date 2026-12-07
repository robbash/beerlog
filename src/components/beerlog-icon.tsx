import Image from 'next/image';
import { cn } from '@/lib/utils';
import { isChristmasSeason } from '@/lib/shared/season';

interface Props {
  size: number;
  alt: string;
  /** Applied to the wrapper, so hat and glass animate as one. */
  className?: string;
  unoptimized?: boolean;
  /** Override the calendar, mainly so the hat is testable out of season. */
  festive?: boolean;
}

/**
 * How much the glass shrinks to leave room for the hat above it. A Santa hat
 * is about as tall as its brim is wide, so the artwork has to give up roughly
 * a quarter of the box for the hat to sit low on the glass and still fit.
 */
const artworkScale = 0.75;

/**
 * The hat is drawn in its own 200x200 space below, so its shape can be judged
 * on its own, and then dropped onto the icon's 192x192 space with this
 * transform. The brim lands on the glass rim, covering the foam.
 */
const hatPlacement = { scale: 0.579, x: 13.3, y: 2 };

/**
 * The app icon, wearing a Santa hat between December 1st and 26th.
 *
 * The hat is drawn as an overlay rather than baked into a second PNG so it
 * scales with the icon and stays in step with the artwork's outlined style.
 * Coordinates are in the icon's own 192x192 space; the hat sits on the beer
 * foam at the top left and leans away from the receipt on the right.
 *
 * The box keeps its full `size` either way, so nothing in the surrounding
 * layout shifts when the season turns over.
 */
export function BeerlogIcon({ size, alt, className, unoptimized, festive }: Props) {
  const wearsHat = festive ?? isChristmasSeason();

  return (
    <span
      className={cn('relative inline-block shrink-0 leading-none', className)}
      style={{ width: size, height: size }}
    >
      <Image
        unoptimized={unoptimized}
        src="/beerlog-icon.png"
        alt={alt}
        width={size}
        height={size}
        className="block h-full w-full"
        // Shrunk towards the bottom edge, so the headroom opens up at the top
        // where the hat goes.
        style={
          wearsHat
            ? { transform: `scale(${artworkScale})`, transformOrigin: '50% 100%' }
            : undefined
        }
      />
      {wearsHat && (
        <svg
          viewBox="0 0 192 192"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g
            transform={`translate(${hatPlacement.x} ${hatPlacement.y}) scale(${hatPlacement.scale})`}
            stroke="#1A1A1A"
            // Cancels out the placement scale, so the outline keeps the same
            // weight as the artwork's own lines.
            strokeWidth={7 / hatPlacement.scale}
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {/* Cone: base on the brim, curving up and left to the tip. */}
            <path
              d="M30 150 L165 150 C150 92, 108 50, 44 44 C50 76, 44 114, 30 150 Z"
              fill="#D62828"
            />
            {/* Fur brim. */}
            <rect x={22} y={142} width={152} height={30} rx={15} fill="#FFFFFF" />
            {/* Pom-pom at the tip. */}
            <circle cx={40} cy={38} r={20} fill="#FFFFFF" />
          </g>
        </svg>
      )}
    </span>
  );
}
