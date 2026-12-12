import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { LEADERSHIP_PROFILES } from "@/lib/content/institution";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "Management & Governance — SASMIRA",
  description:
    "Official leadership, Governing Council members, Editorial Board, Scientific Staff, and Administrative leadership of SASMIRA.",
};

const COUNCIL_MEMBERS = [
  { name: "Shri Mihir R. Mehta", role: "President" },
  { name: "Smt. Smita A. Yeole", role: "Vice President" },
  { name: "Shri Sunil S. Mehta", role: "Council Member" },
  { name: "Shri D.V. Radia", role: "Council Member" },
  { name: "Shri V.I. Bachkaniwala", role: "Council Member" },
  { name: "Shri B.S. Parekh", role: "Council Member" },
  { name: "Shri Gokul K. Mehta", role: "Council Member" },
  { name: "Shri Bharat T. Gandhi", role: "Council Member" },
  { name: "Shri S.S. Khetan", role: "Council Member" },
];

export default function ManagementPage() {
  const mgmt = getExtractedPage("management");
  const editorial = getExtractedPage("editorial-baord-members");
  const whosWho = getExtractedPage("whos-who");
  const scientific = getExtractedPage("list-of-scientific-staff");
  const admin = getExtractedPage("administrative-staff");

  const mgmtParas = splitIntoParagraphs(mgmt.text, 3).slice(0, 6);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Governance & Leadership"
          titleLines={[
            "The minds behind",
            <em key="em" className="italic font-normal">
              the institution.
            </em>,
          ]}
          subtitle="Guided by experienced industrialists, textile scientists, and government-aligned leadership since 1950."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Management" }]}
          surface="charcoal"
          tornVariant="a"
        />

        {/* Senior Leadership Portraits */}
        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
              {LEADERSHIP_PROFILES.map((leader, idx) => (
                <RevealBlock key={leader.id} delay={idx * 0.08} yOffset={20}>
                  <article className="bg-[#F4EFE2] p-3 pb-5 editorial-print-shadow-light">
                    <div className="aspect-[4/4.3] overflow-hidden bg-[#DDD5C1]">
                      <img
                        src={leader.image}
                        alt={`${leader.name}, ${leader.designation}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="pt-4 px-1">
                      <h2 className="font-serif text-[24px] leading-tight text-[var(--text-dark)]">
                        {leader.name}
                      </h2>
                      <p className="mt-1 text-[13px] text-[var(--text-muted)] font-medium">
                        {leader.designation}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>

            {/* Official Leadership Messages */}
            <div className="mt-16 pt-12 border-t border-[var(--line-dark)] grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Leadership Perspective
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)] mt-3">
                  Official <em className="italic font-normal">Messages</em>
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4 editorial-body text-[var(--text-muted)]">
                {mgmtParas.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Governing Council & Editorial Board */}
        <section
          id="council"
          className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-20 border-t border-[var(--line-dark)]"
        >
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-6">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Governing Body
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)] mt-2 mb-6">
                  Council <em className="italic font-normal">Members</em>
                </h2>
                <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
                  {COUNCIL_MEMBERS.map((m) => (
                    <li
                      key={m.name}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <span className="font-serif text-[21px] text-[var(--text-dark)]">
                        {m.name}
                      </span>
                      <span className="text-[12.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {m.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div id="editorial-board" className="lg:col-span-6 space-y-6">
                <div>
                  <span className="editorial-eyebrow text-[var(--text-muted)]">
                    MMTI Journal Governance
                  </span>
                  <h2 className="editorial-h3 text-[var(--text-dark)] mt-2">
                    Editorial <em className="italic font-normal">Board</em>
                  </h2>
                  <p className="mt-4 editorial-body text-[var(--text-muted)]">
                    {editorial.text}
                  </p>
                </div>

                <div id="whos-who" className="pt-6 border-t border-[var(--line-dark)]">
                  <span className="editorial-eyebrow text-[var(--text-muted)]">
                    Directory
                  </span>
                  <h3 className="font-serif text-[26px] text-[var(--text-dark)] mt-1">
                    Who&rsquo;s Who
                  </h3>
                  <p className="mt-3 editorial-body text-[var(--text-muted)]">
                    {whosWho.text}
                  </p>
                </div>
              </div>
            </div>

            {/* Scientific & Administrative Staff */}
            <div
              id="scientific-staff"
              className="mt-16 pt-12 border-t border-[var(--line-dark)] grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              <div className="lg:col-span-6">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Research Wing
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)] mt-2">
                  Scientific <em className="italic font-normal">Staff</em>
                </h2>
                <p className="mt-4 editorial-body text-[var(--text-muted)]">
                  {scientific.text}
                </p>
              </div>
              <div id="administrative-staff" className="lg:col-span-6">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Operations &amp; Governance
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)] mt-2">
                  Administrative <em className="italic font-normal">Staff</em>
                </h2>
                <p className="mt-4 editorial-body text-[var(--text-muted)]">
                  {admin.text}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
