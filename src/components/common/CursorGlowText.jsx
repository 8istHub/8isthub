import { useRef } from "react";
import "./CursorGlowText.css";

/**
 * Cursor-following spotlight gradient clipped to the text.
 *
 * Props:
 * - text: text to display
 * - className: optional class for sizing/typography
 * - glowColor: center glow color
 * - secondaryColor: outer glow color
 * - outlineColor: default text outline
 * - intensity: 0 to 1, controls glow opacity
 */
export default function CursorGlowText({
  text,
  className = "",
  glowColor = "#f47a42",
  secondaryColor = "#a94326",
  outlineColor = "#292929",
  intensity = 1,
}) {
  const textRef = useRef(null);

  const updatePointer = (event) => {
    const element = textRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    element.style.setProperty("--glow-x", `${x}%`);
    element.style.setProperty("--glow-y", `${y}%`);
  };

  const resetPointer = () => {
    const element = textRef.current;
    if (!element) return;
    element.style.setProperty("--glow-x", "50%");
    element.style.setProperty("--glow-y", "50%");
  };

  return (
    <span
      ref={textRef}
      className={`cursor-glow-text ${className}`}
      data-text={text}
      onPointerMove={updatePointer}
      onPointerLeave={resetPointer}
      style={{
        "--glow-color": glowColor,
        "--glow-secondary": secondaryColor,
        "--outline-color": outlineColor,
        "--glow-intensity": intensity,
      }}
    >
      {text}
    </span>
  );
}
