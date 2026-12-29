import { Fragment } from 'react';
import Copy from './Copy';
import PageLink from './PageLink';

// Breadcrumb, H1 and lead of an inner page, with an optional image beside or behind the text.
export default function PageHero({ page, trail, current, figure, background, onNavigate }) {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#0e0e0e] text-white overflow-hidden">
      {background}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className={`${figure ? 'lg:col-span-7' : 'lg:col-span-9'} space-y-6 min-w-0`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest text-amber-300 uppercase">
            {trail.map((t) => (
              <Fragment key={t.page}>
                <PageLink page={t.page} onNavigate={onNavigate} className="inline-block py-3 -my-3 hover:underline">{t.name}</PageLink>
                <span aria-hidden="true">/</span>
              </Fragment>
            ))}
            <span className="text-white font-bold" aria-current="page">{current}</span>
          </nav>
          <h1 className="text-[clamp(1.75rem,7.5vw,2.5rem)] sm:text-5xl xl:text-6xl font-extrabold font-syne tracking-tight leading-tight text-balance">{page.h1}</h1>
          <Copy html={page.introHtml} onNavigate={onNavigate} className="copy-lead max-w-3xl" />
        </div>
        {figure && <div className="lg:col-span-5 min-w-0">{figure}</div>}
      </div>
    </section>
  );
}
