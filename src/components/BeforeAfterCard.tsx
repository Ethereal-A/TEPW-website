const jobs = [
  {
    name: 'Driveway',
    before: '/images/driveway-before.webp',
    after: '/images/driveway-after.webp',
  },
  {
    name: 'Front walkway in Sealy, TX',
    before: '/images/walkway-before-800.webp',
    after: '/images/walkway-after-800.webp',
  },
];

export function BeforeAfterCard() {
  return (
    <section id="results" className="bg-white rounded-[2rem] p-8 lg:p-10 shadow-sm border border-gray-100 scroll-mt-4">
      <h2 className="font-display text-sm font-bold text-brand-navy uppercase tracking-[0.2em] mb-8">
        Real Transformations
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {jobs.map((job) => (
          <figure key={job.name}>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {(['before', 'after'] as const).map((stage) => (
                <div key={stage} className="relative aspect-[3/4] sm:aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden">
                  <img
                    src={job[stage]}
                    alt={`${job.name} ${stage} pressure washing`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 text-white px-3 py-1 text-xs font-bold rounded uppercase tracking-wider ${stage === 'before' ? 'bg-brand-navy' : 'bg-brand-red'}`}
                  >
                    {stage}
                  </span>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-sm font-bold text-brand-navy">{job.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
