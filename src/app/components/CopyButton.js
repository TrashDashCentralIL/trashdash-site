"use client";

import { useState } from "react";

export default function CopyButton({ value, label = "Copy" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      className="px-4 py-2 text-sm font-medium bg-[var(--brand-blue)] text-white rounded-lg hover:bg-[var(--brand-blue-light)] transition"
    >
      {copied ? "Copied!" : label}
    </button>
  );
}