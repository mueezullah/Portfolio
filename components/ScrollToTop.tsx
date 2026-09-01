"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };

    updateViewport();
    window.addEventListener("scroll", toggleVisibility);
    window.addEventListener("resize", updateViewport);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className={`fixed z-40 inline-flex items-center justify-center rounded-full border transition-all duration-300 hover:scale-110 active:scale-95 ${
            isMobile ? "bottom-4 h-8 w-8 p-0" : "bottom-8 right-8 h-12 w-12 p-3"
          }`}
          style={
            isMobile
              ? {
                  left: "calc(50% + 120px)",
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  color: "#ffffff",
                  backdropFilter: "blur(10px)",
                }
              : {
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  color: "#ffffff",
                  backdropFilter: "blur(10px)",
                }
          }
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(244, 209, 160, 0.2)";
            e.currentTarget.style.borderColor = "#f4d1a0";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
          }}
          aria-label="Scroll to top"
        >
          <FiArrowUp size={isMobile ? 14 : 24} />
        </button>
      )}
    </>
  );
}
