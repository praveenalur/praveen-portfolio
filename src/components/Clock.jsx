import { useEffect, useState } from 'react';

const pt = (deg, len) => [
  100 + len * Math.sin((deg * Math.PI) / 180),
  100 - len * Math.cos((deg * Math.PI) / 180),
];

export default function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
      .formatToParts(now)
      .map((x) => [x.type, x.value])
  );
  const h = +p.hour, m = +p.minute, s = +p.second;
  const hands = [
    { len: 48, deg: ((h % 12) + m / 60) * 30, w: 5, c: '#ffffff' },
    { len: 68, deg: (m + s / 60) * 6, w: 3, c: '#ffffff' },
    { len: 76, deg: s * 6, w: 1.5, c: '#1ef56a' },
  ];

  return (
    <div className="flex flex-col items-center" role="img" aria-label={`Local time ${p.hour}:${p.minute} IST`}>
      <svg viewBox="0 0 200 200" className="h-44 w-44" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="none" stroke="#24272d" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => {
          const [x1, y1] = pt(i * 30, 84);
          const [x2, y2] = pt(i * 30, 92);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5a5e67" strokeWidth="2" />;
        })}
        {hands.map((hd, i) => {
          const [x, y] = pt(hd.deg, hd.len);
          return <line key={i} x1="100" y1="100" x2={x} y2={y} stroke={hd.c} strokeWidth={hd.w} strokeLinecap="round" />;
        })}
        <circle cx="100" cy="100" r="4" fill="#1ef56a" />
      </svg>
      <p className="mt-4 text-sm text-muted">Local time</p>
      <p className="mt-1 text-3xl font-bold tabular-nums">
        {p.hour}:{p.minute}
        <span className="ml-2 text-sm font-medium text-muted">IST</span>
      </p>
      <p className="mt-1 text-sm text-muted">Hubballi, India · GMT+5:30</p>
    </div>
  );
}
