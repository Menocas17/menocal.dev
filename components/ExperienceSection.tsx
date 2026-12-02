'use client';
import { useSectionInView } from '@/Context/sectionActiveContex';
import data from '@/data/portfolio.json';

export default function Experience() {
  const ref = useSectionInView('experience');
  return (
    <section id='experience' ref={ref} className='section'>
      <div className='shell'>
        <div className='sec-head'>
          <h2>Experience</h2>
        </div>

        <div className='entity'>
          <div className='entity-head'>
            <span className='name'>experience</span>
            <span className='count'>{data.experience.length} rows</span>
          </div>
        <ol className='m-0 list-none p-0'>
          {data.experience.map((job, i) => (
            <li
              key={job.id}
              className={`grid gap-x-10 gap-y-4 px-5 py-8 sm:px-8 md:grid-cols-12 ${i > 0 ? 'border-t border-[var(--line)]' : ''}`}
            >
              <div className='mono flex flex-row flex-wrap gap-x-4 gap-y-1 text-[13px] md:col-span-3 md:flex-col'>
                <span className='font-semibold text-[var(--ink)]'>{job.time}</span>
                <span className='text-[var(--faint)]'>{job.place}</span>
              </div>
              <div className='min-w-0 md:col-span-9'>
                <h3 className='text-[1.5rem] leading-tight font-semibold tracking-[-0.02em]'>{job.org}</h3>
                <p className='mt-1 text-[16px] font-medium text-[var(--muted)]'>{job.title}</p>
                {job.id === 'fsy' && (
                  <a href='#work' className='mono mt-2 inline-flex items-center gap-2 text-[12px] text-[var(--faint)] hover:text-[var(--accent)]'>
                    <span className='font-semibold text-[var(--accent)]'>FK</span> projects.fsy_management
                  </a>
                )}
                <p className='mt-4 max-w-[68ch] text-[16px] leading-[1.6] text-[var(--muted)]'>{job.summary}</p>
                <ul className='mt-5 flex max-w-[68ch] list-none flex-col gap-3 p-0'>
                  {job.points.map((pt) => (
                    <li key={pt} className='grid grid-cols-[14px_1fr] gap-3 text-[15px] leading-[1.6]'>
                      <svg className='mt-2' width='14' height='10' viewBox='0 0 14 10' fill='none' stroke='var(--faint)' strokeWidth='1.4' aria-hidden='true'>
                        <path d='M0 5h10M7 1.5 10.5 5 7 8.5' />
                      </svg>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
