"use client";

import { Fragment, useEffect, useRef } from "react";
import { attachInteractiveHeadingEffects } from "@/lib/animations";

interface HoverHeadingProps {
  text: string;
  ariaLabel?: string;
  className: string;
}

export function HoverHeading({
  text,
  ariaLabel = text,
  className,
}: HoverHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const letters = Array.from(
      heading.querySelectorAll<HTMLElement>(".hover-heading-letter")
    );
    return attachInteractiveHeadingEffects(heading, letters);
  }, []);

  return (
    <>
      <h2
        ref={headingRef}
        aria-label={ariaLabel}
        className={`${className} section-heading-size`}
      >
        {text.split(" ").map((word, wordIndex) => (
          <Fragment key={`${word}-${wordIndex}`}>
            {wordIndex > 0 && " "}
            <span className="inline-block">
              {Array.from(word).map((letter, letterIndex) => (
                <span
                  key={letterIndex}
                  aria-hidden="true"
                  className="hover-heading-letter inline-block"
                >
                  {letter}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </h2>
      <div
        aria-hidden="true"
        className="mx-auto mt-3 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-transparent via-[#f4d1a0]/70 to-transparent sm:w-32"
      />
    </>
  );
}
