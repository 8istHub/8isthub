
import SideRays from '@/components/ui/SideRays';

export default function PageBackground({ children }) {
  return (
    <div className="relative isolate overflow-hidden bg-[#050505]">

      {/* Side Rays Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <SideRays
          rayColor1="#ff6b00"
          rayColor2="#e63922"
          origin="top-right"
          speed={1.5}
          intensity={1.1}
          spread={1.5}
          density={2.5}
          followMouse={true}
          blend={0.4}
          sharpness={0.7}
          tilt={0}
          falloff={2.8}
          glow={0.8}
          saturation={0.9}
          dust={0.015}
          mouseInfluence={0.25}
          intro={true}
          lightMode={false}
          opacity={0.8}
        />
      </div>

      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}
