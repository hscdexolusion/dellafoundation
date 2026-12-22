"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = [
  ".lead",
  ".page-title",
  ".home-event",
  ".post-item",
  ".toolbar",
  ".head-row",
  ".panel",
  ".detail",
  ".auth-box",
  ".auth-l",
  ".seg",
  ".table",
  "table.t",
  ".mrow",
  ".mtabs",
  ".decision",
  ".setup",
  ".step",
  ".codes",
  ".qr-img",
  ".kv",
  ".field-block",
  ".side .item",
  ".top",
  ".cols3 > div",
  ".opts > .opt",
  ".row",
  ".avatars > div",
  ".legal-section",
  ".details",
  ".dl",
].join(", ");

function isInViewport(element: HTMLElement) {
  const bounds = element.getBoundingClientRect();
  return bounds.top < window.innerHeight * 0.92 && bounds.bottom > 0;
}

export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const header = document.querySelector<HTMLElement>(".site-head");
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("main h1, main h2, main h3"),
    ).filter((heading) => !heading.closest(".cookie-banner, footer"));
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>(`main ${REVEAL_SELECTOR}`),
    ).filter(
      (element) =>
        !element.matches("h1, h2, h3") &&
        !element.closest(".cookie-banner, footer"),
    );
    const observed = new Set<HTMLElement>();
    const initiallyVisible: HTMLElement[] = [];

    for (const heading of headings) {
      if (heading.dataset.split !== "done" && heading.childNodes.length === 1 && heading.firstChild?.nodeType === Node.TEXT_NODE) {
        const label = heading.textContent?.trim() ?? "";
        const words = label.split(/\s+/).filter(Boolean);
        const nodes: Node[] = [];

        words.forEach((word, index) => {
          if (index > 0) nodes.push(document.createTextNode(" "));
          const wrapper = document.createElement("span");
          const inner = document.createElement("span");
          wrapper.className = "w";
          inner.className = "wi";
          inner.style.setProperty("--i", String(index));
          inner.setAttribute("aria-hidden", "true");
          inner.textContent = word;
          wrapper.append(inner);
          nodes.push(wrapper);
        });

        heading.replaceChildren(...nodes);
        heading.setAttribute("aria-label", label);
        heading.dataset.split = "done";
      } else if (heading.dataset.split !== "done") {
        heading.classList.add("reveal");
      }

      observed.add(heading);
    }

    for (const element of revealElements) {
      element.classList.add("reveal");
      observed.add(element);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.add("is-in");
          observer.unobserve(element);
          observed.delete(element);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of observed) {
      if (isInViewport(element)) {
        initiallyVisible.push(element);
      } else {
        observer.observe(element);
      }
    }
    const revealFrame = window.requestAnimationFrame(() => {
      for (const element of initiallyVisible) element.classList.add("is-in");
    });

    const updateHeader = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const removePointerEffects: Array<() => void> = [];

    if (pointerFine.matches) {
      const buttons = Array.from(
        document.querySelectorAll<HTMLElement>("main .btn-primary, main .btn-teal, main .btn-ghost"),
      );
      for (const button of buttons) {
        const move = (event: PointerEvent) => {
          const bounds = button.getBoundingClientRect();
          const dx = event.clientX - (bounds.left + bounds.width / 2);
          const dy = event.clientY - (bounds.top + bounds.height / 2);
          const distance = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - distance / 80);
          if (!influence) {
            button.style.setProperty("--mag-x", "0px");
            button.style.setProperty("--mag-y", "0px");
            return;
          }
          button.style.setProperty("--mag-x", `${(dx / (distance || 1)) * 8 * influence}px`);
          button.style.setProperty("--mag-y", `${(dy / (distance || 1)) * 8 * influence}px`);
        };
        const reset = () => {
          button.style.setProperty("--mag-x", "0px");
          button.style.setProperty("--mag-y", "0px");
        };
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", reset);
        removePointerEffects.push(() => {
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", reset);
          reset();
        });
      }

      const spotlights = Array.from(
        document.querySelectorAll<HTMLElement>("main .hero, main .auth-l"),
      );
      for (const hero of spotlights) {
        const moveSpotlight = (event: PointerEvent) => {
          const bounds = hero.getBoundingClientRect();
          hero.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
          hero.style.setProperty("--my", `${event.clientY - bounds.top}px`);
          hero.classList.add("spotlight-active");
        };
        const clearSpotlight = () => hero.classList.remove("spotlight-active");
        hero.addEventListener("pointermove", moveSpotlight);
        hero.addEventListener("pointerleave", clearSpotlight);
        removePointerEffects.push(() => {
          hero.removeEventListener("pointermove", moveSpotlight);
          hero.removeEventListener("pointerleave", clearSpotlight);
          clearSpotlight();
        });
      }

      const cards = Array.from(
        document.querySelectorAll<HTMLElement>("main .home-event, main .panel, main .qr-img, main .auth-box"),
      );
      for (const card of cards) {
        const tilt = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          card.style.setProperty("--tilt-x", `${x * 10}deg`);
          card.style.setProperty("--tilt-y", `${y * -10}deg`);
          card.style.setProperty("--tilt-scale", "1.01");
        };
        const reset = () => {
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
          card.style.setProperty("--tilt-scale", "1");
        };
        card.addEventListener("pointermove", tilt);
        card.addEventListener("pointerleave", reset);
        removePointerEffects.push(() => {
          card.removeEventListener("pointermove", tilt);
          card.removeEventListener("pointerleave", reset);
          reset();
        });
      }
    }

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(revealFrame);
      window.removeEventListener("scroll", updateHeader);
      for (const remove of removePointerEffects) remove();
    };
  }, [pathname]);

  return null;
}
