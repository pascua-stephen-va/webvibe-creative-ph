import { FAQ_ITEMS } from '../data/studioContent';
import { SectionEyebrow } from './SectionEyebrow';
import { Accordion } from './ui/accordion';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 sm:scroll-mt-28 border-t border-[var(--border)] bg-[var(--surface)]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionEyebrow number="5" label="Common questions" />
            <h2 className="mt-5 text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.035em] text-[var(--ink)] [text-wrap:balance]">
              Clear answers before we kick off.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[0.975rem] leading-[1.68] text-[var(--muted)]">
              Everything you should know about project timelines, fixed-scope pricing, ownership, and working asynchronously across time zones.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center text-[0.9rem] font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--accent-hover)] rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Have a specific question? Send a quick brief ↓
            </a>
          </div>

          <div className="lg:col-span-7">
            <Accordion items={FAQ_ITEMS} defaultOpenId={FAQ_ITEMS[0]?.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
