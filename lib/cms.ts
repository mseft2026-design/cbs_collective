import {
  SectionKey,
  SectionContentMap,
  SectionMeta,
  HeroContent,
  AboutContent,
  CusatContent,
  VisionMissionContent,
  AchievementsContent,
  ProgrammeContent,
  CurriculumContent,
  ResearchContent,
  FacultyContent,
  AnnouncementContent,
  FooterContent,
  HeaderContent,
} from "@/types/cms";
import { institution } from "@/config/institution";
import { faculty } from "@/config/faculty";
import { curriculum } from "@/config/curriculum";
import { createClient } from "@/lib/supabase/server";

export const CMS_SECTIONS: SectionMeta[] = [
  {
    key: "header",
    name: "Header & Navigation",
    description: "Navbar logo, brand title, navigation links, and header button",
    iconName: "PanelTop",
  },
  {
    key: "hero",
    name: "Hero Section",
    description: "Main banner, headline, tagline, and call to action",
    iconName: "Sparkles",
  },
  {
    key: "about",
    name: "About Centre",
    description: "Institutional overview, description, and key statistics",
    iconName: "Building2",
  },
  {
    key: "cusat",
    name: "CUSAT University Heritage",
    description: "Parent university profile, rankings, research funding, and recruiter access",
    iconName: "Landmark",
  },
  {
    key: "vision_mission",
    name: "Vision & Mission",
    description: "Core statements and institutional pillars",
    iconName: "Compass",
  },
  {
    key: "achievements",
    name: "Achievements & Milestones",
    description: "Historical timeline of Centre accomplishments",
    iconName: "Trophy",
  },
  {
    key: "programme",
    name: "Academic Programme",
    description: "Degree details, intake, eligibility, and outcomes",
    iconName: "GraduationCap",
  },
  {
    key: "curriculum",
    name: "Curriculum & Semesters",
    description: "Semester breakdown and course modules",
    iconName: "BookOpenCheck",
  },
  {
    key: "technical_skills",
    name: "Skills (Technical & Soft)",
    description: "Technical tools, logos, and soft skills displayed in the Skills section",
    iconName: "Cpu",
  },
  {
    key: "internship_experience",
    name: "Internship Experience",
    description: "Partner organisations, categories, and capstone project areas",
    iconName: "Briefcase",
  },
  {
    key: "faculty",
    name: "Faculty Profiles",
    description: "Academic staff, specialisations, and credentials",
    iconName: "Users",
  },
  {
    key: "announcements",
    name: "Announcements Banner",
    description: "Notice bar for events, admissions, and alerts",
    iconName: "Megaphone",
  },
  {
    key: "footer",
    name: "Footer & Official Info",
    description: "Official address, contact details, and links",
    iconName: "Footprints",
  },
];

