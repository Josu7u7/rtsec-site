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
      /*
       * =====================================================
       * TRANSICIÓN HERO → IMPACT
       * =====================================================
       *
       * Scrub = completamente bidireccional.
       *
       * Scroll abajo:
       * Hero se retira + métricas aparecen.
       *
       * Scroll arriba:
       * Todo vuelve exactamente al estado anterior.
       */

      const metricsBar = scope.querySelector(".impact-metrics-bar");

      if (metricsBar) {
        gsap.set(metricsBar, {
          y: 110,
          scale: 0.965,
          opacity: 0,
          filter: "blur(12px)",
        });

        gsap.to(metricsBar, {
          y: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",

          ease: "none",

          scrollTrigger: {
            trigger: scope,

            start: "top 96%",
            end: "top 54%",

            scrub: 1,

            invalidateOnRefresh: true,
          },
        });
      }

      /*
       * Hero visualmente cede el protagonismo
       * mientras aparece Impact.
       */

      if (hero && heroMedia && heroHeading) {
        gsap.to(heroMedia, {
          scale: 1.045,
          opacity: 0.42,

          ease: "none",

          scrollTrigger: {
            trigger: scope,

            start: "top 100%",
            end: "top 42%",

            scrub: 1.15,

            invalidateOnRefresh: true,
          },
        });

        gsap.to(heroHeading, {
          y: -70,
          scale: 0.965,
          opacity: 0.08,
          filter: "blur(7px)",

          ease: "none",

          scrollTrigger: {
            trigger: scope,

            start: "top 100%",
            end: "top 48%",

            scrub: 1,

            invalidateOnRefresh: true,
          },
        });
      }

      /*
       * =====================================================
       * HEADER IMPACT
       * =====================================================
       */

      const valuesHeader =
        scope.querySelector(".impact-values-header");

      const valuesKicker =
        scope.querySelector(".impact-values-kicker");

      const valuesTitle =
        scope.querySelector(".impact-values-title");

      if (
        valuesHeader &&
        valuesKicker &&
        valuesTitle
      ) {
        gsap.set(valuesKicker, {
          y: 30,
          opacity: 0,
          filter: "blur(6px)",
        });

        gsap.set(valuesTitle, {
          y: 62,
          opacity: 0,
          filter: "blur(10px)",
          scale: 0.97,
        });

        const headerTimeline =
          gsap.timeline({
            scrollTrigger: {
              trigger: valuesHeader,

              start: "top 88%",
              end: "top 48%",

              scrub: 1,

              invalidateOnRefresh: true,
            },
          });

        headerTimeline
          .to(
            valuesKicker,
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              ease: "power2.out",
              duration: 0.4,
            },
            0
          )
          .to(
            valuesTitle,
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              scale: 1,
              ease: "power2.out",
              duration: 0.8,
            },
            0.1
          );
      }

      /*
       * =====================================================
       * CAPABILITY CARDS
       * =====================================================
       */

      const cards =
        gsap.utils.toArray(
          ".impact-value-card-premium",
          scope
        );

      if (cards.length) {
        gsap.set(cards, {
          y: 72,
          opacity: 0,
          scale: 0.965,
          filter: "blur(8px)",
        });

        gsap.to(cards, {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",

          stagger: 0.09,

          ease: "power2.out",

          scrollTrigger: {
            trigger:
              scope.querySelector(
                ".impact-values-grid-premium"
              ),

            start: "top 91%",
            end: "top 54%",

            scrub: 1,

            invalidateOnRefresh: true,
          },
        });
      }

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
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