import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

// Played one after another like footage: each photo slowly zooms and drifts
// while the next one fades in over it.
const SLIDES = [
  {
    src: "/images/new/hero1.jpeg",
    alt: "A diverse group of migrant workers in construction, healthcare, hospitality and maintenance uniforms",
    position: "50% 20%",
    drift: -2,
  },
  {
    src: "/images/new/hero3.jpg",
    alt: "Two construction workers in hard hats shaking hands on site",
    position: "50% 35%",
    // Phones show a narrow slice: centre it on the handshake.
    mobilePosition: "38% 60%",
    drift: 3,
  },
  {
    src: "/images/new/hero2.webp",
    alt: "Workers with their luggage at the airport, ready to start jobs abroad",
    position: "50% 30%",
    drift: -3,
  },
];
const SLIDE_SECONDS = 7;
const FADE_SECONDS = 1.6;

// Bottom-right corner clipped off diagonally at ~1/4 of the box's size —
// top-left, top-right, and bottom-left stay square; only bottom-right
// is sliced flat.
const DIAGONAL_BOTTOM_CLASS =
  "[clip-path:polygon(0_0,100%_0,100%_82%,0_100%)] sm:[clip-path:polygon(0_0,100%_0,100%_85%,0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]";

export default function HomeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycle, setCycle] = useState(0);

  const rootRef = useRef(null);
  const headingRef = useRef(null);
  const copyRef = useRef(null);
  const ctaRef = useRef(null);
  const slideRefs = useRef([]);
  const prevIndex = useRef(0);

  const goTo = useCallback((index) => {
    setActiveIndex(index);
    // Restarts the timer and progress bar even when the same slide is chosen.
    setCycle((n) => n + 1);
  }, []);

  // Advance on a timer; hold while the tab is in the background. With
  // reduced motion the first photo simply stays put.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      if (document.hidden) {
        setCycle((n) => n + 1);
        return;
      }
      goTo((activeIndex + 1) % SLIDES.length);
    }, SLIDE_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, cycle, goTo]);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([headingRef.current, copyRef.current, ctaRef.current], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      gsap.set([headingRef.current, copyRef.current], {
        opacity: 0,
        y: 28,
      });
      gsap.set(ctaRef.current.children, {
        opacity: 0,
        y: 16,
      });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.2,
      });

      tl.to(headingRef.current, { opacity: 1, y: 0, duration: 0.9 })
        .to(copyRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.55")
        .to(
          ctaRef.current.children,
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
          "-=0.45",
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const incoming = slideRefs.current[activeIndex];
    const outgoing = slideRefs.current[prevIndex.current];
    prevIndex.current = activeIndex;
    if (!incoming) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const slide = SLIDES[activeIndex];
    const isChange = outgoing && outgoing !== incoming;
    const hidden = slideRefs.current.filter(
      (el) => el && el !== incoming && el !== outgoing,
    );

    gsap.killTweensOf(incoming);
    gsap.set(incoming, { zIndex: 2 });
    gsap.set(
      slideRefs.current.filter((el) => el && el !== incoming),
      {
        zIndex: 1,
      },
    );
    gsap.killTweensOf(hidden);
    gsap.set(hidden, { opacity: 0 });

    if (reduced) {
      gsap.set(incoming, { opacity: 1, scale: 1, xPercent: 0 });
      if (isChange) gsap.set(outgoing, { opacity: 0 });
      return;
    }

    // Slow push-in with a sideways drift, like a camera move. The outgoing
    // photo keeps its own move going while it fades away underneath.
    gsap.fromTo(
      incoming,
      { scale: 1.14, xPercent: slide.drift },
      {
        scale: 1.02,
        xPercent: 0,
        duration: SLIDE_SECONDS + FADE_SECONDS,
        ease: "sine.out",
      },
    );
    gsap.fromTo(
      incoming,
      { opacity: isChange ? 0 : 1 },
      { opacity: 1, duration: FADE_SECONDS, ease: "power2.inOut" },
    );

    if (isChange) {
      gsap.to(outgoing, {
        opacity: 0,
        duration: FADE_SECONDS,
        delay: FADE_SECONDS * 0.6,
        ease: "power2.inOut",
      });
    }
  }, [activeIndex, cycle]);

  useEffect(() => {
    const slides = slideRefs.current;
    return () => gsap.killTweensOf(slides);
  }, []);

  return (
    <div className="bg-white">
      <section
        ref={rootRef}
        id="home"
        className={[
          "relative min-h-screen scroll-mt-28 overflow-hidden bg-stone-950",
          DIAGONAL_BOTTOM_CLASS,
        ].join(" ")}
      >
        <div aria-hidden="true" className="absolute inset-0">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.src}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className="absolute inset-0 will-change-transform"
              style={{
                opacity: i === 0 ? 1 : 0,
                transform: i === 0 ? "scale(1.14)" : undefined,
              }}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover [object-position:var(--pos-sm)] sm:[object-position:var(--pos)]"
                style={{
                  "--pos": slide.position,
                  "--pos-sm": slide.mobilePosition ?? slide.position,
                }}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 z-[3] bg-black/45" />
        <div className="absolute inset-0 z-[3] bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.28),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.58)_100%)]" />

        <div className="relative z-[4] flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center text-white">
            <h1
              ref={headingRef}
              className="text-balance text-4xl font-semibold sm:text-5xl lg:text-7xl"
            >
              Reliable Workforce Recruitment, Border to Border
            </h1>
            <p
              ref={copyRef}
              className="mx-auto max-w-xl text-base leading-relaxed text-white/90 sm:text-base"
            >
              <span className="font-bold">Alpha Migrations</span> connects
              employers across Europe and the CIS with skilled and semi-skilled
              workers from South Asia and the Gulf — managing recruitment,
              documentation, and deployment from first enquiry to first day on
              site.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-wrap items-center justify-center gap-6 pt-1"
            >
              <Link
                href="/contact-us"
                className="inline-flex h-12 w-fit items-center justify-center rounded-bl-3xl rounded-tr-3xl border border-transparent bg-(--navbar-surface) px-6 py-6 text-base font-semibold uppercase text-white transition-colors hover:bg-[var(--pinkLight)]"
              >
                Hire International Workers
              </Link>

              <Link
                href="/people-careers"
                className="inline-flex h-12 w-52 items-center justify-center rounded-bl-3xl rounded-tr-3xl border border-white/80 px-6 py-6 text-sm font-semibold uppercase text-white transition-colors hover:bg-[var(--pinkLight)]"
              >
                Find a Job Abroad
              </Link>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
