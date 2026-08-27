"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ImpactReveal({ scopeRef }) {
  const ctxRef = useRef(null);

  useEffect(() => {
    const scope = scopeRef?.current;

    if (!scope) return;

    const hero = document.querySelector(".hero-section");
    const heroMedia = document.querySelector(".hero-stage-media");
    const heroHeading = document.querySelector(".hero-heading-group");

    ctxRef.current = gsap.context(() => {
      /* =====================================================
         MÉTRICAS
         Aparecen después de abandonar visualmente el Hero.
      ===================================================== */

      const metricsBar = scope.querySelector(".impact-metrics-bar");

      if (metricsBar) {
        gsap.fromTo(
          metricsBar,
          {
            y: 72,
            scale: 0.975,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",

            scrollTrigger: {
              trigger: scope,
              start: "top 88%",
              end: "top 54%",
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      /* =====================================================
         HERO → IMPACT

         IMPORTANTE:
         - NO blur.
         - NO filter.
         - NO comienza en scroll 0.
         - Bidireccional gracias a scrub.
      ===================================================== */

      if (hero && heroMedia && heroHeading) {
        gsap.to(heroMedia, {
          scale: 1.025,
          opacity: 0.58,
          ease: "none",

          scrollTrigger: {
            trigger: hero,
            start: "bottom 92%",
            end: "bottom 48%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(heroHeading, {
          y: -46,
          scale: 0.982,
          opacity: 0.16,

          ease: "none",

          scrollTrigger: {
            trigger: hero,
            start: "bottom 90%",
            end: "bottom 50%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      /* =====================================================
         TÍTULO IMPACT
      ===================================================== */

      const valuesHeader = scope.querySelector(".impact-values-header");
      const valuesKicker = scope.querySelector(".impact-values-kicker");
      const valuesTitle = scope.querySelector(".impact-values-title");

      if (valuesHeader && valuesKicker && valuesTitle) {
        gsap.fromTo(
          valuesKicker,
          {
            y: 22,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            ease: "none",

            scrollTrigger: {
              trigger: valuesHeader,
              start: "top 88%",
              end: "top 68%",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          valuesTitle,
          {
            y: 48,
            scale: 0.98,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",

            scrollTrigger: {
              trigger: valuesHeader,
              start: "top 84%",
              end: "top 52%",
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      /* =====================================================
         CAPABILITY CARDS
      ===================================================== */

      const grid = scope.querySelector(".impact-values-grid-premium");

      const cards = gsap.utils.toArray(
        ".impact-value-card-premium",
        scope
      );

      if (grid && cards.length) {
        gsap.fromTo(
          cards,
          {
            y: 56,
            scale: 0.98,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,

            stagger: 0.07,
            ease: "none",

            scrollTrigger: {
              trigger: grid,
              start: "top 90%",
              end: "top 55%",
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      const refreshId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(refreshId);
      };
    }, scope);

    return () => {
      try {
        ctxRef.current?.revert();
      } catch {}

      ctxRef.current = null;
    };
  }, [scopeRef]);

  return null;
}