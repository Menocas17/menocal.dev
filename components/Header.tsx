'use client';
import data from '@/data/portfolio.json';
import ThemeSelector from '@/components/ThemeSelector';
import { useActiveSection } from '@/Context/sectionActiveContex';

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSection();

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const elem = document.getElementById(id);
    if (!elem) return;
    e.preventDefault();
    elem.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
    setTimeOfLastClick(Date.now());
    window.history.pushState(null, '', `#${id}`);
  };

  return (
    <header className='sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-sm'>
      <div className='shell flex h-16 items-center justify-between gap-6'>
        <a
          href='#hero'
          onClick={(e) => go(e, 'hero')}
          className='text-[15px] font-semibold tracking-tight text-[var(--ink)]'
        >
          Rodolfo Menocal
        </a>

        <nav aria-label='Main' className='flex items-center gap-1 sm:gap-2'>
          <ul className='hidden items-center gap-1 md:flex'>
            {data.navbar.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex h-11 items-center px-3 text-[14px] font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <ThemeSelector />
        </nav>
      </div>
      <nav aria-label='Sections' className='border-t border-[var(--line)] md:hidden'>
        <ul className='shell flex items-center justify-between gap-1 overflow-x-auto'>
          {data.navbar.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex h-11 items-center px-1 text-[13px] font-medium whitespace-nowrap ${
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
