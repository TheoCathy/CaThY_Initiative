import AvatarBadge from "./AvatarBadge";
import Accordion from "./ui/Accordion";

export default function PlayerCard({ role, avatarId }) {
  const Icon = role.icon;

  return (
    <div className="rounded-3xl overflow-hidden border-2 border-cathy-violet/40 bg-cathy-panel sticker">
      <div className="px-6 py-5 flex items-center gap-4 bg-cathy-secondary">
        <div className="relative">
          <AvatarBadge avatarId={avatarId} size="lg" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-lg flex items-center justify-center bg-cathy-primary border-2 border-cathy-pink">
            <Icon className="w-4 h-4 text-white" aria-hidden />
          </div>
        </div>
        <div>
          <p className="text-xs font-mono tracking-widest text-cathy-yellow uppercase">
            Player Card Unlocked
          </p>
          <p className="text-xl font-black text-white">{role.codename}</p>
          <p className="text-base text-white/70">{role.job}</p>
        </div>
      </div>
      <div className="p-6 space-y-4 text-left">
        <p className="text-lg text-white/90 leading-relaxed">{role.info.does}</p>
        <p className="text-base text-cathy-aqua font-bold">
          Try next: {role.info.next}
        </p>
        <p className="text-sm text-white/50">
          Ask a grown-up before visiting new websites.
        </p>
        <Accordion
          heading="More details (for grown-ups)"
          items={[
            { title: "GCSE foundations", body: role.info.gcse },
            { title: "Path in", body: role.info.path },
            {
              title: "Pay (UK guide)",
              body: `Starting: ${role.info.pay[0]}. Experienced: ${role.info.pay[1]}.`,
            },
            { title: "Demand", body: role.info.demand },
          ]}
        />
      </div>
    </div>
  );
}