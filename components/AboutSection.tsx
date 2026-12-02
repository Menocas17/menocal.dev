'use client';
import Image from 'next/image';
import { useSectionInView } from '@/Context/sectionActiveContex';
import data from '@/data/portfolio.json';

export default function About() {
  const ref = useSectionInView('about');
  const edu = data.education;
  return (
    <section id='about' ref={ref} className='section'>
      <div className='shell'>
        <div className='sec-head'>
          <h2>About</h2>
        </div>

        <div className='grid gap-12 lg:grid-cols-12'>
          <div className='lg:col-span-3'>
            <div className='shot w-40 sm:w-48 lg:w-full lg:max-w-[240px]'>
              <Image
                src='/photo2.jpeg'
                alt='Portrait of Rodolfo Menocal'
                width={480}
                height={480}
                sizes='240px'
                className='aspect-square object-cover'
              />
            </div>
          </div>

          <div className='flex max-w-[66ch] flex-col gap-5 text-[18px] leading-[1.65] text-[var(--muted)] lg:col-span-5'>
            <p className='text-[1.3rem] leading-[1.5] font-medium text-[var(--ink)]'>
              I started out repairing computers as a kid. Taking things apart to see how they work is still how I approach software.
            </p>
            <p>
              From hardware I moved to the line between hardware and software, and from there to designing web applications. I like
              breaking a problem down until the data model is obvious, then building up through the backend to the interface.
            </p>
            <p>
              Today I write Ruby on Rails for a financial ERP at AG Software, and I lead FSY Management, which ran the operations of a
              conference for about 700 people. I&apos;m looking for a full-stack Rails, React or Next.js role on a product team.
            </p>
          </div>

          <div className='flex flex-col gap-6 lg:col-span-4'>
            <div className='entity'>
              <div className='entity-head'>
                <span className='name'>education</span>
                <span className='count'>1 row</span>
              </div>
              <div className='px-4 py-4'>
                <p className='font-semibold text-[var(--ink)]'>{edu.title}</p>
                <p className='mt-1 text-[15px] text-[var(--muted)]'>{edu.institution}</p>
                <p className='mono mt-1 text-[13px] text-[var(--faint)]'>{edu.time}</p>
                <a href={edu.link} target='_blank' rel='noopener noreferrer' className='link mt-3 inline-flex items-center gap-1.5 text-[14px]'>
                  Verify the degree
                  <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M7 17 17 7M8 7h9v9' /></svg>
                </a>
              </div>
            </div>
            <div className='entity'>
              <dl className='kv'>
                <div>
                  <dt>based</dt>
                  <dd>
                    {data.person.location} · {data.person.timezone}
                  </dd>
                </div>
                <div>
                  <dt>works</dt>
                  <dd>Remote, across US time zones</dd>
                </div>
                <div>
                  <dt>speaks</dt>
                  <dd>English, Spanish</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
