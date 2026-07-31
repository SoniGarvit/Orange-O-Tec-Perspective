import Container from "../components/Container";
import {
  MonitorSmartphone,
  Headphones,
  ChartColumn,
} from "lucide-react";

const experience = [
  {
    icon: MonitorSmartphone,
    title: "React Developer Intern",
    description:
      "Built responsive interfaces, worked with APIs, and learned how small decisions can make a product easier to use.",
  },
  {
    icon: Headphones,
    title: "Customer Support Experience",
    description:
      "Spent time helping users solve problems. That taught me that understanding the problem matters just as much as fixing it.",
  },
  {
    icon: ChartColumn,
    title: "Social Media & Data Analysis",
    description:
      "Worked with data and communication. Learned how to turn information into something useful and actionable.",
  },
];

export default function Experience() {
  return (
    <Container>
      <section
        id="experience"
        className="scroll-mt-24 py-24"
      >
        <h2 className="mb-4 text-3xl font-semibold">
          Where My Experience Connects
        </h2>

        <p className="mb-12 max-w-2xl text-zinc-500">
          Different roles taught me different things,
          but they all shaped the way I approach problems.
        </p>

        <div className="grid gap-6 lg:grid-cols-3">
          {experience.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-200 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-sm"
              >
                <Icon
                  size={28}
                  className="mb-4 text-orange-500"
                />

                <h3 className="mb-4 text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="leading-7 text-zinc-500">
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