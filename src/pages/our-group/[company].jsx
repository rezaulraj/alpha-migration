import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { HiArrowLeft, HiArrowRight, HiOutlineMapPin } from "react-icons/hi2";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import GroupOfficeScene from "@/components/illustrations/GroupOfficeScene";
import RoundedTwoCornerButton from "@/components/ui/RoundedTwoCornerButton";
import Seo from "@/components/seo/Seo";
import {
  GROUP_COMPANIES,
  findGroupCompany,
  groupCompanyHref,
} from "@/data/groupCompanies";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const DIAGONAL_BOTTOM_CLASS =
  "[clip-path:polygon(0_0,100%_0,100%_94%,0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]";

// Runs a section's animation, scoped to it. With reduced motion nothing runs
// and the markup's finished state is shown as is. Re-runs when the company
// changes, since moving between company pages keeps this component mounted.
function useSectionMotion(sectionRef, build, key) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const ctx = gsap.context(() => build(sectionRef.current), sectionRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

function revealOnScroll(trigger) {
  gsap.from(".reveal", {
    opacity: 0,
    y: 28,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: { trigger, start: "top 80%", once: true },
  });
}

function HeroSection({ company }) {
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);

  useSectionMotion(
    sectionRef,
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, delay: 0.1 })
        .from(".reveal", { opacity: 0, y: 30, duration: 0.8, stagger: 0.1 })
        .from(
          ".office-scene",
          { opacity: 0, y: 40, scale: 0.97, duration: 1 },
          0.15,
        )
        .from(".scene-sun", { y: 130, duration: 1.6 }, 0.3)
        .from(".scene-tuktuk", { x: -260, duration: 2 }, 0.5)
        .from(
          ".scene-light",
          { opacity: 0, duration: 0.3, stagger: 0.12 },
          1.2,
        );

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

      // The scene's loops run only while it is on screen.
      ScrollTrigger.create({
        trigger: sceneRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) =>
          isActive ? ambient.play() : ambient.pause(),
      });
    },
    company.id,
  );

  return (
    <div className="bg-white">
      <section
        ref={sectionRef}
        className={[
          "relative isolate overflow-hidden bg-[linear-gradient(115deg,#1d1611_0%,#31261d_55%,#4a3524_100%)]",
          DIAGONAL_BOTTOM_CLASS,
        ].join(" ")}
      >
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-24 -z-10 h-96 w-96 rounded-full border-[40px] border-(--navbar-accent)/5"
        />
        <div className="mx-auto grid max-w-full items-center gap-12 px-6 pt-32 pb-28 sm:px-10 lg:min-h-[46rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:px-16 lg:pb-36">
          <div className="max-w-3xl text-white">
            <nav aria-label="Breadcrumb" className="reveal">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-stone-300">
                <li>
                  <Link
                    href="/our-group/"
                    className="transition-colors hover:text-(--navbar-accent)"
                  >
                    Our Group
                  </Link>
                </li>
                <li aria-hidden="true" className="text-stone-500">
                  /
                </li>
                <li aria-current="page" className="text-white">
                  {company.country}
                </li>
              </ol>
            </nav>
            <p className="reveal mt-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.28em] text-(--navbar-accent) sm:text-base">
              <HiOutlineMapPin aria-hidden="true" />
              {company.country}
            </p>
            <h1 className="reveal mt-4 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              {company.name}
            </h1>
            <p className="reveal mt-6 max-w-2xl text-base leading-7 text-stone-100 sm:text-lg sm:leading-8">
              {company.tagline}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-4">
              <RoundedTwoCornerButton
                href="#about-company"
                className="bg-(--pinkLight)! px-7 py-4 hover:bg-(--pinkDark)!"
              >
                About the Company
              </RoundedTwoCornerButton>
              <RoundedTwoCornerButton
                href="/contact-us/"
                className="border border-white/25 bg-transparent! px-7 py-4 hover:bg-white/10!"
              >
                Contact Us
              </RoundedTwoCornerButton>
            </div>
          </div>

          <div
            ref={sceneRef}
            className="office-scene mx-auto w-full max-w-2xl overflow-hidden rounded-tr-[5rem] rounded-bl-[5rem] shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10"
          >
            <GroupOfficeScene className="block h-auto w-full" {...company.scene} />
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutSection({ company }) {
  const sectionRef = useRef(null);
  useSectionMotion(sectionRef, revealOnScroll, company.id);

  return (
    <section
      id="about-company"
      ref={sectionRef}
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto grid max-w-full gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 lg:px-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
            Our Group Company
          </p>
          <h2 className="reveal mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-stone-950 sm:text-4xl lg:text-5xl">
            About {company.name}
          </h2>
          <span
            aria-hidden="true"
            className="reveal mt-6 block h-1.5 w-16 rounded-tr-full rounded-bl-full bg-(--navbar-accent)"
          />
          {company.paragraphs.map((text, i) => (
            <p
              key={text}
              className={`reveal ${i === 0 ? "mt-8" : "mt-5"} text-base leading-8 text-stone-700 sm:text-lg`}
            >
              {text}
            </p>
          ))}
        </div>

        <aside className="lg:pt-10">
          <div className="reveal relative overflow-hidden rounded-tr-[3rem] rounded-bl-[3rem] bg-(--navbar-surface) px-7 py-9 text-white sm:px-10 lg:sticky lg:top-32">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-16 h-64 w-64 rounded-full border-[28px] border-(--navbar-accent)/10"
            />
            <p className="relative text-sm font-semibold uppercase tracking-[0.28em] text-(--navbar-accent)">
              Licensed Agency
            </p>
            <dl className="relative mt-7 grid gap-6">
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
              <div className="border-t border-white/15 pt-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                  Part of
                </dt>
                <dd className="mt-2 text-xl font-bold leading-snug">
                  Alpha Migrations Group
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}

function OtherCompaniesSection({ company }) {
  const sectionRef = useRef(null);
  useSectionMotion(sectionRef, revealOnScroll, company.id);
  const others = GROUP_COMPANIES.filter((c) => c.id !== company.id);

  return (
    <section ref={sectionRef} className="bg-stone-100">
      <div className="mx-auto max-w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="reveal text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
              Also in Our Group
            </p>
            <h2 className="reveal mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-stone-950 sm:text-4xl">
              Explore Our Other Group Company
            </h2>
          </div>
          <Link
            href="/our-group/"
            className="reveal group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-stone-700 transition-colors hover:text-stone-950"
          >
            <HiArrowLeft
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Our Group
          </Link>
        </div>

        <div className="mt-10 grid gap-8">
          {others.map((other) => (
            <Link
              key={other.id}
              href={groupCompanyHref(other.id)}
              className="reveal group grid overflow-hidden rounded-tr-[3rem] rounded-bl-[3rem] bg-white shadow-[0_20px_50px_rgba(49,38,29,0.08)] transition-shadow duration-500 hover:shadow-[0_28px_70px_rgba(49,38,29,0.18)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div className="overflow-hidden">
                <GroupOfficeScene
                  className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] md:h-full"
                  {...other.scene}
                />
              </div>
              <div className="flex flex-col justify-center px-7 py-9 sm:px-10 lg:px-14">
                <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                  <HiOutlineMapPin
                    aria-hidden="true"
                    className="text-(--pinkLight)"
                  />
                  {other.country}
                </p>
                <h3 className="mt-3 text-balance text-2xl font-bold leading-tight text-stone-950 sm:text-3xl">
                  {other.name}
                </h3>
                <p className="mt-4 text-base leading-7 text-stone-600">
                  {other.tagline}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-stone-950">
                  View Company
                  <HiArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GroupCompanyPage({ companyId }) {
  const company = findGroupCompany(companyId);
  const license = company.facts.find((f) => f.label === "License No.")?.value;

  return (
    <>
      <Seo
        title={`${company.name}, ${company.country}${license ? ` (${license})` : ""} | Alpha Migrations`}
        description={company.seoDescription}
        path={groupCompanyHref(company.id)}
      />
      <HeroSection company={company} />
      <AboutSection company={company} />
      <OtherCompaniesSection company={company} />
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: GROUP_COMPANIES.map((c) => ({ params: { company: c.id } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { companyId: params.company } };
}
