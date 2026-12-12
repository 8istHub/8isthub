import { useEffect, useRef, useState } from "react";
import { creatorVideos } from "@/data/testimonials";

function VideoCard({ item, isHovered, onHoverStart, onHoverEnd }) {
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
        const offset = Math.max(-1, Math.min(1, (left + width / 2 - halfViewport) / halfViewport));
        setRotateY(Math.abs(offset) < 0.14 ? 0 : -offset * 24);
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
      // Browser autoplay policy blocked unmuted play prior to page click; play muted until unlocked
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
          ? "perspective(1100px) rotateY(0deg) scale(1.05)"
          : `perspective(1100px) rotateY(${rotateY.toFixed(2)}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="relative aspect-[9/16] w-[220px] shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 shadow-xl transition-[transform,box-shadow] duration-300 ease-out hover:z-20 hover:shadow-2xl md:w-[260px]"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.currentTime === 0) e.currentTarget.currentTime = 0.05;
        }}
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      <div className="pointer-events-none absolute bottom-4 left-4 right-4">
        <p className="truncate text-base font-semibold tracking-tight text-white">
          {item.creator}
        </p>
      </div>
    </div>
  );
}

export default function CreatorShowcase() {
  const [hoveredKey, setHoveredKey] = useState(null);
  const duplicatedVideos = [...creatorVideos, ...creatorVideos];

  return (
    <section className="overflow-hidden bg-[#FFF3EF] py-20 text-[#171717] md:py-28">
      <style>{`
        @keyframes marquee-rtl {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee-rtl {
          display: flex;
          width: max-content;
          animation: marquee-rtl 28s linear infinite;
        }
        .animate-marquee-rtl.paused {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto mb-14 max-w-4xl px-4 text-center">
        <h2 className="text-8xl font-semibold tracking-tight md:text-6xl">
          What we've <span className = "text-[#E63922]">Build</span>
          
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm text-black/60 md:text-base">
          Every brand has a unique voice. Explore a curated showcase of the influencer collaborations, content launches, and digital experiences we’ve crafted to bring our clients' stories to life.
        </p>
      </div>

      <div className="relative w-full py-8">
        <div className={`animate-marquee-rtl gap-6 px-3 ${hoveredKey ? "paused" : ""}`}>
          {duplicatedVideos.map((item, index) => {
            const uniqueKey = `${item.id}-${index}`;
            return (
              <VideoCard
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