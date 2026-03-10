"use client";

import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  distance?: number;
  once?: boolean;
  threshold?: number;
}

export function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  distance = 24,
  once = true,
  threshold = 0.16,
  style,
  ...rest
}: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.disconnect();
          }
          return;
        }

        if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [once, threshold]);

  return (
    <Tag
      ref={elementRef}
      className={`${styles.reveal} ${isVisible ? styles.visible : ""} ${className ?? ""}`}
      style={
        {
          ...(style ?? {}),
          "--reveal-delay": `${delay}ms`,
          "--reveal-distance": `${distance}px`,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </Tag>
  );
}