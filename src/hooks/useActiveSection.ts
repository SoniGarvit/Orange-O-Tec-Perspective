import { useEffect, useState } from "react";

const SECTION_IDS = [
  "hero",
  "questions",
  "thinking",
  "approach",
  "experience",
  "closing",
];

export default function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition =
        window.scrollY + window.innerHeight * 0.35;

      let currentSection = "hero";

      SECTION_IDS.forEach((id) => {
        const element =
          document.getElementById(id);

        if (!element) return;

        if (element.offsetTop <= scrollPosition) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return activeSection;
}