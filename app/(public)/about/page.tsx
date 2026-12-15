import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import { getAllCmsContent } from "@/lib/cms";
import { cn } from "@/lib/utils";
import { institution } from "@/config/institution";
import { FacultyCard } from "@/components/institution/FacultyCard";
import { faculty } from "@/config/faculty";

import {
  UniversityGatewayEmblem,
  NirfUniversityRankEmblem,
  StatePublicRankEmblem,
  TheWorldRankingsEmblem,
  NirfOverallRankEmblem,
  QuantitativeAnalysisEmblem,
  EconometricsModellingEmblem,
  FintechComputationalEmblem,
  StrategicVisionEmblem,
  PublicMissionEmblem,
  IntegrityPillarEmblem,
  OpennessPillarEmblem,
  QualityEducationPillarEmblem,
  SocietalWelfarePillarEmblem,
  FreedomInquiryPillarEmblem,
  ContinuousImprovementPillarEmblem,
  PublicFinanceDomainEmblem,
} from "@/components/ui/BespokeIcons";

export const metadata: Metadata = {
  title: "About the Centre | Centre for Budget Studies (CBS), CUSAT",
  description:
    "Institutional dossier of the Centre for Budget Studies, established in 2012 by Cochin University of Science and Technology (CUSAT). Vision, mission, CUSAT heritage, flagship M.Sc. programme, and research orientation.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const cms = await getAllCmsContent();
  const { about, vision_mission, cusat, programme, research, faculty: facultyCms } = cms;
  const statsList = about?.stats && about.stats.length > 0 ? about.stats : [
    { label: "Founding Year", value: "2012", helper: "Established by CUSAT" },
    { label: "NIRF 2025 Rank", value: "32nd", helper: "University Category (CUSAT)" },
    { label: "State Public Rank", value: "6th", helper: "Among State Public Universities" },
    { label: "Academic Batch", value: "2026–2028", helper: "26 Enrolled Students" },
  ];

  const cusatCards = (cusat?.statsCards || []).filter((c: any) => c.visible !== false);

  return (
    <div className="space-y-0 selection:bg-[var(--site-accent)] selection:text-[var(--site-btn-primary-text)]">
      {/* ── 1. EDITORIAL MASTHEAD & MONOGRAPH ────────────────────── */}
      <section className="bg-[var(--site-bg)] pt-32 pb-20 relative overflow-hidden border-b border-[var(--site-border)]">
        <div className="container-site relative z-10 max-w-5xl">
          {/* Breadcrumb / Category Tag */}
          <div className="flex items-center gap-2.5 text-xs text-[var(--site-text-subtle)] mb-6">
            <Link href="/" className="hover:text-[var(--site-text)] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--site-accent)] font-semibold">Institutional Profile &amp; Dossier</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--site-surface-hover)] border border-[var(--site-border)] text-[var(--site-text)] text-xs font-semibold tracking-wider uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--site-accent)]" />
            <span>{about?.badge || "CENTRE FOR BUDGET STUDIES · ESTD. 2012 · CUSAT"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--site-text)] tracking-tight leading-[1.08] mb-6">
            {about?.title || "Pioneering Fiscal Governance & Budgetary Science in India"}
          </h1>

          <p className="text-base sm:text-xl text-[var(--site-text-muted)] leading-relaxed font-normal max-w-3xl">
            {about?.description || "Established in 2012 by Cochin University of Science and Technology (CUSAT), the Centre for Budget Studies is dedicated to advancing empirical knowledge in budgetary processes, public financial management, and their profound implications for governance."}
          </p>

          {/* Quick Monograph Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 mt-10 border-t border-[var(--site-border)]">
            {statsList.map((stat: any, i: number) => (
              <div key={i} className="p-4 rounded-xl bg-[var(--site-surface)] border border-[var(--site-border)] shadow-xs">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--site-text-subtle)] block">
                  {stat.label}
                </span>
                <span className="text-2xl font-black text-[var(--site-accent)] font-mono mt-1 block">
                  {stat.value}
                </span>
                {stat.helper && (
                  <span className="text-[11px] text-[var(--site-text-muted)]">{stat.helper}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. CHAPTER 1: INSTITUTIONAL ORIGINS & MANDATE ───────── */}
      <section className="section-py bg-[var(--site-bg-alt)] border-b border-[var(--site-border)]" id="mandate">
        <div className="container-site max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <div className="w-10 h-1 bg-[var(--site-accent)] rounded-full mb-3" />
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
                  {about?.mandateTitle || "The Mandate of the Centre for Budget Studies"}
                </h2>
              </div>

              {(about?.paragraphs && about.paragraphs.length > 0
                ? about.paragraphs
                : [
                    "The Centre for Budget Studies (CBS), established in 2012 by Cochin University of Science and Technology (CUSAT), is a pioneering institution dedicated to studying budgetary processes, fiscal management and their implications for governance in India.",
                    "Through its flagship M.Sc. programme, the Centre provides advanced training in quantitative analysis, econometrics and financial technology, emphasizing research excellence and community engagement.",
                  ]
              ).map((paragraph: string, idx: number) => (
                <p key={idx} className="text-base text-[var(--site-text-muted)] leading-relaxed font-normal">
                  {paragraph}
                </p>
              ))}

              {/* Quotation / Principle Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[var(--site-surface)] border-l-4 border-l-[var(--site-accent)] border border-[var(--site-border)] space-y-3 shadow-sm">
                <p className="text-sm sm:text-base font-serif italic text-[var(--site-text)] leading-relaxed">
                  &ldquo;By fostering a safe environment that encourages freedom of inquiry and continuous improvement, the Centre aims to overcome challenges through strategic planning and innovation, ultimately positioning itself as a leader in budget studies and fiscal governance in India.&rdquo;
                </p>
                <div className="text-xs font-semibold text-[var(--site-accent)] uppercase tracking-wider">
                  — CBS Institutional Charter &amp; Statement of Purpose
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              {/* Quick Profile Summary Card */}
              <div className="p-6 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-4 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[var(--site-accent)]/15 text-[var(--site-accent)] flex items-center justify-center">
                  <UniversityGatewayEmblem size={22} />
                </div>
                <h3 className="text-base font-bold text-[var(--site-text)]">Centre Profile Summary</h3>
                <ul className="space-y-3 text-xs text-[var(--site-text-muted)]">
                  <li className="flex justify-between pb-2 border-b border-[var(--site-border)]">
                    <span className="text-[var(--site-text-subtle)]">Established</span>
                    <span className="font-semibold text-[var(--site-text)]">2012</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-[var(--site-border)]">
                    <span className="text-[var(--site-text-subtle)]">Parent University</span>
                    <span className="font-semibold text-[var(--site-text)]">CUSAT</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-[var(--site-border)]">
                    <span className="text-[var(--site-text-subtle)]">Specialization</span>
                    <span className="font-semibold text-[var(--site-text)]">Budget Studies</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-[var(--site-border)]">
                    <span className="text-[var(--site-text-subtle)]">Governance Tiers</span>
                    <span className="font-semibold text-[var(--site-accent)]">National · State · Local</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-[var(--site-text-subtle)]">Flagship Degree</span>
                    <span className="font-semibold text-[var(--site-text)]">M.Sc. Programme</span>
                  </li>
                </ul>
              </div>

              {/* Our Class Callout */}
              <div className="p-6 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-3 shadow-xs">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--site-accent)]">
                  Class of 2026–2028
                </span>
                <h3 className="text-base font-bold text-[var(--site-text)]">Our Class</h3>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed font-normal">
                  26 students selected through competitive university evaluation, undergoing intensive instruction in quantitative methods, econometrics, and fiscal systems.
                </p>
                <Link
                  href="/#our-batch"
                  className="btn-primary text-xs py-2 px-3.5 inline-flex items-center gap-1.5 mt-2"
                >
                  <span>Meet the 26 Students</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. CUSAT UNIVERSITY HERITAGE & STANDING ───────────── */}
      <section className="section-py bg-[var(--site-bg)] border-b border-[var(--site-border)]" id="cusat-heritage">
        <div className="container-site max-w-5xl space-y-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
                {cusat?.title || "Cochin University of Science and Technology (CUSAT)"}
              </h2>
              <p className="text-base text-[var(--site-text-muted)] leading-relaxed font-normal">
                {cusat?.description || "The University of Cochin was reconstituted as Cochin University of Science and Technology (CUSAT) in February 1986, with the objective of promoting graduate and postgraduate studies and advanced research in Applied Sciences, Technology, Industry, Commerce, Management and Social Sciences."}
              </p>
            </div>

            {/* Official CUSAT Logo */}
            <div className="shrink-0 self-start md:self-center">
              <Image
                src={cusat?.logoUrl || "/images/cusat-logo.png"}
                alt="Cochin University of Science and Technology (CUSAT) Official Seal"
                width={140}
                height={140}
                className="h-24 sm:h-28 w-auto object-contain"
                priority
              />
            </div>
          </div>

          {/* CUSAT Accolades & NIRF Grid */}
          {cusatCards.length > 0 && (
            <div className={cn(
              "grid gap-5",
              cusatCards.length === 1 ? "grid-cols-1" :
              cusatCards.length === 2 ? "grid-cols-1 sm:grid-cols-2" :
              cusatCards.length === 3 ? "grid-cols-1 sm:grid-cols-3" :
              "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            )}>
              {cusatCards.map((card: any) => (
                <div
                  key={card.id || card.title}
                  className="p-6 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] shadow-xs space-y-2 hover:border-[var(--site-accent)]/50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--site-accent)]/15 text-[var(--site-accent)] flex items-center justify-center">
                    <NirfUniversityRankEmblem size={18} />
                  </div>
                  <div className="text-3xl font-black text-[var(--site-accent)] font-mono">{card.value}</div>
                  <h4 className="text-sm font-bold text-[var(--site-text)]">{card.title}</h4>
                  <p className="text-xs text-[var(--site-text-subtle)] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Research Funding & Recruiter Talent Ecosystem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {cusat?.researchCard?.visible !== false && (
              <div className="p-8 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-4 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <PublicFinanceDomainEmblem size={20} />
                </div>
                <h3 className="text-lg font-bold text-[var(--site-text)]">
                  {cusat?.researchCard?.title || "Sponsored Research & Academic Collaborations"}
                </h3>
                <p className="text-sm text-[var(--site-text-muted)] leading-relaxed font-normal">
                  {cusat?.researchCard?.description || "The University has established collaborations with reputed universities and institutions worldwide and hosts numerous national and international academic discussions, seminars and workshops every year. Its research activities receive support and funding from central government agencies such as UGC, DST, DBT and MHRD, as well as international research partners through various Memoranda of Understanding (MoUs)."}
                </p>
                {cusat?.researchCard?.tags && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {cusat.researchCard.tags.map((agency: string) => (
                      <span
                        key={agency}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--site-surface-hover)] border border-[var(--site-border)] text-[var(--site-text)]"
                      >
                        {agency}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {cusat?.recruiterCard?.visible !== false && (
              <div className="p-8 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-4 flex flex-col justify-between shadow-xs">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--site-accent)]/15 text-[var(--site-accent)] flex items-center justify-center">
                    <FintechComputationalEmblem size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--site-text)]">
                    {cusat?.recruiterCard?.title || "Industry-Ready Graduates"}
                  </h3>
                  <p className="text-sm text-[var(--site-text-muted)] leading-relaxed font-normal">
                    {cusat?.recruiterCard?.description || "For recruiters, CUSAT provides access to an exceptional talent pool, with a strong record of successful campus placements and graduates equipped with cutting-edge knowledge and industry-ready skills across technology, engineering, commerce and management, prepared to excel in a globally competitive professional environment."}
                  </p>
                </div>
                <div className="pt-4 border-t border-[var(--site-border)] flex items-center justify-between">
                  {cusat?.recruiterCard?.extVisible !== false && (
                    <a
                      href={cusat?.recruiterCard?.extUrl || "https://cusat.ac.in"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[var(--site-accent)] hover:underline font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>{cusat?.recruiterCard?.extLabel || "cusat.ac.in"}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. CHAPTER 3: THE FLAGSHIP M.SC. PROGRAMME ───────────── */}
      <section className="section-py bg-[var(--site-bg-alt)] border-b border-[var(--site-border)]" id="programme">
        <div className="container-site max-w-5xl space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="w-10 h-1 bg-[var(--site-accent)] rounded-full mb-3" />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
              {programme?.title || "Flagship M.Sc. Programme"}
            </h2>
            <p className="text-base text-[var(--site-text-muted)] leading-relaxed font-normal">
              {programme?.description ||
                "Through its flagship M.Sc. programme, the Centre provides advanced training in quantitative analysis, econometrics and financial technology, emphasizing research excellence and community engagement."}
            </p>
          </div>

          {/* Three Pedagogical Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-4 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[var(--site-accent)]/15 text-[var(--site-accent)] flex items-center justify-center">
                <QuantitativeAnalysisEmblem size={22} />
              </div>
              <h3 className="text-base font-bold text-[var(--site-text)]">Quantitative Analysis</h3>
              <p className="text-xs text-[var(--site-text-muted)] leading-relaxed font-normal">
                Advanced mathematical modeling, optimization techniques, and macroeconomic frameworks designed to quantify state and union revenue trajectories, public expenditure priorities, and fiscal health.
              </p>
              <div className="pt-2 text-[11px] font-mono text-[var(--site-accent)]">
                Pillar 01 · Mathematical Rigor
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-4 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <EconometricsModellingEmblem size={22} />
              </div>
              <h3 className="text-base font-bold text-[var(--site-text)]">Applied Econometrics</h3>
              <p className="text-xs text-[var(--site-text-muted)] leading-relaxed font-normal">
                Empirical evaluation of real-world budget datasets, panel regression, time-series forecasting, and structural equation modeling applied to intergovernmental transfers and tax policy.
              </p>
              <div className="pt-2 text-[11px] font-mono text-blue-600 dark:text-blue-400">
                Pillar 02 · Empirical Modeling
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-4 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <FintechComputationalEmblem size={22} />
              </div>
              <h3 className="text-base font-bold text-[var(--site-text)]">Financial Technology</h3>
              <p className="text-xs text-[var(--site-text-muted)] leading-relaxed font-normal">
                Modern computational tools, digital public financial management (PFM) architectures, and data-driven FinTech platforms enabling agile, transparent, and auditable budgetary governance.
              </p>
              <div className="pt-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                Pillar 03 · Computational FinTech
              </div>
            </div>
          </div>

          {/* Key Programme Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-1 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--site-text-subtle)]">
                Programme Duration
              </span>
              <p className="text-base font-bold text-[var(--site-text)]">{programme?.duration || "2 Years (4 Semesters)"}</p>
              <p className="text-xs text-[var(--site-text-muted)]">Full-time residential postgraduate instruction</p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-1 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--site-text-subtle)]">
                Class Size
              </span>
              <p className="text-base font-bold text-[var(--site-text)]">{programme?.intake || "26 Enrolled Students"}</p>
              <p className="text-xs text-[var(--site-text-muted)]">Academic Batch 2026–2028</p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-1 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--site-text-subtle)]">
                Eligibility Standard
              </span>
              <p className="text-base font-bold text-[var(--site-text)] truncate" title={programme?.eligibility || "Quantitative Economics / Mathematics / Commerce"}>
                {programme?.eligibility || "Bachelor's with University Evaluation"}
              </p>
              <p className="text-xs text-[var(--site-text-muted)]">Quantitative Economics, Math, Commerce</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. CHAPTER 4: VISION, MISSION & INSTITUTIONAL VALUES ── */}
      <section className="section-py bg-[var(--site-bg)] border-b border-[var(--site-border)]" id="vision-values">
        <div className="container-site max-w-5xl space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="w-10 h-1 bg-[var(--site-accent)] rounded-full mb-3" />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
              Vision, Strategic Mission &amp; Core Values
            </h2>
          </div>

          {/* Dual Vision & Mission Statements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] shadow-sm space-y-4 hover:border-[var(--site-accent)]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[var(--site-accent)]/15 text-[var(--site-accent)] flex items-center justify-center">
                <StrategicVisionEmblem size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--site-text)]">Institutional Vision</h3>
              <p className="text-sm text-[var(--site-text-muted)] leading-relaxed font-normal">
                {vision_mission.vision ||
                  "Its vision is to establish itself as a Centre of Excellence in teaching, research and community outreach within the next decade."}
              </p>
              <div className="pt-2 text-xs font-mono text-[var(--site-accent)]">
                Ten-Year Horizon: Centre of Excellence
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] shadow-sm space-y-4 hover:border-[#a81d34]/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#a81d34]/20 text-[#a81d34] dark:text-[#f87171] flex items-center justify-center">
                <PublicMissionEmblem size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--site-text)]">Strategic Mission</h3>
              <p className="text-sm text-[var(--site-text-muted)] leading-relaxed font-normal">
                {vision_mission.mission ||
                  "To achieve this, CBS is committed to academic scholarship, rigorous research and meaningful social engagement while upholding institutional integrity, openness to knowledge and change, quality education and societal welfare. By fostering a safe environment that encourages freedom of inquiry and continuous improvement, the Centre aims to overcome challenges through strategic planning and innovation, ultimately positioning itself as a leader in budget studies and fiscal governance in India."}
              </p>
              <div className="pt-2 text-xs font-mono text-[#a81d34] dark:text-[#f87171]">
                Empirical Scholarship · Societal Welfare
              </div>
            </div>
          </div>

          {/* Five Pillars of Core Commitments */}
          <div className="p-8 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-6 shadow-xs">
            <h3 className="text-base font-bold text-[var(--site-text)] tracking-wide">
              Core Commitments Defining CBS Governance
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1120px]">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--site-text)]">
                  <IntegrityPillarEmblem size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>Institutional Integrity</span>
                </div>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed pl-5 font-normal">
                  Upholding ethical rigor, transparent methodologies, and uncompromised intellectual honesty in all academic analyses.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--site-text)]">
                  <OpennessPillarEmblem size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>Openness to Knowledge &amp; Change</span>
                </div>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed pl-5 font-normal">
                  Embracing new economic frameworks, computational paradigms, and evolving fiscal policies across federal and state levels.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--site-text)]">
                  <QualityEducationPillarEmblem size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>Quality Education</span>
                </div>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed pl-5 font-normal">
                  Delivering cutting-edge training in quantitative analysis, econometrics, and FinTech to create high-performing economists.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--site-text)]">
                  <SocietalWelfarePillarEmblem size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>Societal Welfare</span>
                </div>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed pl-5 font-normal">
                  Anchoring budget analysis in social equity, poverty eradication, public health, education, and human development priorities.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--site-text)]">
                  <FreedomInquiryPillarEmblem size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>Freedom of Inquiry</span>
                </div>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed pl-5 font-normal">
                  Fostering a safe, intellectually curious environment that welcomes critical debate, rigorous questioning, and innovative thinking.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--site-text)]">
                  <ContinuousImprovementPillarEmblem size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>Continuous Improvement</span>
                </div>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed pl-5 font-normal">
                  Overcoming institutional challenges through deliberate strategic planning, modernization, and evidence-driven development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CHAPTER 5: RESEARCH ORIENTATION & DOMAINS ─────────── */}
      <section className="section-py bg-[var(--site-bg-alt)] border-b border-[var(--site-border)]" id="research">
        <div className="container-site max-w-5xl space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="w-10 h-1 bg-[var(--site-accent)] rounded-full mb-3" />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
              {research?.title || "Research Orientation & Community Outreach"}
            </h2>
            <p className="text-base text-[var(--site-text-muted)] leading-relaxed font-normal">
              {research?.description ||
                "Scholarly inquiry at CBS focuses on closing the gap between academic economic models and practical public budgeting across local, state, and national tiers."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {(research?.areas && research.areas.length > 0 ? research.areas : institution.researchAreas).map((area: any, idx: number) => (
              <div
                key={area.title}
                className="p-7 rounded-2xl bg-[var(--site-surface)] border border-[var(--site-border)] space-y-3 hover:border-[var(--site-accent)]/40 transition-colors shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-[var(--site-surface-hover)] border border-[var(--site-border)] flex items-center justify-center text-[var(--site-accent)]">
                    <PublicFinanceDomainEmblem size={18} />
                  </div>
                  <span className="text-xs font-mono text-[var(--site-text-subtle)]">Domain 0{idx + 1}</span>
                </div>
                <h3 className="text-base font-bold text-[var(--site-text)] pt-1">{area.title}</h3>
                <p className="text-xs text-[var(--site-text-muted)] leading-relaxed font-normal">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. CHAPTER 6: FACULTY & INSTITUTIONAL LEADERSHIP ──── */}
      <section className="section-py bg-[var(--site-bg)] border-b border-[var(--site-border)]" id="faculty">
        <div className="container-site max-w-5xl space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="w-10 h-1 bg-[var(--site-accent)] rounded-full mb-3" />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
              {facultyCms?.title || "Faculty & Institutional Leadership"}
            </h2>
            <p className="text-base text-[var(--site-text-muted)] leading-relaxed font-normal">
              {facultyCms?.description ||
                "Distinguished university leaders, senior professors, and academic mentors guiding the students of the Centre for Budget Studies."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1120px]">
            {(facultyCms?.members && facultyCms.members.length > 0 ? facultyCms.members : faculty)
              .filter((member: any) => !member.isHidden)
              .map((member: any) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CHAPTER 7: ACADEMIC BATCH 2026–2028 DIRECTORY ────── */}
      <section className="section-py bg-[var(--site-bg-alt)]" id="our-batch">
        <div className="container-site max-w-5xl">
          <div className="p-8 sm:p-12 rounded-3xl bg-[var(--site-surface)] border border-[var(--site-border)] relative overflow-hidden shadow-md space-y-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--site-accent)]">
                Academic Batch 2026–2028
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--site-text)] tracking-tight">
                The Students Behind CBS CUSAT
              </h2>
              <p className="text-sm text-[var(--site-text-muted)] leading-relaxed font-normal">
                CBS CUSAT represents the 26 students of Academic Batch 2026–2028. Trained in quantitative analysis, econometrics, and financial technology, these students represent the future of evidence-based public economics and fiscal leadership in India.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[var(--site-border)]">
              <Link
                href="/#our-batch"
                className="btn-primary text-xs uppercase tracking-wider py-3 px-6 flex items-center gap-2 shadow-sm"
              >
                <span>View Full Batch Directory (26 Students)</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/students"
                className="btn-outline text-xs uppercase tracking-wider py-3 px-6"
              >
                <span>Browse Student Profiles</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
