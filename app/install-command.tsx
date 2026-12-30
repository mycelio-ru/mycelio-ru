"use client";

import { useEffect, useState } from "react";

const command = "curl -fsSL https://raw.githubusercontent.com/mycelio-ru/spore/main/hack/install.sh | sh";

export default function InstallCommand() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), status === "copied" ? 2000 : 5000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="install">
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label="Скопировать команду установки" title="Скопировать команду">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {status === "copied" ? (
            <path d="m4 12 5 5L20 6" />
          ) : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="2" />
              <path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" />
            </>
          )}
        </svg>
      </button>
      <span role="status">
        {status === "copied" && "Скопировано"}
        {status === "error" && "Не удалось скопировать. Выделите команду и скопируйте вручную."}
      </span>
    </div>
  );
}
