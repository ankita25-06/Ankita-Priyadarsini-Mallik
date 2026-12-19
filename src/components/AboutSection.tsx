import { ABOUT_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#E8DCE9] dark:border-[#3F1A58] py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Section Heading */}
          <div className="lg:col-span-4">
            <p className="font-serif italic text-lg text-[#7B337E] dark:text-[#C4AECF]">
              01. About Me
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              A thoughtful approach to the web.
            </h2>
          </div>

          {/* Right Column: Bio + Key Details */}
          <div className="lg:col-span-8">
            <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#420D4B] dark:text-[#F5D5E0]">
              {ABOUT_DATA.heading}
            </p>

            <div className="mt-5 space-y-4 max-w-[68ch] text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
              {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Hairline Key Info Grid */}
            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 border-t border-[#E8DCE9] dark:border-[#3F1A58] pt-8">
              {ABOUT_DATA.details.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold tracking-wide text-[#645075] dark:text-[#C4AECF]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-medium text-[#210635] dark:text-[#F5D5E0] break-words">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
