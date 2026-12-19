import { INTERNSHIP_ITEMS } from '../data/portfolioData';

export function InternshipSection() {
  return (
    <section
      id="internship"
      className="scroll-mt-20 border-t border-[#E8DCE9] dark:border-[#3F1A58] bg-[#F7F1F8]/65 dark:bg-[#1B042D]/70 py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Header Column */}
          <div className="lg:col-span-4">
            <p className="font-serif italic text-lg text-[#7B337E] dark:text-[#C4AECF]">
              04. Internship
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              Learning inside real teams.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#645075] dark:text-[#C4AECF]">
              Practical roles where I contributed to live interfaces, design consistency, and collaborative reviews.
            </p>
          </div>

          {/* Right Entries Column */}
          <div className="lg:col-span-8 divide-y divide-[#E6D6E8] dark:divide-[#3F1A58]">
            {INTERNSHIP_ITEMS.map((item) => (
              <article key={item.id} className="first:pt-0 py-8 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                  <span>{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>

                <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-2xl font-bold text-[#210635] dark:text-[#F5D5E0]">
                    {item.role}
                  </h3>
                  <span className="text-sm font-semibold text-[#7B337E] dark:text-[#C4AECF]">
                    {item.company}
                  </span>
                </div>

                <p className="mt-3 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#420D4B] dark:text-[#F5D5E0]/90">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B337E] dark:bg-[#F5D5E0]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                {item.clients.length > 0 && (
                  <div className="mt-6 border-t border-[#E6D6E8] dark:border-[#3F1A58] pt-4">
                    <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                      Production Client Sites
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#210635] dark:text-[#F5D5E0]">
                      {item.clients.join(' · ')}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
