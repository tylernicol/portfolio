"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./navigation.module.css";
import { Menu } from "lucide-react";

interface NavigationItem {
  label: string;
  href: string;
}

interface NavigationProps {
  items: NavigationItem[];
}

export default function Navigation({ items }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((prev) => !prev);

  const segmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (
        !target.closest(`.${styles.nav}`) &&
        !target.closest(`.${styles.toggle}`)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }
  }, [isOpen]);

  return (
    <>
      <nav
        className={`${styles.nav} ${isOpen ? styles.navOpen : styles.navClosed}`}
      >
        {items.map((item: NavigationItem, index: number) => {
          const letters = Array.from(segmenter.segment(item.label.toString()));
          return (
            <Link
              className={styles.navItem}
              key={index}
              href={item.href}
              onClick={() => setIsOpen(false)} // Close navigation when a link is clicked
            >
              <span className={styles.outer}>
                {letters.map((letter, letterIndex) => (
                  <span className={styles.inner} key={letterIndex}>
                    {letter.segment}
                  </span>
                ))}
              </span>
            </Link>
          );
        })}
      </nav>
      <button
        className={styles.toggle}
        onClick={toggle}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
      >
        <Menu size={24} />
        <span className={styles.outer}>
          <span className={styles.inner}>M</span>
          <span className={styles.inner}>e</span>
          <span className={styles.inner}>n</span>
          <span className={styles.inner}>u</span>
        </span>
      </button>
    </>
  );
}
