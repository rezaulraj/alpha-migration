import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { HiArrowRight, HiOutlineMapPin } from "react-icons/hi2";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GroupRoutesGlobe from "@/components/illustrations/GroupRoutesGlobe";
import GroupOfficeScene from "@/components/illustrations/GroupOfficeScene";
import RoundedTwoCornerButton from "@/components/ui/RoundedTwoCornerButton";
import Seo from "@/components/seo/Seo";
import { GROUP_COMPANIES, groupCompanyHref } from "@/data/groupCompanies";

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

function GroupCompaniesSection() {
  const sectionRef = useRef(null);
  const router = useRouter();

  useSectionMotion(sectionRef, revealOnScroll);

  // Old links such as /our-group/#bangladesh now go to the company's page.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (GROUP_COMPANIES.some((c) => c.id === id)) {
      router.replace(groupCompanyHref(id));
    }
  }, [router]);

  return (
    <section
      id="group-companies"
      ref={sectionRef}
      className="scroll-mt-24 overflow-hidden bg-white"
    >
      <div className="mx-auto max-w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="text-center">
          <h2 className="reveal text-balance text-4xl font-bold leading-tight tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
            Our Group Companies
          </h2>
          <span
            aria-hidden="true"
            className="reveal mx-auto mt-5 block h-1.5 w-16 rounded-tr-full rounded-bl-full bg-(--navbar-accent)"
          />
          <p className="reveal mx-auto mt-6 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            Two licensed recruitment agencies, one shared network of employers
            across the Gulf, Europe and beyond.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 sm:mt-16 lg:grid-cols-2 lg:gap-10">
          {GROUP_COMPANIES.map((company) => {
            const license = company.facts.find(
              (f) => f.label === "License No.",
            )?.value;
            return (
              <Link
                key={company.id}
                href={groupCompanyHref(company.id)}
                className="reveal group flex flex-col overflow-hidden rounded-tr-[4rem] rounded-bl-[4rem] bg-stone-100 shadow-[0_20px_50px_rgba(49,38,29,0.08)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_30px_70px_rgba(49,38,29,0.2)] motion-reduce:hover:translate-y-0"
              >
                <div className="overflow-hidden">
                  <GroupOfficeScene
                    className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                    {...company.scene}
                  />
                </div>
                <div className="flex flex-1 flex-col px-7 py-8 sm:px-10 sm:py-10">
                  <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                    <HiOutlineMapPin
                      aria-hidden="true"
                      className="text-(--pinkLight)"
                    />
                    {company.country}
                  </p>
                  <h3 className="mt-3 text-balance text-2xl font-bold leading-tight text-stone-950 sm:text-3xl">
                    {company.name}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-stone-600">
                    {company.tagline}
                  </p>
                  <div className="mt-auto pt-8" />
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-300 pt-6">
                    {license ? (
                      <p className="text-sm text-stone-500">
                        License No.{" "}
                        <span className="font-bold text-stone-950">
                          {license}
                        </span>
                      </p>
                    ) : null}
                    <span className="inline-flex items-center gap-2 rounded-tr-2xl rounded-bl-2xl bg-(--navbar-surface) px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 group-hover:bg-(--pinkLight)">
                      View Company
                      <HiArrowRight
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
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
