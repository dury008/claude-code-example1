export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  nav: NavItem[];
  links: {
    github?: string;
    docs?: string;
  };
}

export type Theme = "light" | "dark" | "system";

export interface PropsWithClassName {
  className?: string;
}
