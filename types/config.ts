export type ThemeName = 'dark' | 'light' | 'light_lux' | 'dark_lux';

export interface SiteConfig {
  logo: string;
  name: string;
  url: string;
  description: string;
  author: { name: string; email: string };
  keywords: string[];
  social: { github?: string; linkedin?: string; twitter?: string };
  navigation: { label: string; href: string }[];
}

export interface LayoutConfig {
  mainWidth: string;
}

export interface ThemeConfig {
  activeLight: ThemeName;
  activeDark: ThemeName;
}

export interface HeroConfig {
  title: string;
  taglines?: string[];
  description?: string;
  subtitle?: string;
  cta?: {
    primary?: { label: string; href: string };
    secondary?: { label: string; href: string };
  };
}

export interface HomeConfig {
  sections: Record<string, string>;
  hero: HeroConfig;
}

export interface ServiceItem {
  title: string;
  value: string;
  description: string;
  href: string;
}

export interface SkillItem {
  title: string;
  value: string;
  description: string;
  href: string;
}

export interface PrincipleItem {
  title: string;
  value: string;
  description: string;
  href: string;
}

export interface CertificationItem {
  title: string;
  value: string;
  description: string;
  href: string;
}

export interface CTAButton {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface AboutConfig {
  sections: Record<string, string>;
  metadata: { description: string };
  hero: { title: string; subtitle: string };
  coreServices: { title: string; description: string; services: ServiceItem[] };
  expertise: { title: string; description: string; skills: SkillItem[] };
  principles: { title: string; description: string; principles: PrincipleItem[] };
  certifications: { title: string; description: string; certifications: CertificationItem[] };
  cta: { title: string; description: string; buttons: CTAButton[] };
}

export interface ContactMethod {
  title: string;
  value: string;
  description: string;
  href: string;
}

export interface ContactConfig {
  sections: Record<string, string>;
  metadata: { description: string };
  title: string;
  subtitle: string;
  methods: ContactMethod[];
}

export interface ArticlesConfig {
  sections: Record<string, string>;
  hero: { title: string; description: string };
  metadata: { title: string; description: string };
  backLink: { text: string };
  itemsPerPage: number;
}

export interface ProjectsConfig {
  sections: Record<string, string>;
  hero: { title: string; description: string };
  metadata: { title: string; description: string };
  backLink: { text: string };
  itemsPerPage: number;
}

export interface TestimonialsConfig {
  sections: Record<string, string>;
  hero: { title: string; description: string };
  metadata: { title: string; description: string };
  backLink: { text: string };
  itemsPerPage: number;
}

export interface NotFoundConfig {
  title: string;
  tagline: string;
  description: string;
  buttons: CTAButton[];
}

export interface TerminalBirdConfig {
  site: SiteConfig;
  layout: LayoutConfig;
  theme: ThemeConfig;
  home: HomeConfig;
  about: AboutConfig;
  articles: ArticlesConfig;
  projects: ProjectsConfig;
  contact: ContactConfig;
  testimonials: TestimonialsConfig;
  notFound: NotFoundConfig;
}
