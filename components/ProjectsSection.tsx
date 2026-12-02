'use client';
import Image from 'next/image';
import { useSectionInView } from '@/Context/sectionActiveContex';
import GitHubIcon from '@/components/icons/GithubIcon';
import data from '@/data/portfolio.json';

function Arrow() {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
      <path d='M7 17 17 7M8 7h9v9' />
    </svg>
  );
}

function Fsy() {
  const f = data.fsy;
  return (
    <article aria-labelledby='fsy-title'>
      <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2'>
        <h3 id='fsy-title' className='text-[clamp(1.9rem,3.6vw,2.75rem)] leading-none font-semibold tracking-[-0.03em]'>
          {f.name}
        </h3>
        <p className='mono text-[13px] text-[var(--faint)]'>
          <span className='mr-2 inline-block size-2 rounded-full bg-[var(--ok)] align-middle' aria-hidden='true' />
          in production · 2026
        </p>
      </div>

      <div className='mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12'>
        <figure className='relative lg:col-span-7'>
          <div className='shot'>
            <Image
              src={f.images.desktop.src}
              width={f.images.desktop.w}
              height={f.images.desktop.h}
              alt={f.images.desktop.alt}
              sizes='(min-width: 1024px) 680px, 100vw'
              priority
            />
          </div>
          <div className='shot absolute right-[-4px] bottom-[-28px] w-[24%] min-w-[96px] sm:right-[-12px]'>
            <Image
              src={f.images.mobile.src}
              width={f.images.mobile.w}
              height={f.images.mobile.h}
              alt={f.images.mobile.alt}
              sizes='200px'
            />
          </div>
        </figure>

        <div className='flex min-w-0 flex-col gap-7 lg:col-span-5'>
          <p className='text-[18px] leading-[1.6] text-[var(--muted)]'>{f.summary}</p>
          <div className='entity'>
            <div className='entity-head'>
              <span className='name'>fsy_management</span>
              <span className='count'>{f.fields.length} fields</span>
            </div>
            <dl className='kv'>
              {f.fields.map((x) => (
                <div key={x.k}>
                  <dt>{x.k}</dt>
                  <dd>{x.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className='flex flex-col gap-2'>
            <a href={f.production} target='_blank' rel='noopener noreferrer' className='link inline-flex items-center gap-1.5 self-start text-[16px]'>
              fsynicaragua.com <Arrow />
            </a>
            <p className='text-[13px] leading-[1.5] text-[var(--faint)]'>{f.note}</p>
          </div>
        </div>
      </div>

      <div className='mt-20 grid gap-10 lg:grid-cols-12 lg:gap-12'>
        <div className='lg:col-span-4'>
          <h4 className='text-[1.45rem] leading-tight font-semibold tracking-[-0.02em]'>What changed for the staff</h4>
          <p className='mt-3 text-[15px] leading-[1.6] text-[var(--muted)]'>
            Measured against how the same tasks were done before the app, during preparation for the 2026 conference.
          </p>
        </div>
        <div className='entity lg:col-span-8'>
          <ul className='m-0 list-none p-0 sm:hidden'>
            {f.outcomes.map((o, i) => (
              <li key={o.task} className={`px-4 py-4 ${i > 0 ? 'border-t border-[var(--line)]' : ''}`}>
                <p className='text-[15px] font-medium'>{o.task}</p>
                <p className='mt-2 flex flex-wrap items-baseline gap-x-2 text-[14px]'>
                  <span className='text-[var(--faint)] line-through'>{o.before}</span>
                  <svg width='14' height='10' viewBox='0 0 14 10' fill='none' stroke='var(--faint)' strokeWidth='1.4' aria-label='became'>
                    <path d='M0 5h10M7 1.5 10.5 5 7 8.5' />
                  </svg>
                  <span className='mono font-semibold'>{o.after}</span>
                </p>
              </li>
            ))}
          </ul>
          <table className='outcomes hidden sm:table'>
            <thead>
              <tr>
                <th scope='col'>task</th>
                <th scope='col'>before</th>
                <th scope='col'>with the app</th>
              </tr>
            </thead>
            <tbody>
              {f.outcomes.map((o) => (
                <tr key={o.task}>
                  <td>{o.task}</td>
                  <td className='before'>{o.before}</td>
                  <td className='after'>{o.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className='mt-20 grid gap-10 lg:grid-cols-12 lg:gap-12'>
        <div className='lg:col-span-4'>
          <h4 className='text-[1.45rem] leading-tight font-semibold tracking-[-0.02em]'>What I designed</h4>
          <p className='mt-3 text-[15px] leading-[1.6] text-[var(--muted)]'>
            The hard part was the architecture: turning a conference&apos;s rules into a system 121 staff members rely on during the week.
          </p>
          <div className='entity mt-7'>
            <div className='entity-head'>
              <span className='name'>fsy_codebase</span>
              <span className='count'>{f.scale.length} rows</span>
            </div>
            <dl className='kv'>
              {f.scale.map((s) => (
                <div key={s.k}>
                  <dt>{s.k}</dt>
                  <dd className='mono'>{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className='grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8'>
          {f.architecture.map((a) => (
            <div key={a.title} className='border-t border-[var(--line)] pt-5'>
              <h5 className='text-[16px] font-semibold'>{a.title}</h5>
              <p className='mt-2 text-[15px] leading-[1.6] text-[var(--muted)]'>{a.text}</p>
            </div>
          ))}
          <div className='flex flex-wrap gap-2 sm:col-span-2'>
            {f.stack.map((s) => (
              <span key={s} className='chip'>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className='mt-16 grid gap-6 sm:grid-cols-2'>
        {f.images.gallery.map((g) => (
          <figure key={g.src} className='m-0'>
            <div className='shot'>
              <Image src={g.src} width={g.w} height={g.h} alt={g.alt} sizes='(min-width: 640px) 50vw, 100vw' />
            </div>
            <figcaption className='mono mt-3 text-[12px] text-[var(--faint)]'>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

function FitShare() {
  const p = data.fitshare;
  return (
    <article aria-labelledby='fitshare-title' className='grid items-center gap-10 border-t border-[var(--line)] pt-16 lg:grid-cols-12 lg:gap-12'>
      <div className='shot lg:col-span-6'>
        <Image src={p.image.src} width={p.image.w} height={p.image.h} alt={p.image.alt} sizes='(min-width: 1024px) 580px, 100vw' />
      </div>
      <div className='flex min-w-0 flex-col gap-6 lg:col-span-6'>
        <h3 id='fitshare-title' className='text-[clamp(1.7rem,3vw,2.25rem)] leading-none font-semibold tracking-[-0.03em]'>
          {p.name}
        </h3>
        <p className='text-[18px] leading-[1.6] text-[var(--muted)]'>{p.summary}</p>
        <div className='flex flex-wrap gap-2'>
          {p.stack.map((s) => (
            <span key={s} className='chip'>
              {s}
            </span>
          ))}
        </div>
        <div className='flex flex-wrap gap-3'>
          <a href={p.link} target='_blank' rel='noopener noreferrer' className='btn'>
            Live app <Arrow />
          </a>
          <a href={p.github} target='_blank' rel='noopener noreferrer' className='btn'>
            <GitHubIcon className='size-4' /> Source
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useSectionInView('work');
  return (
    <section id='work' ref={ref} className='section pt-14 lg:pt-16'>
      <div className='shell'>
        <div className='sec-head'>
          <h2>Work</h2>
        </div>
        <div className='flex flex-col gap-24'>
          <Fsy />
          <FitShare />
        </div>
      </div>
    </section>
  );
}
