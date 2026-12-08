import { useEffect, useState } from "react";
import "./InstallPrompt.css";

const dismissedKey = "jn-install-prompt-dismissed";
const dismissalDuration = 7 * 24 * 60 * 60 * 1000;

function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isInstalled, setIsInstalled] = useState(
    () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
  );
  const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  useEffect(() => {
    const dismissedAt = Number(localStorage.getItem(dismissedKey));
    const shouldAutoShow =
      !dismissedAt || Date.now() - dismissedAt >= dismissalDuration;
    const promptTimer =
      !isInstalled && shouldAutoShow
        ? window.setTimeout(() => {
            setShowPrompt(true);
          }, 2500)
        : undefined;

    const handleBeforeInstallPrompt = (event) => {
      if (isInstalled) {
        return;
      }

      event.preventDefault();
      setDeferredPrompt(event);
      if (promptTimer) {
        window.clearTimeout(promptTimer);
      }
      setShowPrompt(true);
    };

    const handleOpenInstallPrompt = () => {
      if (isInstalled) {
        return;
      }

      setShowInstructions(false);
      setShowPrompt(true);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowPrompt(false);
      setShowInstructions(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("jn-open-install-prompt", handleOpenInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      if (promptTimer) {
        window.clearTimeout(promptTimer);
      }
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener(
        "jn-open-install-prompt",
        handleOpenInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [isInstalled]);

  const dismissPrompt = () => {
    localStorage.setItem(dismissedKey, String(Date.now()));
    setShowPrompt(false);
    setShowInstructions(false);
  };

  const installApp = async () => {
    if (!deferredPrompt) {
      setShowInstructions(true);
      return;
    }

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowPrompt(false);

    if (outcome === "accepted") {
      setIsInstalled(true);
    } else {
      dismissPrompt();
    }
  };

  if (!showPrompt || isInstalled) {
    return null;
  }

  return (
    <div className="install-prompt-backdrop">
      <section
        className="install-prompt"
        role="dialog"
        aria-modal="true"
        aria-labelledby="install-prompt-title"
      >
        <button
          type="button"
          className="install-prompt-close"
          aria-label="Close install prompt"
          onClick={dismissPrompt}
        >
          ×
        </button>

        <img
          className="install-prompt-icon"
          src="/images/logo2.jpg"
          alt=""
          aria-hidden="true"
        />
        <span className="install-prompt-tag">QUICK ACCESS</span>
        <h2 id="install-prompt-title">
          {showInstructions ? "Add to your Home Screen" : "Install our app"}
        </h2>
        <p>
          {showInstructions
            ? isAppleMobile
              ? "In Safari, tap Share, then choose “Add to Home Screen” and confirm."
              : "Open your browser menu and select “Install app” or “Add to Home screen”."
            : "Keep jEN Johnson Pecas Limitada close by for quick access to motorcycle oils and spare parts."}
        </p>

        {showInstructions ? (
          <button
            type="button"
            className="install-prompt-primary"
            onClick={dismissPrompt}
          >
            Got it
          </button>
        ) : (
          <div className="install-prompt-actions">
            <button
              type="button"
              className="install-prompt-primary"
              onClick={installApp}
            >
              {deferredPrompt ? "Install App" : "Show me how"}
            </button>
            <button
              type="button"
              className="install-prompt-secondary"
              onClick={dismissPrompt}
            >
              Not now
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default InstallPrompt;
