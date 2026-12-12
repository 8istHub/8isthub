import { cn } from '@/utils/cn';

export default function Marquee({ items, className }) {
  const row = (key) => (
    <ul key={key} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={key === 'b'}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span>{item}</span>
          <span className="text-accent">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn('flex overflow-hidden', className)}>
      <div className="flex w-max animate-marquee">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
