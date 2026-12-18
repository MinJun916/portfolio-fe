import { useEffect, useRef, useState } from 'react';

import type { ReactNode } from 'react';

export default function ReadingLayout({
  sections,
}: {
  sections: { id: string; title: string; body: ReactNode }[];
}) {
  const [current, setCurrent] = useState('');
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!content.current) return;
    // API 응답이 도착해야 주소에 지정한 본문이 생깁니다.
    const nodes = Array.from(content.current.children);
    nodes.find((node) => node.id === window.location.hash.slice(1))?.scrollIntoView();
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const active = atEnd
        ? nodes.at(-1)
        : nodes.findLast((node) => node.getBoundingClientRect().top <= 120);
      setCurrent(active?.id ?? nodes[0]?.id ?? '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [sections.length]);

  if (!sections.length) return null;
  return (
    <div className="grid w-full max-w-6xl items-start gap-10 px-5 py-10 sm:px-8 sm:py-16 lg:grid-cols-[13rem_minmax(0,44rem)] lg:gap-16 lg:py-20">
      <nav
        aria-label="페이지 목차"
        className="no-print flex flex-wrap gap-x-4 border-b border-stone-200 pb-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:flex-col lg:flex-nowrap lg:overflow-auto lg:border-0 lg:pb-0"
      >
        {sections.map(({ id, title }, i) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={current === id ? 'location' : undefined}
            className="flex min-h-11 items-baseline gap-3 py-3 text-sm font-medium text-stone-600 underline-offset-4 hover:text-black hover:underline aria-[current]:font-bold aria-[current]:text-black"
          >
            <span aria-hidden className="text-xs text-stone-500 tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            {title}
          </a>
        ))}
      </nav>
      <div ref={content} className="flex max-w-2xl min-w-0 flex-col gap-14 sm:gap-20">
        {sections.map(({ id, title, body }) => (
          <section key={id} id={id} className="flex scroll-mt-7 flex-col gap-5 sm:gap-7">
            <h2 className="text-foreground text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {body}
          </section>
        ))}
      </div>
    </div>
  );
}
