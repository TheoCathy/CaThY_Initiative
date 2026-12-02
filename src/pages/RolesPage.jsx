import { Button } from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import RoleCard from "../components/ui/RoleCard";
import RoleArt from "../components/ui/RoleArt";
import { CAREER_ROLES } from "../data/careerRoles";
import Accordion from "../components/ui/Accordion";
import { ROLES } from "../data/roles";

export default function RolesPage() {
  return (
    <div className="w-full max-w-[88rem] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-14 sm:py-16 lg:py-20">
      <SectionHeader
        title="Meet the tech people"
        subtitle="Tap a card for a fun fact on the back — then try that role in Career Sprint!"
      />

      <ul className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-12 2xl:gap-16 mb-14 list-none">
        {CAREER_ROLES.map((role) => (
          <li
            key={role.id}
            className="flex flex-col items-stretch gap-8 rounded-3xl border-2 border-cathy-border bg-cathy-panel/30 p-6 sm:p-8 lg:p-10"
          >
            <RoleArt role={role} size="featured" layout="stacked" />
            <div className="w-full">
              <RoleCard role={role} variant="featured" className="w-full" />
            </div>
          </li>
        ))}
      </ul>

      <div className="text-center mb-14 px-4">
        <Button to="/play/avatar">Play Career Sprint</Button>
      </div>

      <div className="px-2 sm:px-4">
        <Accordion
          heading="More about each game role (for teachers)"
          items={ROLES.map((r) => ({
            title: `${r.codename} — ${r.job}`,
            body: r.info.does,
          }))}
        />
      </div>
    </div>
  );
}