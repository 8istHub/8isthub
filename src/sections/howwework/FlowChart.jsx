import { useId, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_FLOWS } from '@/data/processFlows';

const VIEWBOX_W = 1400;
const VIEWBOX_H = 520;

/**
 * Computes card positions, corner-to-corner animated SVG segments,
 * and exact marker coordinates so every circular icon sits dead-center on the line.
 */
function buildFlowGeometry(steps, hasBullets = false) {
  const count = steps.length;
  if (count === 0) {
    return { cards: [], markers: [], segments: [], cardWidthPct: 0, cardHeightPct: 0 };
  }

  // Horizontal spacing & card dimensions
  const padX = count <= 3 ? 240 : count === 4 ? 195 : 145;
  const spanX = VIEWBOX_W - padX * 2;
  const stepX = count > 1 ? spanX / (count - 1) : 0;

  // Keep cards well-proportioned so clear S-curve bridges appear between corners
  const rawWidthPct = count > 1 ? ((stepX * 0.76) / VIEWBOX_W) * 100 : 22;
  const cardWidthPct = Math.min(22, Math.max(14.5, rawWidthPct));
  const cardWidthPx = (cardWidthPct / 100) * VIEWBOX_W;
  const halfCardW = cardWidthPx / 2;

  const cardHeightPct = hasBullets ? 38 : 31;
  const cardHeightPx = (cardHeightPct / 100) * VIEWBOX_H;

  // Vertical card placement (even index = bottom row, odd index = top row)
  const topCardY = hasBullets ? 36 : 55;
  const bottomCardY = hasBullets ? 286 : 315;

  const cards = steps.map((step, i) => {
    const isBottom = i % 2 === 0;
    const x = count === 1 ? VIEWBOX_W / 2 : padX + i * stepX;
    const y = isBottom ? bottomCardY : topCardY;

    return {
      x,
      y,
      isBottom,
      // Anchor slightly inside the card's rounded corner so the line tucks cleanly behind it
      leftAnchorX: x - halfCardW + 8,
      rightAnchorX: x + halfCardW - 8,
      topAnchorY: y + 14,
      bottomAnchorY: y + cardHeightPx - 14,
    };
  });

  const markers = [];
  const segments = [];

  for (let i = 0; i < cards.length - 1; i++) {
    const curr = cards[i];
    const next = cards[i + 1];

    // Connect inner corners:
    // Bottom card (top-right) -> Top card (bottom-left)
    // Top card (bottom-right) -> Bottom card (top-left)
    const startX = curr.rightAnchorX;
    const startY = curr.isBottom ? curr.topAnchorY : curr.bottomAnchorY;

    const endX = next.leftAnchorX;
    const endY = next.isBottom ? next.topAnchorY : next.bottomAnchorY;

    // Exact geometric midpoint where the circular icon sits on the curve
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;

    // Two symmetric quadratic Bézier curves meeting at (midX, midY)
    // Control points share startY / endY so the curve exits and enters smoothly
    const cp1X = (startX + midX) / 2;
    const cp2X = (midX + endX) / 2;

    const d = `M ${startX} ${startY} Q ${cp1X} ${startY}, ${midX} ${midY} Q ${cp2X} ${endY}, ${endX} ${endY}`;

    segments.push({
      id: `${steps[i].id ?? i}-${steps[i + 1].id ?? i + 1}`,
      d,
      fromColor: steps[i].color,
      toColor: steps[i + 1].color,
      index: i,
    });

    markers.push({
      x: midX,
      y: midY,
      step: steps[i],
      index: i,
    });
  }

  return {
    cards,
    markers,
    segments,
    cardWidthPct,
    cardHeightPct,
  };
}

