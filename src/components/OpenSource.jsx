import { useEffect, useRef, useState } from 'react';
import { contributions } from '../data/portfolioData';

const ContributionCard = ({ contribution, index }) => (
  <article data-aos="fade-up" data-aos-delay={String((index % 3) * 100)}
    className="group relative z-10 flex flex-col rounded-2xl border border-white/10 bg-[#111111] p-6 transition-all duration-500 hover:border-red-500/40 hover:shadow-[0_15px_40px_rgba(255,42,42,0.08)]">
    <div className="mb-4 flex items-baseline gap-3">
      <span className="font-serif text-3xl font-black italic text-white/20">{String(index + 1).padStart(2, '0')}</span>
      <h3 className="text-xl font-black tracking-tight text-white">{contribution.name}</h3>
    </div>
    <p className="mb-5 text-sm font-medium leading-relaxed text-white/65">
      {contribution.description}
    </p>
    <div className="mb-5 flex flex-wrap gap-2">
      {contribution.tags.map(tag => (
        <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-white/70">{tag}</span>
      ))}
    </div>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
      <span className={`rounded-full px-3 py-1 text-xs font-bold ${contribution.status === 'Merged' ? 'bg-green-500/15 text-green-300' : contribution.status === 'Open' ? 'bg-red-500/15 text-red-300' : 'bg-red-500/15 text-red-300'}`}>
        {contribution.status}
      </span>
      <a href={contribution.prUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-red-400 underline underline-offset-4 hover:text-white">
          PR #{contribution.prNumber} ↗
      </a>
    </div>
  </article>
);

const ContributionTimeline = () => {
  const gridRef = useRef(null);
  const [linePath, setLinePath] = useState('');

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const updateLine = () => {
      const cards = Array.from(grid.querySelectorAll(':scope > article'));
      const segments = [];
      for (let i = 1; i < cards.length; i += 1) {
        const previous = cards[i - 1];
        const current = cards[i];
        const left = previous.offsetLeft;
        const top = previous.offsetTop;

        if (top === current.offsetTop) {
          const y = top + previous.offsetHeight / 2;
          segments.push(`M ${left + previous.offsetWidth} ${y} L ${current.offsetLeft} ${y}`);
        } else {
          const startX = left + previous.offsetWidth / 2;
          const startY = top + previous.offsetHeight;
          const endX = current.offsetLeft + current.offsetWidth / 2;
          const endY = current.offsetTop;
          const gapY = (startY + endY) / 2;
          segments.push(`M ${startX} ${startY} V ${gapY} H ${endX} V ${endY}`);
        }
      }
      setLinePath(segments.join(' '));
    };

    const observer = new ResizeObserver(updateLine);
    observer.observe(grid);
    grid.querySelectorAll(':scope > article').forEach(card => observer.observe(card));
    updateLine();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={gridRef} className="relative isolate grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
        <path d={linePath} stroke="#ff2a2a" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {contributions.map((contribution, index) => <ContributionCard key={contribution.prUrl || contribution.name} contribution={contribution} index={index} />)}
    </div>
  );
};

const OpenSource = () => (
  <section id="open-source" className="scroll-mt-20 w-full bg-[#0a0a0a] px-6 pb-28 pt-24 md:px-12">
    <div className="mx-auto max-w-6xl">
      <header data-aos="fade-up" className="mb-14">
        <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/5 px-5 py-1.5 text-sm font-bold text-white/60">Community</span>
        <h2 className="mb-4 text-4xl font-black tracking-tight text-white md:text-5xl">Open Source Contributions</h2>
        <p className="max-w-2xl text-base font-medium leading-relaxed text-white/60 md:text-lg">Building in public, contributing to open source, and learning from the developer community.</p>
      </header>
      <ContributionTimeline />
      <div className="mt-12 flex justify-center" data-aos="fade-up">
        <a href="https://github.com/Arjun2066" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-8 py-3.5 text-base font-bold text-white transition-all duration-300 hover:bg-white hover:text-black">
          Explore My GitHub ↗
        </a>
      </div>
    </div>
  </section>
);

export default OpenSource;
