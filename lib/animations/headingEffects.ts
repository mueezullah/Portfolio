import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function attachHeadingHoverEffect(
  heading: HTMLElement,
  letters: HTMLElement[],
) {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return;
  }

  const setters = letters.map((letter) => ({
    setScale: gsap.quickTo(letter, "scale", { duration: 0.28, ease: "power3.out" }),
    setY: gsap.quickTo(letter, "y", { duration: 0.28, ease: "power3.out" }),
    setRotate: gsap.quickTo(letter, "rotateY", { duration: 0.28, ease: "power3.out" }),
    setOpacity: gsap.quickTo(letter, "opacity", { duration: 0.28, ease: "power3.out" }),
  }));

  const handleMouseMove = (event: MouseEvent) => {
    setters.forEach(({ setScale, setY, setRotate, setOpacity }, index) => {
      const letter = letters[index];
      const rect = letter.getBoundingClientRect();
      const distance = Math.hypot(
        event.clientX - (rect.left + rect.width / 2),
        event.clientY - (rect.top + rect.height / 2)
      );
      const power = Math.max(0, 1 - distance / 150);
      setScale(1 + power * 0.13);
      setY(-power * 9);
      setRotate((event.clientX - (rect.left + rect.width / 2)) * 0.08);
      setOpacity(1 - power * 0.08);
    });
  };

  const handleMouseLeave = () => {
    setters.forEach(({ setScale, setY, setRotate, setOpacity }) => {
      setScale(1);
      setY(0);
      setRotate(0);
      setOpacity(1);
    });
  };

  heading.addEventListener("mousemove", handleMouseMove, { passive: true });
  heading.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    heading.removeEventListener("mousemove", handleMouseMove);
    heading.removeEventListener("mouseleave", handleMouseLeave);
  };
}

export function attachInteractiveHeadingEffects(
  heading: HTMLElement,
  letters: HTMLElement[],
) {
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(letters, {
        yPercent: 0,
        rotateX: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
      });
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      timeline.fromTo(
        letters,
        { yPercent: 118, rotateX: -72, scale: 0.72, opacity: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.055,
          ease: "back.out(1.55)",
        }
      );

      return attachHeadingHoverEffect(heading, letters);
    });
  }, heading);

  return () => context.revert();
}
