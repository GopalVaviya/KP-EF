import { useEffect, useRef, useState } from "react";

interface Tab {
  id: string;
  label: string;
}

const tabs: Tab[] = [
  { id: "tab-es6", label: "Home" },
  { id: "tab-flexbox", label: "About us" },
  { id: "tab-react", label: "Our Procduct" },
  { id: "tab-angular", label: "Services" },
  { id: "tab-other", label: "Contact Us" },
];

export default function HeroSection() {
  const [currentTab, setCurrentTab] = useState<string | null>(tabs[0].id);
  const sliderRef = useRef<HTMLSpanElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const TAB_HEIGHT = 70;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - TAB_HEIGHT,
        behavior: "smooth",
      });
    }
  };

  const updateSlider = (el: HTMLElement | null) => {
    if (el && sliderRef.current) {
      sliderRef.current.style.width = `${el.offsetWidth}px`;
      sliderRef.current.style.left = `${el.offsetLeft}px`;
    }
  };

  const handleScroll = () => {
    const scrollY = window.scrollY;
    const container = containerRef.current;
    const offset = (container?.offsetTop || 0) + (container?.offsetHeight || 0) - TAB_HEIGHT;

    if (scrollY > offset) {
      container?.classList.add("et-hero-tabs-container--top");
    } else {
      container?.classList.remove("et-hero-tabs-container--top");
    }

    for (const tab of tabs) {
      const section = document.getElementById(tab.id);
      if (section) {
        const offsetTop = section.offsetTop - TAB_HEIGHT;
        const offsetBottom = offsetTop + section.offsetHeight;
        if (scrollY >= offsetTop && scrollY < offsetBottom) {
          if (tab.id !== currentTab) {
            setCurrentTab(tab.id);
            const linkEl = document.querySelector<HTMLAnchorElement>(`a[href="#${tab.id}"]`);
            updateSlider(linkEl);
          }
          break;
        }
      }
    }
  };

  // Set slider on mount and window resize
  useEffect(() => {
    const linkEl = document.querySelector<HTMLAnchorElement>(`a[href="#${currentTab}"]`);
    updateSlider(linkEl);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", () => updateSlider(linkEl));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", () => updateSlider(linkEl));
    };
  }, [currentTab]);

  return (
    <section className="et-hero-tabs bg-gray-50 py-4 px-2 md:px-8">
      <h1 className="text-2xl md:text-3xl font-bold tracking-widest text-center mb-1 md:mb-2">STICKY SLIDER NAV</h1>
      <h3 className="text-base md:text-lg opacity-60 tracking-wide text-center mb-4 md:mb-6">
        Sliding content with sticky tab nav
      </h3>
      <div
        ref={containerRef}
        className="et-hero-tabs-container fixed top-0 left-0 w-full bg-white shadow-md flex justify-around items-center h-[70px] z-50"
      >
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={`et-hero-tab flex-1 text-center text-sm md:text-base font-medium cursor-pointer transition-colors duration-300
              ${currentTab === tab.id ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(tab.id);
            }}
          >
            {tab.label}
          </a>
        ))}
        <span
          ref={sliderRef}
          className="et-hero-tab-slider absolute bottom-0 h-1 bg-blue-600 transition-all duration-300"
          style={{ willChange: "left, width" }}
        />
      </div>
    </section>
  );
}
