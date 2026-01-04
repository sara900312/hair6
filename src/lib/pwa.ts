/**
 * Register service worker for PWA support
 */
export const registerServiceWorker = async () => {
  // Check if service workers are supported
  if (!("serviceWorker" in navigator)) {
    console.log("Service Workers are not supported in this browser");
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register(
      "/service-worker.js",
      {
        scope: "/",
      }
    );

    console.log("Service Worker registered successfully:", registration);

    // Check for updates periodically
    setInterval(() => {
      registration.update();
    }, 60000); // Check every minute

    // Listen for controller change (update available)
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    return registration;
  } catch (error) {
    console.error("Service Worker registration failed:", error);
    return null;
  }
};

/**
 * Check if app is running in standalone mode (PWA installed)
 */
export const isStandalone = (): boolean => {
  interface NavigatorExtended extends Navigator {
    standalone?: boolean;
  }
  const standalone =
    (window.navigator as NavigatorExtended).standalone ||
    window.matchMedia("(display-mode: standalone)").matches;
  return standalone === true;
};

/**
 * Request permission for periodic background sync
 */
interface ServiceWorkerRegistrationExtended extends ServiceWorkerRegistration {
  periodicSync?: {
    register: (tag: string, options: { minInterval: number }) => Promise<void>;
  };
}

export const requestPeriodicSync = async () => {
  if (!("serviceWorker" in navigator) || !("SyncManager" in window)) {
    console.log("Periodic Sync is not supported");
    return false;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    const regExtended = registration as ServiceWorkerRegistrationExtended;
    if (regExtended.periodicSync) {
      await regExtended.periodicSync.register("sync-data", {
        minInterval: 24 * 60 * 60 * 1000, // 24 hours
      });
    }
    console.log("Periodic sync registered");
    return true;
  } catch (error) {
    console.error("Periodic sync registration failed:", error);
    return false;
  }
};

/**
 * Check if the app is online or offline
 */
export const isOnline = (): boolean => navigator.onLine;

/**
 * Listen for online/offline changes
 */
export const onOnlineStatusChange = (
  callback: (isOnline: boolean) => void
): (() => void) => {
  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);

  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);

  // Return cleanup function
  return () => {
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);
  };
};

/**
 * Add app to home screen (PWA install)
 */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;

export const setupInstallPrompt = () => {
  window.addEventListener("beforeinstallprompt", (e: Event) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    console.log("Install prompt is ready");
  });
};

export const canInstall = (): boolean => deferredPrompt !== null;

export const installApp = async (): Promise<boolean> => {
  if (!deferredPrompt) return false;

  try {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    deferredPrompt = null;
    return outcome === "accepted";
  } catch (error) {
    console.error("Installation failed:", error);
    return false;
  }
};

/**
 * Notify service worker about app update availability
 */
export const notifyAppUpdate = async () => {
  const registration = await navigator.serviceWorker.ready;
  registration.active?.postMessage({ type: "SKIP_WAITING" });
};
