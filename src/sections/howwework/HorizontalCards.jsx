import { useEffect, useRef, useState } from "react";
import { horizontalCards } from "@/data/horizontalCards";

function CardItem({ item, isHovered, onHoverStart, onHoverEnd }) {
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  const [rotateY, setRotateY] = useState(0);

  // 3D Y-axis perspective tilt based on distance from viewport center
  useEffect(() => {
    let frameId;
    const updateTilt = () => {
      if (cardRef.current) {
        const { left, width } = cardRef.current.getBoundingClientRect();
        const halfViewport = window.innerWidth / 2;
        const offset = Math.max(
          -1,
          Math.min(1, (left + width / 2 - halfViewport) / halfViewport)
        );
        setRotateY(Math.abs(offset) < 0.16 ? 0 : -offset * 16);
      }
      frameId = requestAnimationFrame(updateTilt);
    };
    frameId = requestAnimationFrame(updateTilt);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const playWithSound = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.muted = false;
      video.volume = 1;
      await video.play();
    } catch {
      // Fallback if browser blocks unmuted autoplay before user interaction
      video.muted = true;
      await video.play();
    }
  };

  const handleMouseEnter = () => {
    onHoverStart();
    playWithSound();
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.muted = true;
    video.currentTime = 0.05;
  };

  const videoSrc = item.videoUrl?.includes("#")
    ? item.videoUrl
    : `${item.videoUrl}#t=0.05`;

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={playWithSound}
      style={{
        transform: isHovered
          ? "perspective(1300px) rotateY(0deg) scale(1.04)"
          : `perspective(1300px) rotateY(${rotateY.toFixed(2)}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="relative aspect-video w-[300px] shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 shadow-xl transition-[transform,box-shadow] duration-300 ease-out hover:z-20 hover:shadow-2xl sm:w-[380px] md:w-[440px]"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.currentTime === 0) {
            e.currentTarget.currentTime = 0.05;
          }
        }}
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      <div className="pointer-events-none absolute bottom-4 left-5 right-5">
        {item.title && (
          <p className="truncate font-display text-base font-bold tracking-tight text-white md:text-lg">
            {item.title}
          </p>
        )}
        {/* {item.creator && (
          <p className="truncate text-xs font-medium text-white/70 md:text-sm">
            {item.creator}
          </p>
        )} */}
      </div>
    </div>
  );
}

export default function HorizontalCard({
  heading = "FAMOUS FACES. REAL CULTURE.",
  subheading = "Unscripted moments and headline-making shoots with icons you already know.",
  items = horizontalCards,
}) {
  const [hoveredKey, setHoveredKey] = useState(null);

  if (!items?.length) return null;

  const duplicatedItems = [...items, ...items];

  return (
    <section className="overflow-hidden bg-[#FFF3EF] py-20 text-[#171717] md:py-28">
      <style>{`
        @keyframes horizontal-marquee-rtl {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-horizontal-marquee {
          display: flex;
          width: max-content;
          animation: horizontal-marquee-rtl 36s linear infinite;
        }
        .animate-horizontal-marquee.paused {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto mb-14 max-w-4xl px-4 text-center">
        <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight md:text-6xl">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-black/60 md:text-base">
          {subheading}
        </p>
      </div>

      <div className="relative w-full py-8">
        <div
          className={`animate-horizontal-marquee gap-6 px-3 ${
            hoveredKey ? "paused" : ""
          }`}
        >
          {duplicatedItems.map((item, index) => {
            const uniqueKey = `${item.id ?? index}-${index}`;
            return (
              <CardItem
                key={uniqueKey}
                item={item}
                isHovered={hoveredKey === uniqueKey}
                onHoverStart={() => setHoveredKey(uniqueKey)}
                onHoverEnd={() => setHoveredKey(null)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}