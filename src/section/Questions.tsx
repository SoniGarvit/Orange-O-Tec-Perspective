import Container from "../components/Container";
import {
  Workflow,
  Headset,
  Settings2,
  BarChart3,
} from "lucide-react";

const questions = [
  {
    icon: Workflow,
    text: "How does information move between different teams?",
  },
  {
    icon: Headset,
    text: "How are customer issues tracked and resolved?",
  },
  {
    icon: Settings2,
    text: "Where does most manual work happen?",
  },
  {
    icon: BarChart3,
    text: "What data drives important decisions?",
  },
];

export default function Questions() {
  return (
    <Container>
      <section
        id="questions"
        className="scroll-mt-24 py-24"
      >
        <h2 className="mb-10 text-3xl font-semibold">
          Questions That Came To Mind
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {questions.map((question) => {
            const Icon = question.icon;

            return (
              <div
                key={question.text}
                className="group rounded-3xl border border-zinc-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-sm"
              >
                <Icon
                  size={24}
                  className="mb-4 text-orange-500"
                />

                <p className="text-lg leading-7">
                  {question.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </Container>
  );
}