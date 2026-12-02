import { Link } from "react-router-dom";
import { FcBusinessman, FcPrivacy, FcReading, FcDiploma1 } from "react-icons/fc";
import SectionHeader from "../components/ui/SectionHeader";
import StepList from "../components/ui/StepList";
import Accordion from "../components/ui/Accordion";
import { Button } from "../components/ui/Button";
import PlayProgress from "../components/ui/PlayProgress";

const QUICK_STEPS = [
  { text: "Pick a colourful avatar — no name needed.", icon: FcBusinessman },
  { text: "Choose one tech role for this mission.", icon: FcReading },
  { text: "Solve the puzzle in the play area.", icon: FcDiploma1 },
  { text: "Unlock your Player Card!", icon: FcPrivacy },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-left">
      <SectionHeader title="How it works" subtitle="Four steps. About ten minutes. All offline-friendly." align="left" />

      <PlayProgress step={1} total={4} />

      <StepList steps={QUICK_STEPS} />

      <p className="text-center text-lg text-white/70 mt-8 mb-8">
        Want the game? <Link to="/games" className="text-cathy-aqua font-bold underline">Visit the games hub</Link>
      </p>

      <div className="mb-10">
        <Button to="/play/avatar">Play now</Button>
      </div>

      <Accordion
        heading="For parents & teachers — full details"
        items={[
          {
            title: "One player at a time",
            body: "Each run follows one avatar through one role. Starting a new avatar clears the previous session in this browser tab.",
          },
          {
            title: "Your privacy",
            body: "We never ask for name, email, age or school. Progress uses session storage only and is not sent to a server.",
          },
          {
            title: "The story",
            body: "On GCSE results day the school app is hacked. Each role fixes a different piece of the problem — logs, design, data, security or communications.",
          },
          {
            title: "After the mission",
            body: "The Player Card shares GCSE ideas, paths in, UK pay ranges, demand and a free 'try next' link. Ask a grown-up before visiting external sites.",
          },
        ]}
      />
    </div>
  );
}