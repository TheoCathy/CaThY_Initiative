import SectionHeader from "../components/ui/SectionHeader";
import { Button } from "../components/ui/Button";
import { BRAND } from "../data/brand";
import { PARTNER_WAYS } from "../data/partners";
import Accordion from "../components/ui/Accordion";

export default function PartnersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-left">
      <SectionHeader
        eyebrow="Schools & partners"
        title="For schools and partners"
        subtitle="Bring the Catch Them Young (CaThY) initiative to your students."
        align="left"
      />

      <p className="text-lg text-white/85 mb-8 leading-relaxed">
        {BRAND.aim}
      </p>

      <a href={`mailto:${BRAND.email}`} className="inline-block mb-6">
        <Button variant="secondary">Email {BRAND.email}</Button>
      </a>

      <ul className="space-y-4 mb-12" role="list">
        {PARTNER_WAYS.map((way) => {
          const Icon = way.icon;
          return (
            <li
              key={way.title}
              className="rounded-3xl border-2 border-cathy-border bg-cathy-panel/80 p-6"
            >
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-cathy-secondary flex items-center justify-center border border-white/10 shrink-0">
                  <Icon className="w-6 h-6 text-cathy-aqua" aria-hidden />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{way.title}</h2>
                  <p className="text-white/75 mt-2">{way.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Accordion
        heading="Questions grown-ups ask"
        items={[
          {
            title: "Do you collect children's data?",
            body: "No. Games use avatars only. Nothing is sent to our servers. Progress stays in the browser tab until it is closed.",
          },
          {
            title: "What ages is this for?",
            body: "Mainly 8–15. We use Explorers and Creators labels on games for fun — we never ask children to type their age.",
          },
          {
            title: "Who runs CaThY?",
            body: `${BRAND.founder}. Contact ${BRAND.email} to plan workshops or outreach.`,
          },
        ]}
      />
    </div>
  );
}