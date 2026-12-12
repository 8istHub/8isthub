import { useEffect, useRef } from "react";
import {
  successBoardItems,
  successBoardStats,
} from "@/data/successBoard";

/**
 * Performant video tile:
 * - Plays muted & looped automatically while visible in viewport (IntersectionObserver)
 * - Unmutes & scales smoothly on hover/tap; re-mutes on mouse leave
 */
function VideoTile({ item, isVisible }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.muted = true;
    }
  }, [isVisible]);

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
  };

  const handleClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted) {
      video.volume = 1;
    }
    video.play().catch(() => {});
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="
        group absolute cursor-pointer overflow-hidden
        -translate-x-1/2 -translate-y-1/2
        rounded-[18px] bg-[#1D1818]
        shadow-[0_18px_40px_rgba(0,0,0,0.55)]
        transition-all duration-300 ease-out
        hover:z-30 hover:scale-[1.42] hover:shadow-[0_28px_60px_rgba(0,0,0,0.85)]
        will-change-transform
      "
      style={{
        left: item.left,
        top: item.top,
        width: item.width,
        height: item.height,
      }}
    >
      <video
        ref={videoRef}
        src={item.videoUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

function BrandItem({ item }) {
  return (
    <div
      className="
        absolute flex aspect-square cursor-pointer items-center justify-center
        -translate-x-1/2 -translate-y-1/2
        rounded-[18px] border-[5px] border-[#E8E8E8]
        bg-white p-2.5
        shadow-[0_14px_30px_rgba(0,0,0,0.45)]
        transition-all duration-300 ease-out
        hover:z-20 hover:rotate-3 hover:scale-110
        will-change-transform
      "
      style={{
        left: item.left,
        top: item.top,
        width: item.width,
        backgroundColor: item.bgColor || "#FFFFFF",
      }}
    >
      {item.logoUrl ? (
        <img
          src={item.logoUrl}
          alt={item.name}
          loading="lazy"
          className="h-full w-full rounded-[10px] object-contain"
        />
      ) : (
        <span
          className="text-center text-xs sm:text-sm font-black leading-tight tracking-tight"
          style={{ color: item.textColor || "#111111" }}
        >
          {item.name}
        </span>
      )}
    </div>
  );
}

function BoardStat({ stat }) {
  return (
    <div
      className="
        pointer-events-none absolute select-none
        -translate-x-1/2 -translate-y-1/2
        font-display font-black uppercase
        leading-[0.92] tracking-[-0.04em]
        text-[#E63922]
      "
      style={{
        left: stat.left,
        top: stat.top,
      }}
    >
      <h2 className="text-[clamp(38px,4.2vw,68px)]">{stat.number}</h2>
      {stat.lines.map((line) => (
        <p key={line} className="whitespace-nowrap text-[clamp(22px,2.5vw,40px)]">
          {line}
        </p>
      ))}
    </div>
  );
}

export default function SuccessBoard() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const isVisibleRef = useRef(true);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let frameId;

    // Pause offscreen videos automatically for smooth 60fps scrolling
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        const videos = sectionRef.current?.querySelectorAll("video");
        videos?.forEach((v) => {
          if (entry.isIntersecting) {
            v.play().catch(() => {});
          } else {
            v.pause();
            v.muted = true;
          }
        });
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Subtle GPU-accelerated 2-axis parallax pan on desktop
    const animate = () => {
      const canvas = canvasRef.current;
      if (canvas && isVisibleRef.current) {
        currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.07;
        currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.07;

        canvas.style.transform = `translate3d(${currentRef.current.x.toFixed(2)}px, ${currentRef.current.y.toFixed(2)}px, 0)`;
      }
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, []);

  const handleMouseMove = (e) => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    targetRef.current.x = -nx * 70;
    targetRef.current.y = -ny * 45;
  };

  const handleMouseLeave = () => {
    targetRef.current.x = 0;
    targetRef.current.y = 0;
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-x-auto lg:overflow-hidden bg-[#100B0B]"
    >
      {/* Slightly oversized canvas (-3% inset) so 2-axis parallax never exposes black borders */}
      <div
        ref={canvasRef}
        className="
          relative
          h-[1180px] sm:h-[1320px] lg:h-[1440px]
          min-w-[1280px] w-[106%] -ml-[3%]
          bg-[#100B0B]
          will-change-transform
        "
      >
        {/* Smaller Square Red Grid Lines */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(230, 57, 34, 0.38) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(230, 57, 34, 0.38) 1px, transparent 1px)
            `,
            backgroundSize: "8.333% 145px",
          }}
        />

        {/* Subtle warm center ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,57,34,0.12),transparent_72%)]" />

        {/* Video & Brand Logo Tiles */}
        {successBoardItems.map((item) => {
          if (item.type === "brand") {
            return <BrandItem key={item.id} item={item} />;
          }

          if (item.type === "creator" || item.type === "campaign") {
            return <VideoTile key={item.id} item={item} isVisible />;
          }

          return null;
        })}

        {/* Brand Red Stats */}
        {successBoardStats.map((stat) => (
          <BoardStat key={stat.id} stat={stat} />
        ))}
      </div>
    </section>
  );
}