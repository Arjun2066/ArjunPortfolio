import React from 'react';
import { certificates } from '../data/portfolioData';

const CertificateCard = ({ cert, index }) => (
  <article data-aos="fade-up" data-aos-delay={String((index % 3) * 100)}
    className="flex flex-col rounded-2xl border border-white/20 bg-black/15 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.15)]">
    <span className={`mb-4 self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${cert.status === 'Completed' ? 'bg-white text-black' : 'border border-white/40 text-white'}`}>
      {cert.status}
    </span>
    <h3 className="mb-1 text-xl font-black leading-tight text-white">{cert.name}</h3>
    <p className="mb-5 text-xs font-bold uppercase tracking-wider text-white/75">
      {cert.issuer}
      {cert.courseId ? ` · ${cert.courseId}` : ''}
    </p>
    <div className="mb-5 flex flex-wrap gap-2">
      {cert.skills.map(skill => <span key={skill} className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold text-white">{skill}</span>)}
    </div>
    <div className="mt-auto border-t border-white/20 pt-4">
      {cert.credentialUrl ? (
        <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-white underline underline-offset-4">View Credential ↗</a>
      ) : <span className="text-xs font-semibold text-white/70">{cert.status === 'Completed' ? 'Credential link pending' : 'Learning in progress'}</span>}
    </div>
  </article>
);

const Certificates = () => (
  <section id="certifications" className="relative w-full overflow-hidden bg-[#ff2a2a] px-6 pb-28 pt-24 scroll-mt-16 md:px-12">
    <div className="pointer-events-none absolute left-0 top-0 w-full -translate-y-px rotate-180">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-12 w-full fill-white md:h-20" aria-hidden="true">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
      </svg>
    </div>
    <div className="relative mx-auto max-w-6xl">
      <header data-aos="fade-up" className="mb-14 text-center">
        <span className="mb-6 inline-block rounded-full border border-white/40 px-5 py-1.5 text-sm font-bold text-white">Learning</span>
        <h2 className="mb-4 text-4xl font-black tracking-tight text-black md:text-5xl">Certifications &amp; Learning</h2>
        <p className="mx-auto max-w-xl text-base font-semibold leading-relaxed text-white md:text-lg">Continuously learning, building practical skills, and earning credentials.</p>
      </header>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.featured.map((cert, index) => <CertificateCard key={cert.name} cert={cert} index={index} />)}
      </div>
    </div>
  </section>
);

export default Certificates;
