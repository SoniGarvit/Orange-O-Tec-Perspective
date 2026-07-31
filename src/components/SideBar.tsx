import { navigationItems } from "../data/navigation";
import useActiveSection from "../hooks/useActiveSection";
import {
  House,
  MessageSquareMore,
  Lightbulb,
  Route,
  Briefcase,
  Send,
} from "lucide-react";

const navIcons = {
  hero: House,
  questions: MessageSquareMore,
  thinking: Lightbulb,
  approach: Route,
  experience: Briefcase,
  closing: Send,
};

export default function SideBar() {
  const activeSection = useActiveSection();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <aside className="sticky top-0 hidden h-screen w-60 border-r border-zinc-200 bg-white lg:flex">
      <div className="flex w-full flex-col justify-center px-8">
        <div>
          <p className="mb-12 text-sm font-medium text-orange-500">
            Orange O Tec
          </p>

          <nav className="space-y-6">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              const Icon =
                navIcons[item.id as keyof typeof navIcons];

              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="group flex items-center gap-3 text-left"
                >
                  <div
                    className={`h-px transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-orange-500"
                        : "w-3 bg-zinc-300"
                    }`}
                  />

                  <Icon
                    size={16}
                    className={
                      isActive
                        ? "text-orange-500"
                        : "text-zinc-400"
                    }
                  />

                  <span
                    className={`transition ${
                      isActive
                        ? "font-medium text-orange-500"
                        : "text-zinc-600"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}