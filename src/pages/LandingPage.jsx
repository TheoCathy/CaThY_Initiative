import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Gamepad2, Sparkles, Users, Compass } from "lucide-react";
import { BRAND } from "../data/brand";
import { CAREER_ROLES } from "../data/careerRoles";
import BadgePill from "../components/ui/BadgePill";
import { Button } from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";
import ActivityCard from "../components/ui/ActivityCard";
import RoleCard from "../components/ui/RoleCard";
import SiteImage from "../components/SiteImage";
import HeroCoding from "../components/illustrations/HeroCoding";
import Mascot from "../components/illustrations/Mascot";
import { fadeUp, floatLoop } from "../animations/variants";
import { PARTNER_WAYS } from "../data/partners";

export default function LandingPage() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const blobY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);

  return (
    <div className="relative overflow-hidden">
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute top-24 right-4 w-32 h-32 rounded-full bg-cathy-pink/30 blur-2xl"
        aria-hidden
      />
      <motion.div
        animate={floatLoop(reduce)}
        className="pointer-events-none absolute top-40 left-6 text-3xl"
        aria-hidden
      >
        ⭐
      </motion.div>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp(reduce)}
            className="text-left"
          >
            <BadgePill track="purple" className="mb-4">
              Catch Them Young (CaThY) initiative
            </BadgePill>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
              Tech careers are <span className="text-gradient">for you</span>
            </h1>
            <p className="text-xl text-white/90 mb-4 leading-relaxed max-w-lg">
              {BRAND.aim}
            </p>
            <p className="text-lg text-cathy-violet-light font-mono mb-8">
              Pick an avatar. Play a mission. Meet real jobs.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Button to="/play/avatar">Play</Button>
              <Button to="/games" variant="secondary">
                Explore
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp(reduce)}
            className="relative"
          >
            <div className="rounded-3xl border-2 border-cathy-violet/40 overflow-hidden sticker bg-cathy-panel">
              <SiteImage
                name="home-hero-girl-coding.webp"
                alt="Young people starting a tech adventure together"
                Illustration={HeroCoding}
                className="w-full aspect-[4/3] object-cover"
                width={800}
                height={600}
                lazy={false}
              />
            </div>
            <div className="absolute -bottom-4 -left-4">
              <Mascot className="w-20 h-20" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-cathy-panel/80 py-16 border-y-2 border-cathy-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title="What you can do"
            subtitle="Three big ways to jump in — no sign-up needed."
          />
          <div className="grid md:grid-cols-3 gap-5">
            <ActivityCard icon={Gamepad2} title="Play Career Sprint" color="cathy-pink">
              Fix a hacked school app. One role. One puzzle. Unlock your Player Card.
            </ActivityCard>
            <ActivityCard icon={Users} title="Meet the roles" color="cathy-violet">
              Flip cards to learn what app designers, cyber detectives and more actually do.
            </ActivityCard>
            <ActivityCard icon={Sparkles} title="Try something new" color="cathy-aqua">
              Free tips on Scratch, CyberFirst and more — ask a grown-up before clicking links.
            </ActivityCard>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title="Meet the tech people"
          subtitle="Tap a card to flip — fun fact on the back!"
          wave
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAREER_ROLES.map((role) => (
            <RoleCard key={role.id} role={role} />
          ))}
        </div>
        <p className="text-center mt-8">
          <Link
            to="/roles"
            className="text-cathy-aqua font-bold text-lg underline focus-visible:outline focus-visible:outline-2"
          >
            See all roles →
          </Link>
        </p>
      </section>

      <section className="bg-cathy-surface py-16 border-t-2 border-cathy-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            eyebrow="For schools and partners"
            title="Let's work together"
            subtitle="Calm, clear ways to bring CaThY to your community."
            align="left"
          />
          <div className="grid sm:grid-cols-2 gap-4">
            {PARTNER_WAYS.map((way) => {
              const Icon = way.icon;
              return (
                <div
                  key={way.title}
                  className="rounded-3xl border-2 border-white/10 bg-cathy-panel p-5 text-left"
                >
                  <Icon className="w-8 h-8 text-cathy-primary mb-2" aria-hidden />
                  <h3 className="text-lg font-bold text-white">{way.title}</h3>
                  <p className="text-white/80 mt-1">{way.short}</p>
                </div>
              );
            })}
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp(reduce)}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button to="/partners" variant="outline">
              For schools &amp; partners
            </Button>
            <Button href={`mailto:${BRAND.email}`} variant="ghost">
              Email us
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-12 text-center px-4">
        <p className="text-2xl font-black text-white mb-2">{BRAND.tagline}</p>
        <p className="text-white/60 font-mono text-sm flex items-center justify-center gap-2">
          <Compass className="w-4 h-4" aria-hidden />
          {BRAND.founder}
        </p>
      </section>
    </div>
  );
}