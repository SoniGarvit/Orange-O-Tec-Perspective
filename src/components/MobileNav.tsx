import { useState } from "react";
import {
  Menu,
  X,
  House,
  MessageSquareMore,
  Lightbulb,
  Route,
  Briefcase,
  Send,
} from "lucide-react";

import { navigationItems } from "../data/navigation";

const navIcons = {
  hero: House,
  questions: MessageSquareMore,
  thinking: Lightbulb,
  approach: Route,
  experience: Briefcase,
  closing: Send,
};

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white lg:hidden">
        <div className="flex items-center justify-between px-6 py-4">
          <p className="font-medium text-orange-500">
            Orange O Tec
          </p>

          <button onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden">
          <div className="flex h-full flex-col justify-center px-8">
            <nav className="space-y-8">
              {navigationItems.map((item) => {
                const Icon =
                  navIcons[
                    item.id as keyof typeof navIcons
                  ];

                return (
                  <button
                    key={item.id}
                    onClick={() =>
                      handleClick(item.id)
                    }
                    className="flex items-center gap-4 text-left text-2xl"
                  >
                    <Icon size={22} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}