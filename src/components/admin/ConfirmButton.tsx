"use client";

// A button that asks "Are you sure?" inline before running onConfirm. (prototype `Fi`)

import { useState } from "react";

interface ConfirmButtonProps {
  label: string;
  question?: string;
  yes?: string;
  onConfirm: () => void;
  className?: string;
}

export default function ConfirmButton({
  label,
  question = "Are you sure?",
  yes = "Yes",
  onConfirm,
  className = "",
}: ConfirmButtonProps) {
  const [asking, setAsking] = useState(false);

  if (!asking)
    return (
      <button type="button" className={className} onClick={() => setAsking(true)}>
        {label}
      </button>
    );

  return (
    <span className="confirm" role="group" aria-label={question}>
      <span className="confirm__q">{question}</span>
      <button
        type="button"
        className="confirm__yes"
        onClick={() => {
          setAsking(false);
          onConfirm();
        }}
        // Moves keyboard focus to the confirm button when it appears.
        autoFocus
      >
        {yes}
      </button>
      <button type="button" className="confirm__no" onClick={() => setAsking(false)}>
        Cancel
      </button>
    </span>
  );
}
