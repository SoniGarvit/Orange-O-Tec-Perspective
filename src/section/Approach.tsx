import Container from "../components/Container";
import { approach } from "../data/content";
import {
  Users,
  ClipboardCheck,
  PencilRuler,
  Code2,
  BarChart3,
} from "lucide-react";

const icons = [
  Users,
  ClipboardCheck,
  PencilRuler,
  Code2,
  BarChart3,
];

export default function Approach() {
  return (
    <Container>
      <section
        id="approach"
        className="scroll-mt-24 py-24"
      >
        <h2 className="mb-4 text-3xl font-semibold">
          How I'd Explore These Questions
        </h2>

        <p className="mb-12 max-w-2xl text-zinc-500">
          I don't like jumping straight into solutions.
          I'd rather understand the situation first.
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {approach.map((item, index) => {
            const Icon = icons[index];

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                  <Icon size={18} />
                </div>

                <h3 className="mb-3 font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-6 text-zinc-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </Container>
  );
}