
import { Link } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      aria-label="8ist Hub home"
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      <img
        src="/Horizontal_wordmark.png"
        alt="8ist Hub"
        className="h-[96px] md:h-16 w-auto max-w-none object-contain"
      />
    </Link>
  );
}
