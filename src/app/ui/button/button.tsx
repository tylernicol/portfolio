"use client";

import { ReactNode } from "react";
import styles from "./button.module.css";

interface ButtonProps {
  children: ReactNode;
  type?: "primary" | "secondary" | "disabled";
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  type = "primary",
  onClick,
  className = "",
}: ButtonProps) {
  const getButtonClass = () => {
    const baseClass = styles.button;
    const typeClass = styles[type];
    return `${baseClass} ${typeClass} ${className}`.trim();
  };

  const segmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  const letters = Array.from(segmenter.segment(children?.toString() || ""));

  return (
    <button
      className={getButtonClass()}
      onClick={type === "disabled" ? undefined : onClick}
      disabled={type === "disabled"}
    >
      <span className={styles.outer}>
        {letters.map((letter, index) => (
          <span className={styles.inner} key={index}>
            {letter.segment}
          </span>
        ))}
      </span>
    </button>
  );
}
