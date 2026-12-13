"use client";
import { useEffect, useState } from "react";

type Props = {
  text: string;
  /** Délai entre deux lettres, en millisecondes */
  speed?: number;
  /** Délai avant la première lettre, en millisecondes */
  startDelay?: number;
};

/**
 * Effet machine à écrire : chaque lettre apparaît à sa place définitive,
 * donc le titre ne bouge pas pendant la frappe. Le texte complet reste
 * dans la page (lecteurs d'écran, référencement) via le h1 parent.
 */
export default function Typewriter({ text, speed = 45, startDelay = 300 }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, speed);
    };
    timer = setTimeout(tick, startDelay);
    return () => clearTimeout(timer);
  }, [text, speed, startDelay]);

  const chars = Array.from(text);
  return (
    <span aria-hidden="true">
      {count === 0 && <span className="tw-caret" />}
      {chars.map((c, i) => (
        <span key={i} style={{ opacity: i < count ? 1 : 0 }}>
          {c}
          {i === count - 1 && <span className="tw-caret" />}
        </span>
      ))}
    </span>
  );
}
