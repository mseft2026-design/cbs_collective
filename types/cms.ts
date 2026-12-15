export type SectionKey =
  | "header"
  | "hero"
  | "about"
  | "cusat"
  | "vision_mission"
  | "achievements"
  | "programme"
  | "curriculum"
  | "research"
  | "faculty"
  | "announcements"
  | "footer";

export interface HeaderNavLink {
  id: string;
  label: string;
  href: string;
  sectionId: string;
  visible: boolean;
  order: number;
}

export interface HeaderContent {
  logoUrl: string;
  brandTitle: string;
  brandSubtitle: string;
  navLinks: HeaderNavLink[];
  ctaText: string;
  ctaUrl: string;
  ctaVisible: boolean;
  showAdminLink: boolean;
}

export interface HeroContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  description: string;
  bgImageUrl?: string;
  overlayOpacity: number; // 0 to 100
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

export interface AboutContent {
  badge: string;
  title: string;
  description: string;
  mandateTitle?: string;
  paragraphs: string[];
  charterQuote?: string;
  charterAttribution?: string;
  cohortTitle?: string;
  cohortDescription?: string;
  cohortBtnText?: string;
  stats: Array<{ label: string; value: string; helper?: string }>;
}

export interface VisionMissionContent {
  badge: string;
  title: string;
  vision: string;
  mission: string;
  pillars: Array<{ title: string; description: string }>;
}

export interface AchievementItem {
  year: string;
  title: string;
  description: string;
}

export interface AchievementsContent {
  badge: string;
  title: string;
  description: string;
  items: AchievementItem[];
}

export interface ProgrammeContent {
  badge: string;
  title: string;
  degreeName: string;
  duration: string;
  intake: string;
  eligibility: string;
  description: string;
  learningOutcomes: string[];
}

export interface CourseItem {
  code: string;
  title: string;
  credits: string | number;
}

export interface SemesterItem {
  number: number;
  title: string;
  courses: CourseItem[];
}

export interface CurriculumContent {
  badge: string;
  title: string;
  description: string;
  semesters: SemesterItem[];
}

export interface ResearchAreaItem {
  title: string;
  description: string;
}

export interface ResearchContent {
  badge: string;
  title: string;
  description: string;
  areas: ResearchAreaItem[];
}

export interface FacultyItem {
  id: string;
  name: string;
  title: string;
  department?: string;
  qualification?: string;
  specialisation?: string;
  email?: string;
  photo?: string;
  bio?: string;
}

export interface FacultyContent {
  badge: string;
  title: string;
  description: string;
  members: FacultyItem[];
}

export interface AnnouncementContent {
  enabled: boolean;
  badge: string;
  message: string;
  linkText?: string;
  linkUrl?: string;
}

export interface CusatStatCard {
  id: string;
  value: string;
  title: string;
  description: string;
  icon?: string;
  visible: boolean;
  order: number;
}

export interface CusatResearchCard {
  visible: boolean;
  title: string;
  description: string;
  tags: string[];
}

export interface CusatRecruiterCard {
  visible: boolean;
  title: string;
  description: string;
  btnText: string;
  btnUrl: string;
  btnVisible: boolean;
  extLabel: string;
  extUrl: string;
  extVisible: boolean;
}

export interface CusatContent {
  title: string;
  description: string;
  logoUrl?: string;
  statsOrder?: "before_cards" | "after_cards";
  statsCards: CusatStatCard[];
  researchCard: CusatResearchCard;
  recruiterCard: CusatRecruiterCard;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
  visible: boolean;
  order: number;
}

export interface FooterContent {
  logoUrl?: string;
  brandTitle?: string;
  brandSubtitle?: string;
  description?: string;
  name: string;
  university: string;
  tagline: string;
  address: string;
  email: string;
  phone: string;
  exploreHeading?: string;
  exploreLinks?: FooterLinkItem[];
  portalsHeading?: string;
  cbsWebsiteUrl?: string;
  cbsWebsiteLabel?: string;
  cbsWebsiteVisible?: boolean;
  cusatPortalUrl?: string;
  cusatPortalLabel?: string;
  cusatPortalVisible?: boolean;
  programmeCardTitle?: string;
  programmeCardDescription?: string;
  programmeCardVisible?: boolean;
  adminLinkLabel?: string;
  adminLinkVisible?: boolean;
  copyrightYear: string;
  copyrightText?: string;
  bottomBadge?: string;
  socialLinks: {
    linkedin?: string;
    website?: string;
    twitter?: string;
  };
}

export type SectionContentMap = {
  header: HeaderContent;
  hero: HeroContent;
  about: AboutContent;
  cusat: CusatContent;
  vision_mission: VisionMissionContent;
  achievements: AchievementsContent;
  programme: ProgrammeContent;
  curriculum: CurriculumContent;
  research: ResearchContent;
  faculty: FacultyContent;
  announcements: AnnouncementContent;
  footer: FooterContent;
};

export interface SectionMeta {
  key: SectionKey;
  name: string;
  description: string;
  iconName: string;
}
