"use client";

import { useEffect, useState } from "react";

const greetings = [
  { word: "Salam", language: "Arabic" },
  { word: "Hola", language: "Spanish" },
  { word: "Hello", language: "English" },
  { word: "Bonjour", language: "French" },
  { word: "Namaste", language: "Hindi" },
  { word: "Ciao", language: "Italian" },
  { word: "Merhaba", language: "Turkish" },
  { word: "Sawasdee", language: "Thai" },
  { word: "Olá", language: "Portuguese" },
  { word: "Nǐ hǎo", language: "Mandarin" },
  { word: "Konnichiwa", language: "Japanese" },
  { word: "Annyeong", language: "Korean" },
  { word: "Hej", language: "Swedish" },
  { word: "Molo", language: "Swahili" },
  { word: "Hallo", language: "German" },
];

export function LoadingScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % greetings.length);
    }, 180);

    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  const activeGreeting = greetings[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090b] text-white transition-opacity duration-700 ease-out"
      aria-live="polite"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.7em] text-[#f4d1a0]">
          Welcome
        </p>

        <div className="mt-6 flex min-h-[88px] items-center justify-center">
          <div
            key={activeGreeting.word}
            className="text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl md:text-6xl"
          >
            {activeGreeting.word}
          </div>
        </div>

        <p className="mt-3 text-[10px] uppercase tracking-[0.45em] text-zinc-400">
          {activeGreeting.language}
        </p>
      </div>
    </div>
  );
}