export const DEFAULT_CMS_CONTENT: SectionContentMap = {
  header: {
    logoUrl: "/images/cbs-logo.png",
    brandTitle: "CBS CUSAT",
    brandSubtitle: "Academic Batch 2026–2028 · CUSAT",
    navLinks: [
      { id: "nav-home", label: "Home", href: "/", sectionId: "", visible: true, order: 1 },
      { id: "nav-about", label: "About CBS", href: "/about", sectionId: "about", visible: true, order: 2 },
      { id: "nav-cusat", label: "About CUSAT", href: "/#cusat", sectionId: "cusat", visible: true, order: 3 },
      { id: "nav-programme", label: "Programme", href: "/#programme", sectionId: "programme", visible: true, order: 4 },
      { id: "nav-skills", label: "Technical Skills", href: "/#technical-skills", sectionId: "technical-skills", visible: true, order: 5 },
      { id: "nav-internships", label: "Internship Experience", href: "/#internship-experience", sectionId: "internship-experience", visible: true, order: 6 },
      { id: "nav-faculty", label: "Faculty & Leadership", href: "/#faculty", sectionId: "faculty", visible: true, order: 7 },
      { id: "nav-batch", label: "Our Batch", href: "/#our-batch", sectionId: "our-batch", visible: true, order: 8 },
    ],
    ctaText: "Meet Students",
    ctaUrl: "/#our-batch",
    ctaVisible: true,
    showAdminLink: true,
  },
  hero: {
    badge: "Academic Batch 2026–2028",
    title: "Pioneering Budget Studies & Fiscal Governance",
    titleHighlight: "CBS CUSAT · Batch 2026–2028",
    subtitle: "Cochin University of Science and Technology (CUSAT)",
    description:
      "The Centre for Budget Studies (CBS), established in 2012 by Cochin University of Science and Technology (CUSAT), is a pioneering institution dedicated to studying budgetary processes, fiscal management and their implications for governance in India.",
    bgImageUrl: "",
    overlayOpacity: 70,
    primaryBtnText: "Meet Our Students",
    primaryBtnLink: "#our-batch",
    secondaryBtnText: "Discover CBS",
    secondaryBtnLink: "/about",
  },
  about: {
    badge: "CENTRE FOR BUDGET STUDIES · ESTD. 2012 · CUSAT",
    title: "Pioneering Fiscal Governance & Budgetary Science in India",
    description:
      "Established in 2012 by Cochin University of Science and Technology (CUSAT), the Centre for Budget Studies is dedicated to advancing empirical knowledge in budgetary processes, public financial management, and their profound implications for governance.",
    paragraphs: [
      "The Centre for Budget Studies (CBS), established in 2012 by Cochin University of Science and Technology (CUSAT), is a pioneering institution dedicated to studying budgetary processes, fiscal management and their implications for governance in India. As one of the few institutions in the country specializing in budget studies, CBS aims to address gaps in budgeting practices at the national, state and local levels.",
      "Through its flagship M.Sc. programme, the Centre provides advanced training in quantitative analysis, econometrics and financial technology, emphasizing research excellence and community engagement. Its vision is to establish itself as a Centre of Excellence in teaching, research and community outreach within the next decade.",
      "Cochin University of Science and Technology (CUSAT) was reconstituted in February 1986 to promote advanced research across applied sciences, technology, commerce, and social sciences. In the NIRF India Rankings 2025, CUSAT secured the 32nd rank in the university category, 50th in the overall category and 6th among state public universities, featured among the top 1,500 universities globally in Times Higher Education World University Rankings.",
    ],
    stats: [
      { label: "Founding Year", value: "2012", helper: "Established by CUSAT" },
      { label: "NIRF 2025 Rank", value: "32nd", helper: "University Category (CUSAT)" },
      { label: "State Public Rank", value: "6th", helper: "Among State Public Universities" },
      { label: "Academic Batch", value: "2026–2028", helper: "26 Enrolled Students" },
    ],
  },
  cusat: {
    title: "Cochin University of Science and Technology (CUSAT)",
    description:
      "The University of Cochin was reconstituted as Cochin University of Science and Technology (CUSAT) in February 1986, with the objective of promoting graduate and postgraduate studies and advanced research in Applied Sciences, Technology, Industry, Commerce, Management and Social Sciences.",
    logoUrl: "/images/cusat-logo.png",
    statsOrder: "before_cards",
    statsCards: [
      {
        id: "stat-nirf-univ",
        value: "32nd",
        title: "NIRF University Category",
        description: "National Institutional Ranking Framework (NIRF) India Rankings 2025.",
        icon: "award",
        visible: true,
        order: 1,
      },
      {
        id: "stat-state-public",
        value: "6th",
        title: "State Public Universities",
        description: "Ranked 6th nationwide among state public universities in NIRF 2025.",
        icon: "shield",
        visible: true,
        order: 2,
      },
      {
        id: "stat-world-rank",
        value: "Top 1,500",
        title: "World University Rankings",
        description: "Featured in Times Higher Education World Rankings since 2017 & QS World Rankings.",
        icon: "globe",
        visible: true,
        order: 3,
      },
      {
        id: "stat-nirf-overall",
        value: "50th",
        title: "NIRF Overall Category",
        description: "Comprehensive national ranking across all Indian higher education institutions.",
        icon: "building",
        visible: true,
        order: 4,
      },
    ],
    researchCard: {
      visible: true,
      title: "Sponsored Research & Academic Collaborations",
      description:
        "CUSAT receives research funding from national agencies including UGC, DST, and DBT (to be verified), and hosts national and international academic seminars and workshops.",
      tags: [],
    },
    recruiterCard: {
      visible: true,
      title: "Graduate Recruitment & Placements",
      description:
        "CUSAT graduates work across technology, engineering, commerce, management, and public policy roles.",
      btnText: "About the Centre",
      btnUrl: "/about",
      btnVisible: true,
      extLabel: "cusat.ac.in",
      extUrl: "https://cusat.ac.in",
      extVisible: true,
    },
  },
  vision_mission: {
    badge: "Guiding Principles",
    title: "Vision & Strategic Mission",
    vision:
      "To establish itself as a Centre of Excellence in teaching, research and community outreach within the next decade, positioning itself as a leader in budget studies and fiscal governance in India.",
    mission:
      "CBS is committed to academic scholarship, rigorous research and meaningful social engagement while upholding institutional integrity, openness to knowledge and change, quality education and societal welfare. By fostering a safe environment that encourages freedom of inquiry and continuous improvement, the Centre aims to overcome challenges through strategic planning and innovation, ultimately positioning itself as a leader in budget studies and fiscal governance in India.",
    pillars: [
      {
        title: "Centre of Excellence",
        description:
          "Establishing CBS as a national leader in teaching, research, and community outreach within the next decade.",
      },
      {
        title: "Quantitative & FinTech Rigor",
        description:
          "Providing advanced training in quantitative analysis, econometrics, and financial technology for public finance.",
      },
      {
        title: "Societal Welfare & Integrity",
        description:
          "Upholding institutional integrity, openness to knowledge, freedom of inquiry, quality education, and societal welfare.",
      },
    ],
  },
  achievements: {
    badge: "Milestones",
    title: "Institutional Milestones & Impact",
    description: "Foundational moments defining CUSAT's legacy and the pioneering journey of CBS.",
    items: institution.achievements,
  },
  programme: {
    badge: "Academic Excellence",
    title: "Flagship Postgraduate Programme",
    degreeName: "M.Sc. Econometrics and Financial Technology",
    duration: "2 Years (4 Semesters)",
    intake: "26 Students (Academic Batch 2026–2028)",
    eligibility:
      "Bachelor's degree with university qualification in Quantitative Economics, Mathematics, Commerce, or allied disciplines.",
    description:
      "Through its flagship M.Sc. programme, the Centre provides advanced training in quantitative analysis, econometrics and financial technology, emphasizing research excellence and community engagement.",
    learningOutcomes: institution.programmeObjectives,
  },
  curriculum: {
    badge: "Structure",
    title: "Academic Curriculum & Focus Tracks",
    description:
      "Advanced coursework balancing theoretical public economics, quantitative econometrics, and financial technology applications.",
    semesters: curriculum.semesters,
  },
  technical_skills: {
    title: "Technical Skills",
    subtitle: "",
    skills: [
      { id: "skill-ibm-spss", name: "IBM SPSS", logoUrl: "/images/skills/ibm-spss.svg", order: 1 },
      { id: "skill-r", name: "R", logoUrl: "/images/skills/r-lang.svg", order: 2 },
      { id: "skill-numpy", name: "NumPy", logoUrl: "/images/skills/numpy.svg", order: 3 },
      { id: "skill-pandas", name: "pandas", logoUrl: "/images/skills/pandas.svg", order: 4 },
      { id: "skill-excel", name: "Microsoft Excel", logoUrl: "/images/skills/excel.svg", order: 5 },
      { id: "skill-powerpoint", name: "Microsoft PowerPoint", logoUrl: "/images/skills/powerpoint.svg", order: 6 },
      { id: "skill-word", name: "Microsoft Word", logoUrl: "/images/skills/word.svg", order: 7 },
      { id: "skill-canva", name: "Canva", logoUrl: "/images/skills/canva.svg", order: 8 },
      { id: "skill-gretl", name: "Gretl", logoUrl: "/images/skills/gretl.png", order: 9 },
      { id: "skill-github", name: "GitHub", logoUrl: "/images/skills/github.svg", invertInDark: true, order: 10 },
    ],
    softSkillsTitle: "Soft Skills",
    softSkillsSubtitle:
      "Core analytical, problem-solving, communication, and collaborative competencies.",
    softSkillsHidden: false,
    softSkills: [
      { id: "soft-analytical", name: "Analytical & Critical Thinking", icon: "Brain", order: 1 },
      { id: "soft-problem-solving", name: "Problem Solving", icon: "Lightbulb", order: 2 },
      { id: "soft-communication", name: "Communication & Presentation", icon: "Presentation", order: 3 },
      { id: "soft-teamwork", name: "Teamwork & Collaboration", icon: "Users", order: 4 },
      { id: "soft-adaptability", name: "Adaptability & Learning Agility", icon: "Compass", order: 5 },
    ],
  },
  internship_experience: {
    title: "Internship Experience",
    subtitle: "CBS students have previously interned at these organisations.",
    categories: [
      {
        id: "cat-policy-making",
        name: "Policy Making",
        order: 1,
        organisations: [
          { id: "org-rbi", name: "Reserve Bank of India", logoUrl: "/images/internships/rbi.png", order: 1 },
          { id: "org-mea", name: "Government of India — Ministry of External Affairs", logoUrl: "/images/internships/mea.png", order: 2 },
          { id: "org-mospi", name: "Government of India — Ministry of Statistics and Programme Implementation", logoUrl: "/images/internships/mospi.png", order: 3 },
          { id: "org-des-kerala", name: "Department of Economics & Statistics (Kerala)", logoUrl: "/images/internships/des-kerala.png", order: 4 },
        ],
      },
      {
        id: "cat-core-banking",
        name: "Core Banking",
        order: 2,
        organisations: [
          { id: "org-sbi", name: "State Bank of India (SBI)", logoUrl: "/images/internships/sbi.png", order: 1 },
          { id: "org-canara-bank", name: "Canara Bank", logoUrl: "/images/internships/canara-bank.png", order: 2 },
          { id: "org-south-indian-bank", name: "South Indian Bank", logoUrl: "/images/internships/south-indian-bank.png", order: 3 },
        ],
      },
      {
        id: "cat-corporate-financial",
        name: "Corporate & Financial Services",
        order: 3,
        organisations: [
          { id: "org-jethur", name: "Jethur", logoUrl: "/images/internships/jethur.png", order: 1 },
          { id: "org-synthite", name: "SynThite", logoUrl: "/images/internships/synthite.png", order: 2 },
          { id: "org-amphenol-fci", name: "Amphenol FCI", logoUrl: "/images/internships/amphenol-fci.png", order: 3 },
          { id: "org-radiant-acemoney", name: "Radiant Acemoney", logoUrl: "/images/internships/radiant-acemoney.png", order: 4 },
          { id: "org-sajeev-ajith", name: "Sajeev & Ajith", logoUrl: "/images/internships/sajeev-ajith.png", order: 5 },
        ],
      },
      {
        id: "cat-financial-advisory",
        name: "Financial Advisory Services",
        order: 4,
        organisations: [
          { id: "org-sharewealth", name: "Sharewealth", logoUrl: "/images/internships/sharewealth.png", order: 1 },
          { id: "org-stockholding", name: "StockHolding", logoUrl: "/images/internships/stockholding.png", order: 2 },
          { id: "org-geojit", name: "Geojit", logoUrl: "/images/internships/geojit.png", order: 3 },
        ],
      },
    ],
    capstoneTitle: "Industry-Guided Capstone Projects",
    capstoneAreas: [
      { id: "cap-capital-markets", title: "Capital Markets & Investments", icon: "TrendingUp", order: 1 },
      { id: "cap-banking-credit", title: "Banking & Credit Risk", icon: "ShieldCheck", order: 2 },
      { id: "cap-macroeconomics", title: "Macroeconomics & Policy", icon: "Calculator", order: 3 },
      { id: "cap-fintech", title: "FinTech & Inclusion", icon: "Cpu", order: 4 },
      { id: "cap-alternative-assets", title: "Alternative Assets", icon: "Sprout", order: 5 },
      { id: "cap-insurance", title: "Insurance & Reporting", icon: "Umbrella", order: 6 },
    ],
  },
  research: {
    badge: "Research Domains",
    title: "Research Domains",
    description:
      "Rigorous academic scholarship addressing budgetary practices, quantitative analytics, and fiscal governance in India.",
    areas: institution.researchAreas,
  },
  faculty: {
    badge: "Mentorship",
    title: "Academic Mentorship & Leadership",
    description:
      "Experienced academicians and research supervisors guiding the Academic Batch 2026–2028.",
    members: faculty,
  },
  announcements: {
    enabled: true,
    badge: "Class of 2026–2028",
    message: "CBS CUSAT · Academic Batch 2026–2028 at Centre for Budget Studies, CUSAT.",
    linkText: "Meet the Students",
    linkUrl: "#our-batch",
  },
  footer: {
    logoUrl: "/images/cbs-logo.png",
    brandTitle: "CBS CUSAT",
    brandSubtitle: "Academic Batch 2026–2028",
    description:
      "Centre for Budget Studies, Cochin University of Science and Technology (CUSAT). Dedicated to public finance governance, fiscal federalism, state budget analysis, and fostering evidence-based economic research.",
    name: "Centre for Budget Studies",
    university: "Cochin University of Science and Technology",
    tagline: "CBS CUSAT · Academic Batch 2026–2028",
    address: "Centre for Budget Studies, CUSAT Main Campus, South Kalamassery, Kochi, Kerala 682022, India",
    email: "cbs@cusat.ac.in",
    phone: "+91 484 2577290",
    exploreHeading: "Explore Sections",
    exploreLinks: [
      { id: "f-home", label: "Home", href: "/", visible: true, order: 1 },
      { id: "f-about", label: "About Centre (Dossier)", href: "/about", visible: true, order: 2 },
      { id: "f-cusat", label: "About CUSAT & Rankings", href: "/#cusat", visible: true, order: 3 },
      { id: "f-batch", label: "Our Batch (26 Students)", href: "/#our-batch", visible: true, order: 4 },
    ],
    portalsHeading: "Academic & University Portals",
    cbsWebsiteUrl: "https://cbs.cusat.ac.in/",
    cbsWebsiteLabel: "Official Website — Centre for Budget Studies",
    cbsWebsiteVisible: true,
    cusatPortalUrl: "https://cusat.ac.in",
    cusatPortalLabel: "CUSAT Official University Portal",
    cusatPortalVisible: true,
    programmeCardTitle: "M.Sc. Econometrics and Financial Technology",
    programmeCardDescription:
      "Advanced training in quantitative analysis, econometrics and financial technology at CBS, CUSAT.",
    programmeCardVisible: true,
    adminLinkLabel: "Administrator Secure Suite",
    adminLinkVisible: true,
    copyrightYear: "2026",
    copyrightText: "CBS CUSAT. Centre for Budget Studies, CUSAT. All rights reserved.",
    bottomBadge: "Academic Batch 2026–2028",
    socialLinks: {
      website: "https://cusat.ac.in",
      linkedin: "https://linkedin.com",
      twitter: "",
    },
  },
};

