import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { HiOutlineMapPin } from "react-icons/hi2";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GroupRoutesGlobe from "@/components/illustrations/GroupRoutesGlobe";
import GroupOfficeScene from "@/components/illustrations/GroupOfficeScene";
import RoundedTwoCornerButton from "@/components/ui/RoundedTwoCornerButton";
import Seo from "@/components/seo/Seo";
import { GROUP_COMPANIES } from "@/data/groupCompanies";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const DIAGONAL_BOTTOM_CLASS =
  "[clip-path:polygon(0_0,100%_0,100%_94%,0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]";

// Runs a section's animation, scoped to it. With reduced motion nothing runs
// and the markup's finished state is shown as is.
function useSectionMotion(sectionRef, build) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const ctx = gsap.context(() => build(sectionRef.current), sectionRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

function revealOnScroll(trigger) {
  gsap.from(".reveal", {
    opacity: 0,
    y: 28,
    duration: 0.8,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: { trigger, start: "top 75%", once: true },
  });
}

function HeroSection() {
  const sectionRef = useRef(null);

  useSectionMotion(sectionRef, () => {
    gsap
      .timeline({ defaults: { ease: "power3.out" }, delay: 0.15 })
      .from(".reveal", { opacity: 0, y: 30, duration: 0.8, stagger: 0.12 })
      .from(".hero-globe", { opacity: 0, scale: 0.94, duration: 1.1 }, 0.1)
      .fromTo(
        ".globe-route",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.3,
          stagger: 0.2,
          ease: "power2.inOut",
        },
        0.7,
      )
      .from(".globe-stop", { opacity: 0, duration: 0.5, stagger: 0.2 }, 1.7);

    gsap.to(".globe-orbit", {
      rotation: 360,
      svgOrigin: "300 300",
      duration: 120,
      repeat: -1,
      ease: "none",
    });
    gsap.to(".globe-ring", {
      attr: { r: 42 },
      opacity: 0,
      duration: 2.4,
      repeat: -1,
      ease: "power1.out",
    });
    gsap.set(".globe-pulse", { opacity: 1, delay: 2.8 });
    gsap.fromTo(
      ".globe-pulse",
      { strokeDashoffset: 0.1 },
      {
        strokeDashoffset: -1.1,
        duration: 2.8,
        delay: 2.8,
        stagger: { each: 0.7, repeat: -1, repeatDelay: 1 },
        ease: "sine.inOut",
      },
    );
  });

  return (
    <div className="bg-white">
      <section
        ref={sectionRef}
        className={[
          "relative isolate overflow-hidden bg-[linear-gradient(115deg,#1d1611_0%,#31261d_55%,#4a3524_100%)]",
          DIAGONAL_BOTTOM_CLASS,
        ].join(" ")}
      >
        <div className="mx-auto grid max-w-full items-center gap-10 px-6 pt-32 pb-24 sm:px-10 lg:min-h-[46rem] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:px-16 lg:pb-32">
          <div className="max-w-3xl text-white">
            <p className="reveal text-sm font-semibold uppercase tracking-[0.28em] text-(--navbar-accent) sm:text-base">
              Our Group
            </p>
            <h1 className="reveal mt-4 text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
              One Group. Global Reach.
            </h1>
            <p className="reveal mt-7 max-w-2xl text-base leading-7 text-stone-100 sm:text-lg sm:leading-8">
              Alpha Migrations is the parent company of Abu Muaadh (Private)
              Limited, a licensed recruitment agency based in Sri Lanka, and M/S
              Israt Air International, a licensed recruitment agency based in
              Bangladesh, extending our reach across the Gulf, Europe, and
              beyond.
            </p>
            <div className="reveal mt-9">
              <RoundedTwoCornerButton
                href="#group-companies"
                className="bg-(--pinkLight)! px-7 py-4 hover:bg-(--pinkDark)!"
              >
                Meet Our Group Companies
              </RoundedTwoCornerButton>
            </div>
          </div>

          <div className="hero-globe mx-auto w-full max-w-136">
            <GroupRoutesGlobe className="h-auto w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}

function CompanyPanel({ company, active }) {
  const panelRef = useRef(null);
  const sceneRef = useRef(null);

  // Intro plays each time the tab opens; the scene's loops run only while
  // it is open and on screen.
  useLayoutEffect(() => {
    if (!active) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 80%",
            once: true,
          },
        })
        .from(".reveal", { opacity: 0, y: 24, duration: 0.7, stagger: 0.08 })
        .from(".office-scene", { opacity: 0, y: 32, duration: 0.8 }, 0)
        .from(".scene-sun", { y: 130, duration: 1.6 }, 0.1)
        .from(".scene-tuktuk", { x: -260, duration: 2 }, 0.3)
        .from(".scene-light", { opacity: 0, duration: 0.3, stagger: 0.12 }, 1);

      const ambient = gsap
        .timeline({
          paused: true,
          defaults: { ease: "sine.inOut", repeat: -1, yoyo: true },
        })
        .to(
          ".scene-palm",
          { rotation: 2.5, svgOrigin: "0 0", duration: 3.2, stagger: 0.6 },
          0,
        )
        .to(".scene-cloud", { x: 34, duration: 11, stagger: 2 }, 0)
        .to(".scene-wave", { x: 14, duration: 2.8 }, 0)
        .to(
          ".scene-boat",
          { y: -4, rotation: 2, svgOrigin: "0 0", duration: 2.2 },
          0,
        )
        .to(".scene-plane", { y: -6, duration: 2.4 }, 0);

      ScrollTrigger.create({
        trigger: sceneRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) =>
          isActive ? ambient.play() : ambient.pause(),
      });
    }, panelRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <div
      ref={panelRef}
      id={`${company.id}-panel`}
      role="tabpanel"
      aria-labelledby={`${company.id}-tab`}
      hidden={!active}
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:items-stretch">
        <div
          ref={sceneRef}
          className="office-scene overflow-hidden rounded-tr-[5rem] rounded-bl-[5rem] xl:h-full"
        >
          <GroupOfficeScene
            className="block h-auto w-full xl:h-full"
            {...company.scene}
          />
        </div>

        <div className="max-w-2xl">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
            Our Group Company
          </p>
          <h3 className="reveal mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-stone-950 sm:text-4xl lg:text-5xl">
            {company.name}
          </h3>
          {company.paragraphs.map((text, i) => (
            <p
              key={text}
              className={`reveal ${i === 0 ? "mt-6" : "mt-4"} text-base leading-8 text-stone-700 sm:text-lg`}
            >
              {text}
            </p>
          ))}

          <dl className="reveal mt-9 grid gap-6 border-t border-stone-300 pt-7 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-stone-500">Part of</dt>
              <dd className="mt-1 text-lg font-bold text-stone-950">
                Alpha Migrations Group
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="reveal relative mt-14 overflow-hidden rounded-tr-[3rem] rounded-bl-[3rem] bg-(--navbar-surface) px-6 py-9 text-white sm:px-10 lg:mt-20 lg:px-12">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-16 h-64 w-64 rounded-full border-[28px] border-(--navbar-accent)/10"
        />
        <p className="relative text-sm font-semibold uppercase tracking-[0.28em] text-(--navbar-accent)">
          Licensed Agency
        </p>
        <dl
          className={[
            "relative mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2",
            company.facts.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3",
          ].join(" ")}
        >
          {company.facts.map((fact) => (
            <div key={fact.label} className="border-t border-white/15 pt-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                {fact.label}
              </dt>
              <dd className="mt-2 text-xl font-bold leading-snug">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function GroupCompaniesSection() {
  const sectionRef = useRef(null);
  const router = useRouter();
  const [activeId, setActiveId] = useState(GROUP_COMPANIES[0].id);
  const activeIndex = GROUP_COMPANIES.findIndex((c) => c.id === activeId);

  // /our-group/#bangladesh (from the menu) opens that tab and scrolls to it.
  useEffect(() => {
    const openFromUrl = (url) => {
      const hash = url.split("#")[1];
      if (!GROUP_COMPANIES.some((c) => c.id === hash)) return;
      setActiveId(hash);
      requestAnimationFrame(() =>
        sectionRef.current?.scrollIntoView({ block: "start" }),
      );
    };

    const frame = requestAnimationFrame(() =>
      openFromUrl(window.location.href),
    );
    router.events.on("hashChangeComplete", openFromUrl);
    return () => {
      cancelAnimationFrame(frame);
      router.events.off("hashChangeComplete", openFromUrl);
    };
  }, [router.events]);

  const selectTab = (id) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  // Arrow keys move between tabs, as screen-reader users expect.
  const onTabKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next =
      GROUP_COMPANIES[
        (activeIndex + step + GROUP_COMPANIES.length) % GROUP_COMPANIES.length
      ];
    selectTab(next.id);
    document.getElementById(`${next.id}-tab`)?.focus();
  };

  return (
    <section
      id="group-companies"
      ref={sectionRef}
      className="scroll-mt-24 overflow-hidden bg-white"
    >
      <div className="mx-auto max-w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
            Our Group Companies
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-1.5 w-16 rounded-tr-full rounded-bl-full bg-(--navbar-accent)"
          />
        </div>

        <div
          role="tablist"
          aria-label="Group companies"
          onKeyDown={onTabKeyDown}
          className="relative mx-auto mt-10 grid max-w-3xl grid-cols-2 rounded-tr-[2.5rem] rounded-bl-[2.5rem] bg-stone-100 p-1.5 sm:mt-12"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-tr-[2.2rem] rounded-bl-[2.2rem] bg-(--navbar-surface) shadow-[0_12px_30px_rgba(49,38,29,0.28)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {GROUP_COMPANIES.map((company) => {
            const isActive = company.id === activeId;
            return (
              <button
                key={company.id}
                id={`${company.id}-tab`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`${company.id}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(company.id)}
                className={[
                  "relative z-10 flex flex-col items-center gap-1 px-3 py-4 text-center transition-colors duration-300 sm:px-6 sm:py-5",
                  isActive
                    ? "text-white"
                    : "text-stone-600 hover:text-stone-950",
                ].join(" ")}
              >
                <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] sm:text-base">
                  <HiOutlineMapPin
                    aria-hidden="true"
                    className={
                      isActive ? "text-(--navbar-accent)" : "text-stone-400"
                    }
                  />
                  {company.country}
                </span>
                <span className="text-xs leading-snug opacity-80 sm:text-sm">
                  {company.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 sm:mt-16">
          {GROUP_COMPANIES.map((company) => (
            <CompanyPanel
              key={company.id}
              company={company}
              active={company.id === activeId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OurGroupPage() {
  return (
    <>
      <Seo
        title="Our Group: Abu Muaadh & Israt Air International | Alpha Migrations"
        description="Our group companies: Abu Muaadh (Private) Limited, licensed in Sri Lanka (No. 2629), and M/S Israt Air International, licensed in Bangladesh (RL-1471)."
        path="/our-group/"
      />
      <HeroSection />
      <GroupCompaniesSection />
    </>
  );
}
