import { useEffect, useState } from "react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  deferredInstallPromptAtom,
  installNotificationRequestedAtom,
  isPwaInstalledAtom,
  isPwaNotificationVisibleAtom,
  postCreationCountsAtom
} from "../atoms/pwaAtoms";

const PwaInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useAtom(deferredInstallPromptAtom);
  const notificationVisible = useAtomValue(isPwaNotificationVisibleAtom);
  useAtomValue(postCreationCountsAtom);
  const setInstalled = useSetAtom(isPwaInstalledAtom);
  const setNotificationRequested = useSetAtom(installNotificationRequestedAtom);
  const [promptPending, setPromptPending] = useState(false);

  useEffect(() => {
    const displayMode = window.matchMedia("(display-mode: standalone)");

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    const handleInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setNotificationRequested(false);
    };

    const handleDisplayModeChange = (event) => {
      if (event.matches) {
        handleInstalled();
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);
    displayMode.addEventListener("change", handleDisplayModeChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
      displayMode.removeEventListener("change", handleDisplayModeChange);
    };
  }, [setDeferredPrompt, setInstalled, setNotificationRequested]);

  const handleInstall = async () => {
    if (!deferredPrompt || promptPending) {
      return;
    }

    setPromptPending(true);

    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === "accepted") {
        setInstalled(true);
      }
    } catch (error) {
      console.error("PWA installation prompt failed", error);
    } finally {
      setDeferredPrompt(null);
      setNotificationRequested(false);
      setPromptPending(false);
    }
  };

  const handleDismiss = () => {
    setNotificationRequested(false);
  };

  if (!notificationVisible) {
    return null;
  }

  return (
    <aside className="pwa-install-prompt" role="status" aria-live="polite">
      <div>
        <p className="eyebrow">Application disponible</p>
        <p className="pwa-install-title">Installer My Social Network</p>
        <p className="pwa-install-copy">
          Ajoutez l’application à votre appareil pour y accéder comme une application.
        </p>
      </div>
      <div className="pwa-install-actions">
        <button type="button" onClick={handleInstall} disabled={promptPending}>
          {promptPending ? "Installation…" : "Installer"}
        </button>
        <button type="button" className="button secondary" onClick={handleDismiss}>
          Plus tard
        </button>
      </div>
    </aside>
  );
};

export default PwaInstallPrompt;
