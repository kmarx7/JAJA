import type { ScreenName } from "../types";

const tabs: { screen: ScreenName; label: string; icon: string }[] = [
  { screen: "home", label: "홈", icon: "⌂" },
  { screen: "routine", label: "루틴", icon: "✓" },
  { screen: "morning", label: "아침기억", icon: "☼" },
  { screen: "settings", label: "설정", icon: "⚙" },
];

export function BottomNav({
  currentScreen,
  onNavigate,
}: {
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
}) {
  return (
    <nav className="fixed bottom-4 left-1/2 z-20 grid w-[calc(100%-2rem)] max-w-[398px] -translate-x-1/2 grid-cols-4 rounded-[28px] border border-white/10 bg-night-900/92 p-2 shadow-soft backdrop-blur">
      {tabs.map((tab) => {
        const active = currentScreen === tab.screen;
        return (
          <button
            key={tab.screen}
            type="button"
            onClick={() => onNavigate(tab.screen)}
            className={`rounded-2xl px-2 py-2.5 text-xs font-semibold transition ${
              active ? "bg-white/12 text-mint" : "text-white/50"
            }`}
          >
            <span className="block text-base leading-5">{tab.icon}</span>
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
