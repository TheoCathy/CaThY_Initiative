import SiteImage from "../components/SiteImage";
import HeroCoding from "../components/illustrations/HeroCoding";
import SectionHeader from "../components/ui/SectionHeader";
import Mascot from "../components/illustrations/Mascot";
import { BRAND } from "../data/brand";
import { Button } from "../components/ui/Button";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-left">
      <div className="flex flex-col sm:flex-row gap-8 items-center mb-10">
        <Mascot className="w-28 h-28 shrink-0" />
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-sm font-bold border-2 border-cathy-violet/50 bg-cathy-violet/20 text-cathy-violet-light">
            {BRAND.initiative}
          </span>
          <h1 className="text-4xl font-black text-white mt-2">About CaThY</h1>
        </div>
      </div>

      <p className="text-xl text-white/90 mb-6 leading-relaxed">{BRAND.aim}</p>

      <div className="rounded-3xl overflow-hidden border-2 border-cathy-border mb-8 sticker">
        <SiteImage
          name="home-hero-friends.webp"
          alt="Friends walking together, supporting each other in tech"
          Illustration={HeroCoding}
          className="w-full aspect-video object-cover"
          width={800}
          height={450}
        />
      </div>

      <SectionHeader
        title="Our story"
        subtitle="Warm, early, hands-on — before anyone says tech isn't for girls."
        align="left"
      />

      <ul className="space-y-4 text-lg text-white/85 mb-8 list-disc pl-6">
        <li>Games and missions that feel like play, not homework.</li>
        <li>Role models and careers explained in plain English.</li>
        <li>Privacy-first: avatars, not accounts.</li>
      </ul>

      <p className="text-lg font-mono text-cathy-violet-light mb-2">{BRAND.founder}</p>
      <p className="text-2xl font-black text-white mb-6">{BRAND.tagline}</p>

      <Button href={`mailto:${BRAND.email}`}>Say hello</Button>
    </div>
  );
}