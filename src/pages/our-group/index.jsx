import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GroupRoutesGlobe from "@/components/illustrations/GroupRoutesGlobe";
import GroupOfficeScene from "@/components/illustrations/GroupOfficeScene";
import RoundedTwoCornerButton from "@/components/ui/RoundedTwoCornerButton";
import Seo from "@/components/seo/Seo";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const AGENCY_FACTS = [
  { label: "Company Name", value: "Abu Muaadh (Private) Limited" },
  { label: "License No.", value: "2629" },
  { label: "Country", value: "Sri Lanka" },
  { label: "Recruits For", value: "Gulf · Europe · Worldwide" },
];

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
        { strokeDashoffset: 0, duration: 1.3, stagger: 0.2, ease: "power2.inOut" },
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
              Limited, a licensed recruitment agency based in Sri Lanka,
              extending our reach across the Gulf, Europe, and beyond.
            </p>
            <div className="reveal mt-9">
              <RoundedTwoCornerButton
                href="#group-office"
                className="bg-(--pinkLight)! px-7 py-4 hover:bg-(--pinkDark)!"
              >
                Meet Abu Muaadh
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

function GroupOfficeSection() {
  const sectionRef = useRef(null);

  useSectionMotion(sectionRef, (section) => {
    revealOnScroll(section);

    gsap
      .timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: section, start: "top 70%", once: true },
      })
      .from(".office-scene", { opacity: 0, y: 40, duration: 0.9 })
      .from(".scene-sun", { y: 130, duration: 1.8 }, 0.1)
      .from(".scene-tuktuk", { x: -260, duration: 2.2 }, 0.4)
      .from(".scene-light", { opacity: 0, duration: 0.3, stagger: 0.14 }, 1.2);

    // Ambient loops only run while the scene is on screen.
    const ambient = gsap
      .timeline({ paused: true, defaults: { ease: "sine.inOut", repeat: -1, yoyo: true } })
      .to(".scene-palm", { rotation: 2.5, svgOrigin: "0 0", duration: 3.2, stagger: 0.6 }, 0)
      .to(".scene-cloud", { x: 34, duration: 11, stagger: 2 }, 0)
      .to(".scene-wave", { x: 14, duration: 2.8 }, 0)
      .to(".scene-plane", { y: -6, duration: 2.4 }, 0);

    ScrollTrigger.create({
      trigger: ".office-scene",
      start: "top bottom",
      end: "bottom top",
      onToggle: ({ isActive }) => (isActive ? ambient.play() : ambient.pause()),
    });
  });

  return (
    <section
      id="group-office"
      ref={sectionRef}
      className="scroll-mt-20 overflow-hidden bg-white"
    >
      <div className="mx-auto grid max-w-full items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24">
        <div className="office-scene overflow-hidden rounded-tr-[5rem] rounded-bl-[5rem]">
          <GroupOfficeScene className="block h-auto w-full" />
        </div>

        <div className="max-w-2xl">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
            Our Group Company
          </p>
          <h2 className="reveal mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-stone-950 sm:text-4xl lg:text-5xl">
            Abu Muaadh (Private) Limited
          </h2>
          <p className="reveal mt-6 text-base leading-8 text-stone-700 sm:text-lg">
            Abu Muaadh recruits skilled and semi-skilled workers for employers
            across the Gulf, Europe, and other markets worldwide — operating
            under the same standards of compliance, candidate care, and service
            quality as Alpha Migrations.
          </p>
          <p className="reveal mt-4 text-base leading-8 text-stone-700 sm:text-lg">
            Candidates sourced through Abu Muaadh benefit from Alpha
            Migrations&apos; established employer network across Europe and the
            Gulf.
          </p>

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

      <div className="mx-auto max-w-full px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <div className="reveal relative overflow-hidden rounded-tr-[3rem] rounded-bl-[3rem] bg-(--navbar-surface) px-6 py-9 text-white sm:px-10 lg:px-12">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-16 h-64 w-64 rounded-full border-[28px] border-(--navbar-accent)/10"
          />
          <p className="relative text-sm font-semibold uppercase tracking-[0.28em] text-(--navbar-accent)">
            Licensed Agency
          </p>
          <dl className="relative mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {AGENCY_FACTS.map((fact) => (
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
    </section>
  );
}

function HireSection() {
  const sectionRef = useRef(null);
  useSectionMotion(sectionRef, revealOnScroll);

  return (
    <section ref={sectionRef} className="bg-(--navbar-accent)">
      <div className="mx-auto flex max-w-full flex-col gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-16">
        <div className="max-w-2xl text-(--navbar-surface)">
          <h2 className="reveal text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Looking to hire through Abu Muaadh?
          </h2>
          <p className="reveal mt-3 text-base leading-7 sm:text-lg">
            Reach the Abu Muaadh team directly, or route your vacancy through
            Alpha Migrations.
          </p>
        </div>
        <div className="reveal flex shrink-0 flex-col gap-4 sm:flex-row">
          <RoundedTwoCornerButton href="/contact-us" className="px-7 py-4">
            Submit a Vacancy
          </RoundedTwoCornerButton>
        </div>
      </div>
    </section>
  );
}

export default function OurGroupPage() {
  return (
    <>
      <Seo
        title="Our Group: Abu Muaadh (Private) Limited | Alpha Migrations"
        description="Alpha Migrations is the parent company of Abu Muaadh (Private) Limited, a licensed Sri Lankan recruitment agency (License No. 2629) serving the Gulf and Europe."
        path="/our-group/"
      />
      <HeroSection />
      <GroupOfficeSection />
      <HireSection />
    </>
  );
}
