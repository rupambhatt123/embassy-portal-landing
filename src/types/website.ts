export interface NavLinkItem {
  title: string;
  path: string;
}

export interface SocialLinkItem {
  name: string;
  href: string;
}

export interface FooterLinkItem {
  name: string;
  href: string;
}

export interface BannerSlide {
  id: number;
  titleLine1: string;
  titleHighlight: string;
  image: string;
}

export interface AboutHighlightItem {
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
}

export interface VisaItem {
  id: number;
  icon: string;
  code: string;
  title: string;
  tag: string;
  description: string;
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

export interface AppointmentInstructionItem {
  title: string;
  detail: string;
}

export interface ConsulateItem {
  id: number;
  city: string;
  address: string;
  phone: string;
  image: string;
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
              highlights: AboutHighlightItem[];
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
        Appointment: {
          variants: {
            DiplomaticAppointment1: {
              badge: string;
              headingLine: string;
              headingHighlight: string;
              description: string;
              instructions: AppointmentInstructionItem[];
              fields: {
                fullNameLabel: string;
                fullNamePlaceholder: string;
                emailLabel: string;
                emailPlaceholder: string;
                phoneLabel: string;
                phonePlaceholder: string;
                consulateLabel: string;
                serviceLabel: string;
                dateLabel: string;
                timeLabel: string;
                notesLabel: string;
                notesPlaceholder: string;
              };
              timeSlots: string[];
              submitText: string;
              successMessage: string;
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
              socialLinks: SocialLinkItem[];
              servicesHeading: string;
              servicesLinks: FooterLinkItem[];
              quickNavHeading: string;
              quickNavLinks: FooterLinkItem[];
              contactHeading: string;
              contactDetails: {
                email: {
                  address: string;
                  label: string;
                };
                phone: {
                  number: string;
                  label: string;
                };
                address: {
                  location: string;
                  label: string;
                };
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