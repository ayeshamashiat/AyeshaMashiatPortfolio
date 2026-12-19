"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLang } from "@/lib/i18n";

/** An email address you can click to write, or copy with one tap. */
export function EmailLine({ email, className = "" }: { email: string; className?: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers: fall back to a hidden textarea.
      const area = document.createElement("textarea");
      area.value = email;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <span className={`inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      <a href={`mailto:${email}`} className="break-all font-mono text-sm underline decoration-1 underline-offset-4 hover:text-[var(--red)]">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={t(`Copy ${email}`, `${email} কপি করুন`)}
        className="inline-flex items-center gap-1 border border-foreground px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background"
      >
        {copied ? <Check className="h-3 w-3" aria-hidden /> : <Copy className="h-3 w-3" aria-hidden />}
        <span aria-live="polite">{copied ? t("Copied", "কপি হয়েছে") : t("Copy", "কপি")}</span>
      </button>
    </span>
  );
}
