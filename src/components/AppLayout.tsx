import type { ReactNode } from "react";
import type { ScreenName } from "../types";
import { BottomNav } from "./BottomNav";

export function AppLayout({
  children,
  currentScreen,
  onNavigate,
}: {
  children: ReactNode;
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-4 pb-24 pt-5 text-white">
      <div className="flex-1">{children}</div>
      <BottomNav currentScreen={currentScreen} onNavigate={onNavigate} />
    </main>
  );
}
