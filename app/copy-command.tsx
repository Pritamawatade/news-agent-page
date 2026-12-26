"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCommand({ command }: { command: string }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("Copied");
    } catch {
      setStatus("Select the text to copy it");
    }
  }

  return (
    <div className="command">
      <pre><code>{command}</code></pre>
      <button type="button" aria-label={`Copy ${command}`} onClick={copy}>
        {status === "Copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
