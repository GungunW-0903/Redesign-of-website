"use client";

import styles from "./ViewModeToggle.module.css";

export type ViewMode = "light" | "dark";

interface ViewModeToggleProps {
  label?: string;
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewModeToggle({
  label = "Page Mode",
  mode,
  onChange,
}: ViewModeToggleProps) {
  return (
    <div className={styles.wrap} role="group" aria-label={label}>
      <span className={styles.label}>{label}</span>
      <div className={styles.controls}>
        <button
          type="button"
          className={mode === "light" ? styles.active : styles.button}
          aria-pressed={mode === "light"}
          onClick={() => onChange("light")}
        >
          Light
        </button>
        <button
          type="button"
          className={mode === "dark" ? styles.active : styles.button}
          aria-pressed={mode === "dark"}
          onClick={() => onChange("dark")}
        >
          Dark
        </button>
      </div>
    </div>
  );
}