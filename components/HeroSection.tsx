'use client';
import { useEffect, useState } from 'react';
import { useSectionInView } from '@/Context/sectionActiveContex';
import MailIcon from '@/components/icons/MailIcon';
import FileIcon from '@/components/icons/FileIcon';
import data from '@/data/portfolio.json';

type Target = 'experience' | 'work' | 'stack';

type Row = { k: string; v: string; pk?: boolean; ok?: boolean };

type Entity = {
  target: Target;
  name: string;
  rows: Row[];
  x: number;
  y: number;
  w: number;
};

type Relation = { target: Target; d: string; len: number; end: [number, number]; card: [number, number]; label: string };

type Layout = {
  viewBox: string;
  dev: { x: number; y: number; w: number };
  entities: Entity[];
  relations: Relation[];
};

const HEAD = 32;
const ROW = 28;

const devRows: Row[] = [
  { k: 'name', v: data.person.name, pk: true },
  { k: 'role', v: 'Full-stack developer' },
  { k: 'stack', v: 'Rails · React · Next.js' },
  { k: 'based', v: `${data.person.location} · ${data.person.timezone}` },
  { k: 'status', v: 'open to work', ok: true },
];

const experienceRows: Row[] = [
  { k: 'AG Software', v: '2026 → now' },
  { k: 'FSY Management', v: 'Tech lead' },
];
const projectRows: Row[] = [
  { k: 'FSY Management', v: 'Rails 8 · live' },
  { k: 'FitShare', v: 'Next.js' },
];
const stackRows: Row[] = [
  { k: 'backend', v: 'Rails · PostgreSQL' },
  { k: 'frontend', v: 'React · Next.js' },
];

const wide: Layout = {
  viewBox: '0 0 664 476',
  dev: { x: 12, y: 160, w: 292 },
  entities: [
    { target: 'experience', name: 'experience', rows: experienceRows, x: 400, y: 20, w: 256 },
    { target: 'work', name: 'projects', rows: projectRows, x: 400, y: 214, w: 256 },
    { target: 'stack', name: 'stack', rows: stackRows, x: 400, y: 372, w: 256 },
  ],
  relations: [
    { target: 'experience', d: 'M304 234 H348 V64 H400', len: 266, end: [400, 64], card: [356, 58], label: '1..n' },
    { target: 'work', d: 'M304 262 H400', len: 96, end: [400, 262], card: [356, 256], label: '1..n' },
    { target: 'stack', d: 'M304 290 H348 V416 H400', len: 222, end: [400, 416], card: [356, 410], label: 'n..n' },
  ],
};

const narrow: Layout = {
  viewBox: '0 0 360 560',
  dev: { x: 8, y: 8, w: 344 },
  entities: [
    { target: 'experience', name: 'experience', rows: experienceRows, x: 64, y: 216, w: 288 },
    { target: 'work', name: 'projects', rows: projectRows, x: 64, y: 336, w: 288 },
    { target: 'stack', name: 'stack', rows: stackRows, x: 64, y: 456, w: 288 },
  ],
  relations: [
    { target: 'experience', d: 'M32 180 V262 H64', len: 114, end: [64, 262], card: [38, 254], label: '1..n' },
    { target: 'work', d: 'M32 180 V382 H64', len: 234, end: [64, 382], card: [38, 374], label: '1..n' },
    { target: 'stack', d: 'M32 180 V502 H64', len: 354, end: [64, 502], card: [38, 494], label: 'n..n' },
  ],
};

