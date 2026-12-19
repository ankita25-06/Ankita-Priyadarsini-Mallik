import { ArrowUpRight } from 'lucide-react';
import { CODING_PROFILES, EXPERIENCE_ITEMS, SKILL_GROUPS } from '../data/portfolioData';

export function SkillsExperienceSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[#E8DCE9] dark:border-[#3F1A58] bg-[#F7F1F8]/65 dark:bg-[#1B042D]/70 py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif italic text-lg text-[#7B337E] dark:text-[#C4AECF]">
              02. Skills & Experience
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              Languages, tools, and applied AI.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#645075] dark:text-[#C4AECF]">
            Combining full-stack engineering, AI workflows, and daily problem solving.
          </p>
        </div>

        {/* 3-Column Clean Skills Grid (no pill soup, quiet typographic lists) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E6D6E8] dark:border-[#4F2168] bg-white/85 dark:bg-[#2A0942] p-6 sm:p-7"
            >
              <div>
                <p className="font-serif italic text-base text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                  {group.index}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#210635] dark:text-[#F5D5E0]">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                  {group.description}
                </p>
              </div>

              <p className="mt-6 border-t border-[#EDE2EE] dark:border-[#421C5C] pt-4 text-sm font-medium leading-relaxed text-[#420D4B] dark:text-[#F5D5E0]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Competitive Coding Profiles: LeetCode & Codeforces */}
        <div className="mt-14 pt-12 border-t border-[#E6D6E8] dark:border-[#3F1A58]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              Problem Solving Profiles
            </h3>
            <p className="text-xs font-medium text-[#645075] dark:text-[#C4AECF]">
              LeetCode · Codeforces
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CODING_PROFILES.map((profile) => (
              <a
                key={profile.id}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#E6D6E8] dark:border-[#4F2168] bg-white/85 dark:bg-[#2A0942] p-6 transition-colors hover:border-[#7B337E] dark:hover:border-[#F5D5E0]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B337E] dark:focus-visible:ring-[#F5D5E0]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#6667AB] dark:text-[#9C9DE0]">
                      {profile.handle}
                    </p>
                    <h4 className="mt-1 font-display text-xl font-bold text-[#210635] dark:text-[#F5D5E0] group-hover:text-[#7B337E] dark:group-hover:text-white transition-colors">
                      {profile.platform}
                    </h4>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#6667AB] dark:text-[#C4AECF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                  {profile.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Experience List */}
        <div className="mt-14 pt-12 border-t border-[#E6D6E8] dark:border-[#3F1A58]">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
            Experience
          </h3>

          <div className="mt-6 divide-y divide-[#E6D6E8] dark:divide-[#3F1A58]">
            {EXPERIENCE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8 md:items-baseline"
              >
                <div className="md:col-span-3 text-sm font-semibold text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                  <span>{item.period}</span>
                  <p className="mt-1 text-xs font-medium text-[#645075] dark:text-[#C4AECF]">
                    {item.location}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="font-display text-xl font-bold text-[#210635] dark:text-[#F5D5E0]">
                      {item.role}
                    </h4>
                    <span className="text-sm font-medium text-[#7B337E] dark:text-[#C4AECF]">
                      {item.organization}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[65ch] text-sm sm:text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#645075] dark:text-[#C4AECF]">
                    {item.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