export async function getSectionContent<K extends SectionKey>(
  key: K,
  previewDraft = false
): Promise<SectionContentMap[K]> {
  try {
    const supabase = await createClient();
    const query = supabase
      .from("site_content")
      .select("content, status")
      .eq("id", key);

    if (!previewDraft) {
      query.eq("status", "published");
    }

    const { data, error } = await query.maybeSingle();

    if (!error && data && data.content) {
      return {
        ...DEFAULT_CMS_CONTENT[key],
        ...data.content,
      };
    }
  } catch {
    // Database connection or table not found
  }

  // Fallback to local storage
  try {
    const { getLocalCmsContent } = await import("@/lib/local-settings");
    const local = getLocalCmsContent();
    if (local[key]?.content) {
      if (!previewDraft && local[key].status !== "published") {
        return DEFAULT_CMS_CONTENT[key];
      }
      return {
        ...DEFAULT_CMS_CONTENT[key],
        ...local[key].content,
      };
    }
  } catch {
    // Ignore fallback errors
  }

  return DEFAULT_CMS_CONTENT[key];
}

export async function getAllCmsContent(previewDraft = false): Promise<SectionContentMap> {
  const result = { ...DEFAULT_CMS_CONTENT };

  try {
    const supabase = await createClient();
    const query = supabase.from("site_content").select("id, content, status");

    if (!previewDraft) {
      query.eq("status", "published");
    }

    const { data } = await query;

    if (data && Array.isArray(data)) {
      for (const row of data) {
        const key = row.id as SectionKey;
        if (result[key] && row.content) {
          result[key] = {
            ...result[key],
            ...row.content,
          } as any;
        }
      }
    }
  } catch {
    // Return default content on database connection issues
  }

  // Merge with local fallback overrides
  try {
    const { getLocalCmsContent } = await import("@/lib/local-settings");
    const local = getLocalCmsContent();
    for (const [key, val] of Object.entries(local)) {
      const sectionKey = key as SectionKey;
      if (result[sectionKey] && val.content) {
        if (!previewDraft && val.status !== "published") continue;
        result[sectionKey] = {
          ...result[sectionKey],
          ...val.content,
        } as any;
      }
    }
  } catch {
    // Ignore fallback errors
  }

  return result;
}

export async function getSiteTheme(previewDraft = false): Promise<any> {
  const { DEFAULT_THEME } = await import("@/lib/theme");
  try {
    const supabase = await createClient();
    const query = supabase
      .from("site_settings")
      .select("value, status")
      .eq("key", "theme");

    if (!previewDraft) {
      query.eq("status", "published");
    }

    const { data, error } = await query.maybeSingle();
    if (!error && data && data.value) {
      return {
        ...DEFAULT_THEME,
        ...data.value,
      };
    }
  } catch {
    // Supabase query failed or table not found
  }

  // Fallback to local settings
  try {
    const { getLocalThemeSettings } = await import("@/lib/local-settings");
    const local = getLocalThemeSettings();
    if (local?.value) {
      if (!previewDraft && local.status !== "published") {
        return DEFAULT_THEME;
      }
      return {
        ...DEFAULT_THEME,
        ...local.value,
      };
    }
  } catch {
    // Ignore fallback errors
  }

  return DEFAULT_THEME;
}

