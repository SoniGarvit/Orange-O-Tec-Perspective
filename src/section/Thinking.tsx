import Container from "../components/Container";
import { CircleHelp, Lightbulb, Eye, Sparkles } from "lucide-react";

const thinkingSteps = [
  {
    icon: CircleHelp,
    title: "Question",
    description: "How does information move between different teams?",
  },
  {
    icon: Lightbulb,
    title: "My Assumption",
    description:
      "Multiple teams probably interact with the same customer at different stages.",
  },
  {
    icon: Eye,
    title: "What I'd Want To Learn",
    description: "Where information gets duplicated, delayed, or lost.",
  },
  {
    icon: Sparkles,
    title: "Possible Opportunity",
    description: "Create a clearer view of customer interactions and handoffs.",
  },
];

export default function Thinking() {
  return (
    <Container>
      <section id="thinking" className="scroll-mt-24 py-24">
        <h2 className="mb-4 text-3xl font-semibold">
          One Example Of My Thinking
        </h2>

        <p className="mb-12 max-w-2xl text-zinc-500">
          Here's a simple example of how I usually approach a question when I'm
          trying to understand a business or a process.
        </p>

        <div className="space-y-6">
          {thinkingSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title}>
                <div className="rounded-3xl border border-zinc-200 p-8">
                  <Icon size={20} className="mb-4 text-orange-500" />

                  <p className="mb-3 text-sm font-medium text-orange-500">
                    {step.title}
                  </p>

                  <p className="text-lg leading-7">{step.description}</p>
                </div>

                {index !== thinkingSteps.length - 1 && (
                  <div className="flex justify-center py-4">
                    <div className="h-8 w-px bg-zinc-300" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </Container>
  );
}
