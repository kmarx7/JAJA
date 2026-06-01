import { useCallback, useEffect, useMemo, useState } from "react";
import { DEFAULT_APP_STATE, DEFAULT_SETTINGS } from "./constants";
import type { AppState, NightJournal, ScreenName, UserSettings } from "./types";
import { AppLayout } from "./components/AppLayout";
import { HomeScreen } from "./screens/HomeScreen";
import { MockBlockScreen } from "./screens/MockBlockScreen";
import { MorningReport } from "./screens/MorningReport";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { ShutdownRoutine } from "./screens/ShutdownRoutine";
import { SleepTransition } from "./screens/SleepTransition";
import {
  getAppState,
  getLatestJournal,
  getUserSettings,
  resetAllData,
  saveAppState,
  saveUserSettings,
} from "./utils/storage";
import { isSleepWindow } from "./utils/time";

export default function App() {
  const [settings, setSettings] = useState<UserSettings>(() => getUserSettings());
  const [appState, setAppState] = useState<AppState>(() => getAppState());
  const [latestJournal, setLatestJournal] = useState<NightJournal | null>(() => getLatestJournal());

  const refreshJournal = useCallback(() => {
    setLatestJournal(getLatestJournal());
  }, []);

  const persistAppState = useCallback((next: AppState) => {
    setAppState(next);
    saveAppState(next);
  }, []);

  const navigate = useCallback(
    (currentScreen: ScreenName) => {
      persistAppState({ ...appState, currentScreen });
    },
    [appState, persistAppState],
  );

  const changeSettings = (next: UserSettings) => {
    setSettings(next);
    saveUserSettings(next);
  };

  useEffect(() => {
    const checkSleepMode = () => {
      setSettings(getUserSettings());
      const savedState = getAppState();
      const savedSettings = getUserSettings();
      const active = savedSettings.autoSleepModeEnabled && isSleepWindow(savedSettings.bedtime, savedSettings.wakeTime);
      if (savedState.sleepModeActive !== active) {
        const next = { ...savedState, sleepModeActive: active };
        setAppState(next);
        saveAppState(next);
      }
    };

    checkSleepMode();
    const interval = window.setInterval(checkSleepMode, 15000);
    return () => window.clearInterval(interval);
  }, []);

  const screen = useMemo(() => appState.currentScreen || "home", [appState.currentScreen]);

  if (!appState.onboardingCompleted) {
    return (
      <OnboardingScreen
        initialSettings={settings}
        onComplete={(nextSettings) => {
          saveUserSettings(nextSettings);
          setSettings(nextSettings);
          persistAppState({ ...DEFAULT_APP_STATE, onboardingCompleted: true });
        }}
      />
    );
  }

  const reset = () => {
    resetAllData();
    setSettings(DEFAULT_SETTINGS);
    setLatestJournal(null);
    persistAppState(DEFAULT_APP_STATE);
  };

  return (
    <AppLayout currentScreen={screen} onNavigate={navigate}>
      {screen === "home" && (
        <HomeScreen
          settings={settings}
          sleepModeActive={appState.sleepModeActive}
          latestJournal={latestJournal}
          onNavigate={navigate}
        />
      )}
      {screen === "routine" && (
        <ShutdownRoutine
          onComplete={(journal) => {
            setLatestJournal(journal);
            persistAppState({ ...appState, sleepModeActive: true, currentScreen: "transition" });
          }}
        />
      )}
      {screen === "transition" && (
        <SleepTransition
          settings={settings}
          onFinish={() => persistAppState({ ...appState, sleepModeActive: true, currentScreen: "block" })}
        />
      )}
      {screen === "block" && (
        <MockBlockScreen
          settings={settings}
          onBackToRoutine={() => navigate("routine")}
          onHome={() => navigate("home")}
          onChanged={refreshJournal}
        />
      )}
      {screen === "morning" && <MorningReport onChanged={refreshJournal} />}
      {screen === "settings" && <SettingsScreen settings={settings} onChange={changeSettings} onReset={reset} />}
    </AppLayout>
  );
}
