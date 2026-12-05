export interface NavChildLink {
  title: string;
  path: string;
}

export interface NavLinkItem {
  title: string;
  path: string;
  children?: NavChildLink[];
}

export interface BannerSlide {
  id: number;
  titleLine1: string;
  titleHighlight: string;
  image: string;
}

export interface AboutHighlight {
  icon: string;
  title: string;
  subtitle: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  tag: string;
  description: string;
  fee: string;
  time: string;
  enclave: string;
  image: string;
  detailedOverview?: string;
  prerequisites?: string[];
  steps?: string[];
}

export interface VisaItem {
  id: number;
  icon: string;
  code: string;
  title: string;
  tag: string;
  description: string;
  fee: string;
  validity: string;
  image: string;
}

export interface EnvoyItem {
  id: number;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
}

export interface BlogPostItem {
  id: number;
  title: string;
  category: string;
  summary: string;
  image: string;
}

export interface ConsulateItem {
  id: number;
  city: string;
  address: string;
  phone: string;
  image: string;
}

export interface FooterLinkItem {
  name: string;
  href: string;
}

export interface FooterSocialItem {
  name: string;
  href: string;
}

export interface DiplomaticMissionData {
  common: {
    siteName: string;
    phone: string;
    email: string;
    address: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      whatsapp: string;
    };
  };
  categories: {
    DiplomaticMission: {
      sections: {
        Topbar: {
          variants: {
            DiplomaticTopbar1: {
              address: string;
              phone: string;
              email: string;
              appointmentButtonText: string;
              appointmentButtonLink: string;
            };
          };
        };
        Header: {
          variants: {
            DiplomaticHeader1: {
              logo: string;
              navLinks: NavLinkItem[];
              ctaButton: {
                text: string;
                path: string;
              };
            };
          };
        };
        Banner: {
          variants: {
            DiplomaticBanner1: {
              slideMs: number;
              slides: BannerSlide[];
            };
          };
        };
        About: {
          variants: {
            DiplomaticAbout1: {
              badge: string;
              headingLine1: string;
              headingLine2: string;
              description: string;
              badgeText: string;
              images: {
                arch: string;
                circle: string;
                blob: string;
              };
              highlights: AboutHighlight[];
              ctaButton: {
                text: string;
                href: string;
              };
            };
          };
        };
        Services: {
          variants: {
            DiplomaticServices1: {
              headingLine1: string;
              headingHighlight: string;
              viewAllText: string;
              viewAllHref: string;
              viewDossierText: string;
              items: ServiceItem[];
            };
          };
        };
        Visa: {
          variants: {
            DiplomaticVisa1: {
              headingWords: string[];
              autoplayMs: number;
              flightPath: string;
              marqueeText: string;
              protocolsLinkText: string;
              protocolsHref: string;
              bottomBtnText: string;
              bottomBtnHref: string;
              visas: VisaItem[];
            };
          };
        };
        Staff: {
          variants: {
            DiplomaticStaff1: {
              headingLine1: string;
              headingHighlight: string;
              autoplayMs: number;
              viewAllText: string;
              viewAllHref: string;
              sealText: string;
              envoys: EnvoyItem[];
            };
          };
        };
        Blog: {
          variants: {
            DiplomaticBlog1: {
              badge: string;
              headingLine1: string;
              headingLine2: string;
              marqueeA: string;
              marqueeB: string;
              autoplayMs: number;
              readAdvisoryBtnText: string;
              viewAllBtnText: string;
              viewAllLink: string;
              posts: BlogPostItem[];
            };
          };
        };
        Contact: {
          variants: {
            DiplomaticContact1: {
              badge: string;
              headingLine: string;
              headingHighlight: string;
              autoplayMs: number;
              cardTag: string;
              button: {
                label: string;
                href: string;
              };
              consulates: ConsulateItem[];
            };
          };
        };
        Footer: {
          variants: {
            DiplomaticFooter1: {
              logo: {
                src: string;
                alt: string;
              };
              aboutText: string;
              socialLinks: FooterSocialItem[];
              servicesHeading: string;
              servicesLinks: FooterLinkItem[];
              quickNavHeading: string;
              quickNavLinks: FooterLinkItem[];
              contactHeading: string;
              contactDetails: {
                email: { address: string; label: string };
                phone: { number: string; label: string };
                address: { location: string; label: string };
              };
              legal: {
                copyright: string;
              };
            };
          };
        };
      };
    };
  };
}