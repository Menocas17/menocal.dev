'use client';
import { useState } from 'react';
import { useSectionInView } from '@/Context/sectionActiveContex';
import FileIcon from '@/components/icons/FileIcon';
import data from '@/data/portfolio.json';

export default function Footer() {
  const ref = useSectionInView('contact');
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(data.person.email);
      setCopied('done');
    } catch {
      setCopied('failed');
    }
    window.setTimeout(() => setCopied('idle'), 2200);
  };

  return (
    <footer id='contact' ref={ref} className='section'>
      <div className='shell pb-10'>
        <div className='entity'>
          <div className='entity-head'>
            <span className='name'>contact</span>
            <span className='count'>open to work</span>
          </div>
          <div className='grid gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:items-end'>
            <div className='lg:col-span-7'>
              <h2 className='text-[clamp(2.2rem,5.2vw,4rem)] leading-[1] font-semibold tracking-[-0.035em]'>
                Hiring a Rails or
                <br />
                Next.js developer?
              </h2>
              <p className='mt-6 max-w-[46ch] text-[18px] leading-[1.6] text-[var(--muted)]'>
                I&apos;m here. Open to full-stack and frontend roles, working remotely across US time zones.
              </p>
            </div>
            <div className='flex flex-col gap-5 lg:col-span-5'>
              <div className='flex flex-wrap items-center gap-2'>
                <a href={`mailto:${data.person.email}`} className='mono link text-[clamp(1rem,1.8vw,1.125rem)] break-all'>
                  {data.person.email}
                </a>
                <button type='button' onClick={copy} className='btn btn-sm' aria-live='polite'>
                  {copied === 'done' ? 'Copied' : copied === 'failed' ? 'Select and copy' : 'Copy'}
                </button>
              </div>
              <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
                <a href={data.person.resume} target='_blank' rel='noopener noreferrer' className='btn btn-primary'>
                  <FileIcon className='size-4' /> Download résumé
                </a>
                <a href={data.person.linkedin} target='_blank' rel='noopener noreferrer' className='link text-[15px]'>
                  LinkedIn
                </a>
                <a href={data.person.github} target='_blank' rel='noopener noreferrer' className='link text-[15px]'>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className='mono mt-8 text-[12px] text-[var(--faint)]'>© {new Date().getFullYear()} Rodolfo Menocal</p>
      </div>
    </footer>
  );
}