function Table({
  x,
  y,
  w,
  name,
  count,
  rows,
  keyWidth,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  count: string;
  rows: Row[];
  keyWidth?: number;
}) {
  const h = HEAD + rows.length * ROW;
  return (
    <>
      <rect className='t-body' x={x} y={y} width={w} height={h} rx='4' />
      <path
        className='t-head'
        d={`M${x} ${y + HEAD} V${y + 4} a4 4 0 0 1 4 -4 H${x + w - 4} a4 4 0 0 1 4 4 V${y + HEAD} Z`}
      />
      <text className='t-name' x={x + 14} y={y + 21}>
        {name}
      </text>
      <text className='t-count' x={x + w - 14} y={y + 21} textAnchor='end'>
        {count}
      </text>
      {rows.map((r, i) => {
        const top = y + HEAD + i * ROW;
        const base = top + 18.5;
        return (
          <g className='row' key={r.k} style={{ '--i': i } as React.CSSProperties}>
            {i > 0 && <line className='sep' x1={x} x2={x + w} y1={top} y2={top} />}
            {keyWidth ? (
              <>
                {r.pk && (
                  <text className='pk' x={x + 14} y={base}>
                    PK
                  </text>
                )}
                <text className='k' x={x + 38} y={base}>
                  {r.k}
                </text>
                {r.ok && <circle className='dot-ok' cx={x + keyWidth + 4} cy={base - 4} r='3.5' />}
                <text className='v' x={x + keyWidth + (r.ok ? 13 : 0)} y={base}>
                  {r.v}
                </text>
              </>
            ) : (
              <>
                <text className='v' x={x + 14} y={base}>
                  {r.k}
                </text>
                <text className='k' x={x + w - 14} y={base} textAnchor='end'>
                  {r.v}
                </text>
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

function Schema({
  layout,
  lit,
  setLit,
  className,
}: {
  layout: Layout;
  lit: Target | null;
  setLit: (t: Target | null) => void;
  className: string;
}) {
  const { dev } = layout;
  return (
    <div className={`schema ${className}`} data-lit={lit ?? undefined}>
      <svg viewBox={layout.viewBox} role='group' aria-label='Schema of my profile: a developer record joined to experience, projects and stack'>
        {layout.relations.map((r, i) => (
          <g
            key={r.target}
            className={`r-${r.target}`}
            onMouseEnter={() => setLit(r.target)}
            onMouseLeave={() => setLit(null)}
            aria-hidden='true'
          >
            <path className='hit' d={r.d} />
            <path className='rel' d={r.d} style={{ '--len': r.len, '--i': i } as React.CSSProperties} />
            <path
              className='rel rel-end'
              d={`M${r.end[0]} ${r.end[1] - 8} L${r.end[0] - 12} ${r.end[1]} L${r.end[0]} ${r.end[1] + 8}`}
              style={{ '--len': 30, '--i': i } as React.CSSProperties}
            />
          </g>
        ))}

        <g className='dev'>
          <Table
            x={dev.x}
            y={dev.y}
            w={dev.w}
            name='developer'
            count='1 row'
            rows={devRows}
            keyWidth={92}
          />
        </g>

        {layout.entities.map((e, i) => {
          const h = HEAD + e.rows.length * ROW;
          return (
            <a
              key={e.target}
              href={`#${e.target}`}
              className={`entity-link joined e-${e.target}`}
              style={{ '--i': i } as React.CSSProperties}
              onMouseEnter={() => setLit(e.target)}
              onMouseLeave={() => setLit(null)}
              onFocus={() => setLit(e.target)}
              onBlur={() => setLit(null)}
              aria-label={`Go to ${e.target === 'work' ? 'projects' : e.target}`}
            >
              <Table
                x={e.x}
                y={e.y}
                w={e.w}
                name={e.name}
                count={`${e.rows.length} rows`}
                rows={e.rows}
              />
              <text className='go' x={e.x + e.w} y={e.y + h + 17} textAnchor='end'>
                view {e.name}
              </text>
            </a>
          );
        })}
      </svg>
    </div>
  );
}

export default function Hero() {
  const ref = useSectionInView('hero');
  const [lit, setLit] = useState<Target | null>(null);
  const [settled, setSettled] = useState(false);

  // once the entrance finishes, rest with the path to the flagship project lit
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setSettled(true), reduce ? 0 : 2700);
    return () => window.clearTimeout(t);
  }, []);
  const shown: Target | null = lit ?? (settled ? 'work' : null);

  return (
    <section id='hero' ref={ref} className='scroll-mt-16'>
      <div className='shell grid items-center gap-x-10 gap-y-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-12 lg:pt-24 lg:pb-10'>
        <div className='hero-copy lg:col-span-5'>
          <h1 className='text-[clamp(3.1rem,8vw,5.6rem)] leading-[0.92] font-extrabold tracking-[-0.04em]'>
            Rodolfo
            <br />
            Menocal
          </h1>
          <p className='mt-7 max-w-[34ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.5] text-[var(--muted)]'>
            Full-stack developer. I build web apps from the{' '}
            <span className='font-semibold text-[var(--ink)]'>database</span> to the{' '}
            <span className='font-semibold text-[var(--ink)]'>interface</span> with Ruby on Rails
            and React / Next.js.
          </p>
          <div className='mt-9 flex flex-wrap items-center gap-3'>
            <a href={`mailto:${data.person.email}`} className='btn btn-primary'>
              <MailIcon className='size-4' />
              Get in touch
            </a>
            <a href={data.person.resume} className='btn' target='_blank' rel='noopener noreferrer'>
              <FileIcon className='size-4' />
              Résumé
            </a>
          </div>
          <p className='mono mt-8 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-[var(--faint)]'>
            <span>
              {data.person.location} · {data.person.timezone} · {data.person.languages}
            </span>
            <span className='flex gap-3'>
              <a href={data.person.linkedin} target='_blank' rel='noopener noreferrer' className='link font-normal'>
                LinkedIn
              </a>
              <a href={data.person.github} target='_blank' rel='noopener noreferrer' className='link font-normal'>
                GitHub
              </a>
            </span>
          </p>
        </div>

        <div className='lg:col-span-7'>
          <Schema layout={wide} lit={shown} setLit={setLit} className='hidden sm:block' />
          <Schema layout={narrow} lit={shown} setLit={setLit} className='sm:hidden' />
        </div>
      </div>
    </section>
  );
}
