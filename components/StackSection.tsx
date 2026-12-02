'use client';
import { useSectionInView } from '@/Context/sectionActiveContex';
import data from '@/data/portfolio.json';

export default function Stack() {
  const ref = useSectionInView('stack');
  return (
    <section id='stack' ref={ref} className='section'>
      <div className='shell'>
        <div className='sec-head'>
          <h2>Stack</h2>
        </div>

        <div className='grid gap-10 lg:grid-cols-12 lg:gap-12'>
          <div className='entity lg:col-span-7'>
            <div className='entity-head'>
              <span className='name'>stack</span>
              <span className='count'>{data.stack.length} layers</span>
            </div>
            <dl className='kv'>
              {data.stack.map((row) => (
                <div key={row.layer}>
                  <dt className='self-center'>{row.layer}</dt>
                  <dd className='flex flex-wrap gap-x-4 gap-y-1'>
                    {row.items.map((it) => (
                      <span key={it}>{it}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className='flex flex-col gap-5 lg:col-span-5'>
            <h3 className='text-[1.45rem] leading-tight font-semibold tracking-[-0.02em]'>How I work with AI</h3>
            <p className='text-[16px] leading-[1.65] text-[var(--muted)]'>
              I build with coding agents every day: Claude Code, and the Pi agent running Qwen models. The agent writes a lot of the code.
              My job is the part it can&apos;t do alone: designing the system, deciding what gets built and in what order, setting the bar
              for tests and security, and reading every change before it ships.
            </p>
            <p className='text-[16px] leading-[1.65] text-[var(--muted)]'>
              FSY Management was built this way. The data model, the authorization rules and the CI gate that blocks a deploy are my decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