// Individual Card with Tilt Hover Effect
function ProcessCard({ step, index }) {
  const tiltAngle = index % 2 === 0 ? -1.8 : 1.8;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.16,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -6,
        rotate: tiltAngle,
        transition: { type: 'spring', stiffness: 280, damping: 18 },
      }}
      className="
        flex h-full w-full flex-col justify-center
        overflow-hidden
        rounded-[18px]
        border border-black/5
        px-4 sm:px-5
        py-4
        shadow-xl
        cursor-default
        will-change-transform
      "
      style={{
        backgroundColor: step.color,
        color: step.textColor || '#111111',
      }}
    >
      <h3
        className="
          font-display font-extrabold
          text-[clamp(15px,1.4vw,22px)]
          leading-[1.12]
          tracking-tight
        "
      >
        {step.title}
      </h3>

      <p
        className="
          mt-1.5
          text-[clamp(11px,0.95vw,15px)]
          font-medium
          leading-[1.35]
        "
      >
        {step.description}
      </p>

      {step.points?.length > 0 && (
        <ul className="mt-2.5 space-y-1 text-[clamp(10px,0.82vw,13px)] font-medium opacity-85">
          {step.points.map((point) => (
            <li key={point} className="flex items-center gap-1.5 leading-tight">
              <span className="font-bold">+</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

// Circular Icon Marker — locked dead-center at (marker.x, marker.y) via Framer x/y
function ProcessMarker({ marker }) {
  const { step, index, x, y } = marker;
  const Icon = step.icon;

  // Pop in right as the animated line reaches the midpoint of segment `index`
  const lineStartDelay = 0.25 + index * 0.95;
  const midpointDelay = lineStartDelay + 0.52;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.35 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: 'spring',
        stiffness: 210,
        damping: 16,
        delay: midpointDelay,
      }}
      whileHover={{ scale: 1.16, rotate: 8 }}
      className="
        absolute z-30
        flex items-center justify-center
        size-[clamp(36px,3.3vw,48px)]
        rounded-full
        ring-4 ring-[#101010]
        shadow-lg
      "
      style={{
        left: `${(x / VIEWBOX_W) * 100}%`,
        top: `${(y / VIEWBOX_H) * 100}%`,
        x: '-50%',
        y: '-50%',
        backgroundColor: step.color,
        color: '#111111',
      }}
    >
      <Icon size={18} strokeWidth={2.2} />
    </motion.div>
  );
}

// Desktop Flowchart
function DesktopFlow({ steps, showGrid, footerLabel, isLight }) {
  const uid = useId();
  const hasBullets = steps.some((s) => s.points?.length > 0);

  const { cards, markers, segments, cardWidthPct, cardHeightPct } = useMemo(
    () => buildFlowGeometry(steps, hasBullets),
    [steps, hasBullets]
  );

  return (
    <div
      className={`
        relative hidden lg:block
        w-full
        h-[560px] xl:h-[580px]
        rounded-[28px]
        border ${isLight ? 'border-black/10 shadow-2xl' : 'border-white/10'}
        bg-[#101010]
        overflow-hidden
      `}
    >
      {/* Dotted Background */}
      {showGrid && (
        <div
          className="
            absolute inset-0
            pointer-events-none
            opacity-30
          "
          style={{
            backgroundImage:
              'radial-gradient(circle, #666 1.2px, transparent 1.2px)',
            backgroundSize: '38px 38px',
          }}
        />
      )}

      {/* SVG Connecting Segments (sequentially drawn so flow is clearly visible) */}
      {segments.length > 0 && (
        <svg
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          preserveAspectRatio="none"
          className="
            absolute inset-0
            w-full h-full
            z-10
            pointer-events-none
          "
        >
          <defs>
            {segments.map((seg) => (
              <linearGradient
                key={seg.id}
                id={`${uid}-grad-${seg.index}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor={seg.fromColor} />
                <stop offset="50%" stopColor={seg.fromColor} />
                <stop offset="100%" stopColor={seg.toColor} />
              </linearGradient>
            ))}
          </defs>

          {segments.map((seg) => {
            const segmentDelay = 0.25 + seg.index * 0.95;

            return (
              <g key={seg.id}>
                {/* Subtle ambient guide track */}
                <path
                  d={seg.d}
                  fill="none"
                  stroke="white"
                  strokeWidth="7"
                  strokeOpacity="0.06"
                  strokeLinecap="round"
                />

                {/* Slower animated colored connector */}
                <motion.path
                  d={seg.d}
                  fill="none"
                  stroke={`url(#${uid}-grad-${seg.index})`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    pathLength: {
                      duration: 1.15,
                      delay: segmentDelay,
                      ease: [0.42, 0, 0.58, 1],
                    },
                    opacity: {
                      duration: 0.25,
                      delay: segmentDelay,
                    },
                  }}
                />
              </g>
            );
          })}
        </svg>
      )}

      {/* Process Cards */}
      {steps.map((step, index) => {
        const position = cards[index];

        return (
          <div
            key={step.id ?? index}
            className="absolute z-20"
            style={{
              width: `${cardWidthPct}%`,
              height: `${cardHeightPct}%`,
              left: `${(position.x / VIEWBOX_W) * 100}%`,
              top: `${(position.y / VIEWBOX_H) * 100}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <ProcessCard step={step} index={index} />
          </div>
        );
      })}

      {/* Circular Markers */}
      {markers.map((marker) => (
        <ProcessMarker
          key={marker.step.id ?? marker.index}
          marker={marker}
        />
      ))}

      {/* Bottom Label */}
      {footerLabel && (
        <div
          className="
            absolute bottom-3 right-5
            z-20
            text-[9px] sm:text-[10px]
            tracking-[0.2em]
            uppercase
            text-white/30
            pointer-events-none
          "
        >
          {footerLabel}
        </div>
      )}
    </div>
  );
}

// Mobile Flowchart
function MobileFlow({ steps, footerLabel, isLight }) {
  const gradientStops = useMemo(() => {
    if (steps.length <= 1) return steps[0]?.color || '#FF6B00';
    return `linear-gradient(to bottom, ${steps.map((s) => s.color).join(', ')})`;
  }, [steps]);

  return (
    <div className="lg:hidden relative">
      {/* Vertical Connecting Line */}
      {steps.length > 1 && (
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          style={{ background: gradientStops, transformOrigin: 'top' }}
          className="
            absolute left-[21px]
            top-5 bottom-5
            w-[2px]
          "
        />
      )}

      <div className="flex flex-col gap-5">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const hasBullets = step.points?.length > 0;

          return (
            <motion.div
              key={step.id ?? index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                delay: index * 0.18,
              }}
              className="relative flex items-center gap-4"
            >
              {/* Icon */}
              <div
                className="
                  relative z-10
                  shrink-0
                  size-[43px]
                  rounded-full
                  flex items-center justify-center
                  shadow-lg
                "
                style={{
                  backgroundColor: step.color,
                  color: '#111111',
                }}
              >
                <Icon size={18} />
              </div>

              {/* Card */}
              <div
                className={`flex-1 min-w-0 ${
                  hasBullets ? 'min-h-[165px]' : 'h-[130px]'
                }`}
              >
                <ProcessCard step={step} index={index} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {footerLabel && (
        <p
          className={`
            mt-8 text-right
            text-[9px]
            tracking-[0.2em]
            uppercase
            ${isLight ? 'text-[#111111]/40' : 'text-white/30'}
          `}
        >
          {footerLabel}
        </p>
      )}
    </div>
  );
}

// Main Component
export default function FlowChart({
  flowKey = 'howWeWork',
  theme,
  title,
  description,
  steps,
  footerLabel = '8ISTHUB — PROCESS IN MOTION',
  className = '',
  showGrid = true,
}) {
  const preset = PROCESS_FLOWS[flowKey] || PROCESS_FLOWS.howWeWork;

  const resolvedTheme = theme ?? preset.theme ?? 'dark';
  const isLight = resolvedTheme === 'light';
  const resolvedTitle = title ?? preset.title;
  const resolvedDescription = description ?? preset.description;
  const resolvedSteps = steps ?? preset.steps;

  return (
    <section
      className={`
        relative w-full
        py-14 sm:py-20 lg:py-24
        ${isLight ? 'bg-[#FFF3EF] text-[#111111]' : 'bg-transparent text-white'}
        ${className}
      `}
    >
      <div
        className="
          w-full max-w-7xl
          mx-auto
          px-5 sm:px-8 lg:px-12
        "
      >
        {/* Section Heading */}
        <div
          className="
            flex flex-col
            lg:flex-row
            justify-between
            lg:items-end
            gap-7
            mb-12 sm:mb-14
          "
        >
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`
              max-w-[620px]
              font-display font-extrabold uppercase
              text-4xl sm:text-5xl lg:text-6xl
              leading-[0.98]
              tracking-tight
              ${isLight ? 'text-[#111111]' : 'text-white'}
            `}
          >
            {resolvedTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className={`
              max-w-[450px]
              text-sm sm:text-base
              leading-relaxed
              ${isLight ? 'text-[#111111]/70' : 'text-white/60'}
            `}
          >
            {resolvedDescription}
          </motion.p>
        </div>

        {/* Desktop */}
        <DesktopFlow
          steps={resolvedSteps}
          showGrid={showGrid}
          footerLabel={footerLabel}
          isLight={isLight}
        />

        {/* Mobile */}
        <MobileFlow
          steps={resolvedSteps}
          footerLabel={footerLabel}
          isLight={isLight}
        />
      </div>
    </section>
  );
}