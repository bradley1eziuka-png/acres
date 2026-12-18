// =============================================================================
// Central site configuration — the single source of truth for 40 Acres Handyman
// Services. Business facts here come from the client's onboarding brief; anything
// marked "PENDING" has NOT been verified by the owner and must be confirmed
// before public launch (see LAUNCH-NOTES.md).
// =============================================================================

export type ServiceFaq = { question: string; answer: string };
export type ServiceItem = {
  slug: string;
  name: string;
  shortDescription: string;
  /** Unique <meta name="description"> for the service page. */
  metaDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the 4:3 card/detail crop. */
  imagePosition?: string;
  commonProjects: string[];
  benefits: string[];
  faqs: ServiceFaq[];
  /** Optional authentic photo + note shown under the main image on the service page. */
  supportingImage?: ServiceSupportingImage;
};
export type ReviewItem = {
  name: string;
  text: string;
  rating: number;
  source?: string;
  date?: string;
};
export type ProjectImage = { src: string; alt: string };
export type ServiceSupportingImage = { src: string; alt: string; title: string; text: string };
export type ProjectItem = {
  title: string;
  caption: string;
  beforeImage?: string;
  afterImage: string;
  alt: string;
  /** CSS object-position for the 4:3 crop of the main image. */
  position?: string;
  /** Alternate angles / detail shots of the same project (NOT before/after). */
  moreImages?: ProjectImage[];
};
export type ServiceAreaItem = { name: string };
export type Benefit = { label: string; description: string; icon: string };
export type SocialLink = { label: string; href: string; icon: string };
export type HoursItem = {
  day: string;
  time: string;
  /** schema.org day names; omit for closed days. */
  days?: string[];
  opens?: string;
  closes?: string;
};

const photo = (file: string) => `/images/projects/${file}`;

export const site = {
  // ---- Identity ----
  businessName: "40 Acres Handyman Services",
  shortName: "40 Acres Handyman",
  ownerName: "Robert Pearson",
  tagline: "Does good work.",
  description:
    "Veteran-owned handyman services in Escanaba, MI. Quality home repairs, carpentry, small remodels and custom furniture. Insured with guaranteed workmanship.",
  homeTitle: "Handyman & Home Repair in Escanaba, MI | 40 Acres",
  homeDescription:
    "Veteran-owned handyman services in Escanaba, MI, specializing in home repairs, small remodels, carpentry and custom cabinetry. Request an estimate today.",
  phone: "(906) 241-1191",
  phoneHref: "tel:+19062411191",
  phoneE164: "+19062411191",
  email: "robert.pearson056@gmail.com",
  emailHref: "mailto:robert.pearson056@gmail.com",

  // ---- Location ----
  // The street address is intentionally NOT
  // published anywhere: it has not been approved as a customer-facing location.
  city: "Escanaba",
  state: "MI",
  serviceAreaLabel: "Escanaba & Michigan's Upper Peninsula",
  serviceRegion: "Serving Michigan's Upper Peninsula",
  serviceAreaHeading: "Proudly Serving Escanaba & Michigan's Upper Peninsula",
  serviceAreaDescription:
    "Based in Escanaba, 40 Acres Handyman Services provides residential and commercial handyman services throughout surrounding Upper Peninsula communities. Contact Robert to discuss your project and confirm availability in your area.",
  serviceAreas: [
    { name: "Escanaba, MI" },
    { name: "Gladstone, MI" },
    { name: "Rapid River, MI" },
    { name: "Manistique, MI" },
    { name: "Iron Mountain, MI" },
    { name: "Kingsford, MI" },
    { name: "Marquette, MI" },
  ] as ServiceAreaItem[],

  // ---- Hours ----
  // Sunday "Closed" is pending owner confirmation.
  hours: [
    {
      day: "Monday – Friday",
      time: "8:00 AM – 5:00 PM",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    {
      day: "Saturday",
      time: "8:00 AM – 12:00 PM",
      days: ["Saturday"],
      opens: "08:00",
      closes: "12:00",
    },
    { day: "Sunday", time: "Closed" },
  ] as HoursItem[],

  // ---- Web ----
  // Production origin (canonical host). Vercel redirects the apex 40acreshandyman.com to
  // www, so the canonical origin is www. SEO helpers, robots.txt and the sitemap use it.
  url: "https://www.40acreshandyman.com" as string,
  // Single Formspree endpoint shared by every estimate/contact form (see estimate-form.tsx).
  // If emptied, the form never fakes success; it directs visitors to phone/email.
  estimateFormEndpoint: "https://formspree.io/f/xpprjdwb" as string,

  // ---- Imagery (centralized, easy to replace) ----
  // Hero / CTA images are ILLUSTRATIVE template imagery (not 40 Acres projects):
  // the client's photos are too small (max 680px wide) for full-width backgrounds.
  heroImage: "/images/illustrative/home-interior-hero.webp",
  heroImageAlt: "Bright, welcoming living room with warm wood beams and natural light",
  heroImageWidth: 1376,
  heroImageHeight: 768,
  // Homepage hero only: an authentic 40 Acres project photo (cedar raised garden bed).
  homeHeroImage: "/images/projects/raised-garden-bed-side.webp",
  homeHeroImageAlt: "Cedar raised garden bed built by 40 Acres Handyman Services",
  homeHeroImageWidth: 510,
  homeHeroImageHeight: 510,
  homeHeroImagePosition: "60% 45%",
  // Authentic client photo (680x510, exactly 4:3).
  aboutImage: photo("outdoor-storage-shed.webp"),
  aboutImageAlt:
    "Outdoor storage shed with a barn-style roof, black trim, and double doors, surrounded by fall leaves",
  ctaImage: "/images/illustrative/home-interior-evening.webp",
  ctaImageAlt: "Cozy home interior glowing with warm light at dusk",
  ctaImageWidth: 1376,
  ctaImageHeight: 768,

  // ---- Brand ----
  logoFull: "/images/brand/40-acres-logo.webp", // 900x665, cropped from the supplied logo
  logoFullWidth: 900,
  logoFullHeight: 665,
  logoMark: "/images/brand/40-acres-logo-mark.webp", // 580x360 house-and-tools portion
  logoMarkWidth: 580,
  logoMarkHeight: 360,
  logoText: "40 Acres",
  logoSuffix: "Handyman Services",
  primaryCTA: "Request an Estimate",
  secondaryCTA: "Call Now",

  // ---- Hero copy ----
  hero: {
    eyebrow: "Escanaba, MI & Surrounding Communities",
    headline: "Professional Handyman & Home Repair Services in Escanaba, MI",
    subheadline: "Veteran-Owned. Quality Craftsmanship.",
    description:
      "Locally owned and operated by Robert Pearson, 40 Acres Handyman Services specializes in small remodels, carpentry, custom furniture, and cabinetry. With 20 years of home repair experience, Robert provides insured residential and commercial handyman services throughout Michigan's Upper Peninsula.",
    primaryCTA: "Request an Estimate",
    secondaryCTA: "Call (906) 241-1191",
  },

  // ---- Social (empty = hidden). None provided yet. ----
  social: [] as SocialLink[],

  // ---- Features toggles ----
  features: {
    showOurWork: true, // authentic client photos supplied
    showReviews: false, // no verified reviews supplied — section stays hidden
    showSocial: false, // no social profiles supplied
  },

  // ---- Projects (authentic client photos; alternate angles are grouped) ----
  projects: [
    {
      title: "Custom Wooden Bookcase",
      caption:
        "A handcrafted wooden bookcase with an arched top detail, shown from the front, at an angle, and up close.",
      afterImage: photo("custom-wood-bookshelf-front.webp"),
      alt: "Tall handcrafted wooden bookcase with an arched top, seen from the front",
      position: "center 35%",
      moreImages: [
        {
          src: photo("custom-wood-bookshelf-angle.webp"),
          alt: "Handcrafted wooden bookcase seen at an angle",
        },
        {
          src: photo("bookshelf-detail.webp"),
          alt: "Close-up of a wooden bookcase shelf and arched opening",
        },
      ],
    },
    {
      title: "Cabinet Drawers & Doors",
      caption: "Wooden pull-out cabinet drawers and a raised-panel oak cabinet door.",
      afterImage: photo("cabinet-pull-out-drawers.webp"),
      alt: "Wooden cabinet with two pull-out drawers holding food storage containers",
      position: "center 55%",
      moreImages: [
        {
          src: photo("oak-cabinet-door.webp"),
          alt: "Raised-panel oak cabinet door resting on a workbench",
        },
      ],
    },
    {
      title: "Raised Garden Beds",
      caption: "A large cedar-toned raised garden bed, shown from two angles.",
      afterImage: photo("raised-garden-bed-front.webp"),
      alt: "Wooden raised garden bed sitting on an open lawn under a blue sky",
      position: "center 55%",
      moreImages: [
        {
          src: photo("raised-garden-bed-side.webp"),
          alt: "Side view of a wooden raised garden bed on a grassy field",
        },
      ],
    },
    {
      title: "Elevated Garden Planters",
      caption: "Three waist-high wooden planters built on legs with slatted lower shelves.",
      afterImage: photo("elevated-garden-planters.webp"),
      alt: "Three elevated wooden garden planters standing in a row on a lawn",
      position: "center 60%",
    },
    {
      title: "Wooden Planter Boxes",
      caption: "Square wooden planter boxes with paneled sides, shown in two different builds.",
      afterImage: photo("finished-wood-planter.webp"),
      alt: "Square wooden planter box with paneled sides on a deck",
      position: "center 55%",
      moreImages: [
        {
          src: photo("unfinished-wood-planter.webp"),
          alt: "Square wooden planter box with a pale, unstained finish in a workshop",
        },
      ],
    },
    {
      title: "Wooden Privacy Fence",
      caption: "A wooden privacy fence section built from vertical boards.",
      afterImage: photo("wooden-privacy-fence.webp"),
      alt: "Tall wooden privacy fence section standing on a grassy lawn",
      position: "center 55%",
    },
    {
      title: "Outdoor Storage Shed",
      caption: "A storage shed with a barn-style roof, double doors, and black trim.",
      afterImage: photo("outdoor-storage-shed.webp"),
      alt: "White storage shed with black trim and a barn-style shingled roof",
    },
    {
      title: "Porch Framing",
      caption: "Framing and structural work on a covered porch.",
      afterImage: photo("porch-framing.webp"),
      alt: "Wood framing and rafters of a covered porch structure",
    },
    {
      title: "Woodworking Detail Work",
      caption: "Close-up details of joinery and finished wood edges.",
      afterImage: photo("wood-frame-joint.webp"),
      alt: "Close-up of an oak frame corner joint",
      moreImages: [
        {
          src: photo("furniture-wood-detail.webp"),
          alt: "Close-up of a mitered hardwood tabletop edge",
        },
      ],
    },
    {
      title: "Sawmill & Woodworking",
      caption:
        "A look at Robert's sawmill equipment, reflecting his hands-on approach to woodworking and craftsmanship.",
      afterImage: photo("robert-pearson-sawmill.webp"),
      alt: "Portable sawmill with a long aluminum track on a snowy field, with a pine log resting on supports beside it",
      position: "center",
    },
  ] as ProjectItem[],

  // ---- Reviews (leave empty until VERIFIED customer reviews exist) ----
  reviews: [] as ReviewItem[],

  // ---- Service dropdown options for the estimate form ----
  serviceOptions: [
    "Small Remodels & Bathroom Remodeling",
    "Carpentry & Woodworking",
    "Custom Furniture & Cabinetry",
    "General Handyman & Home Repairs",
    "Painting",
    "Yard Work & Junk Removal",
    "Other / Not Sure",
  ],

  // ---- Services (data-driven service grid + individual pages) ----
  services: [
    {
      slug: "small-remodels-bathroom-remodeling",
      name: "Small Remodels & Bathroom Remodeling",
      shortDescription:
        "Improve the comfort and functionality of your home with dependable small remodeling services, from bathroom updates to practical improvements.",
      metaDescription:
        "Small remodels and bathroom remodeling in Escanaba, MI from 40 Acres Handyman Services. Practical home improvements with attention to detail and pride in workmanship.",
      description:
        "Improve the comfort and functionality of your home with dependable small remodeling services. From bathroom updates to practical improvements, Robert brings attention to detail and pride in workmanship to every project. Having remodeled three of his own homes, he understands what it takes to do the job right.",
      image: photo("porch-framing.webp"),
      imageAlt: "Wood framing and rafters of a covered porch during construction",
      commonProjects: [
        "Small remodeling projects",
        "Bathroom remodeling",
        "Bathroom updates",
        "Practical home improvements",
        "Residential renovation assistance",
      ],
      benefits: [
        "Attention to detail on every project",
        "Pride in workmanship — Robert's name stands behind it",
        "Insured, with workmanship guaranteed",
      ],
      faqs: [
        {
          question: "What size remodeling projects do you take on?",
          answer:
            "We focus on small remodels, bathroom updates, and practical home improvements. Contact us with the details of your project and we'll let you know whether it's a good fit.",
        },
        {
          question: "Does a remodel include plumbing or electrical work?",
          answer:
            "Some remodeling work involves plumbing or electrical, which can be regulated. Tell us about your project and we'll discuss what we can handle and what may need a separate qualified professional.",
        },
      ],
    },
    {
      slug: "carpentry-woodworking",
      name: "Carpentry & Woodworking",
      shortDescription:
        "Quality carpentry built around your needs, from everyday wood repairs to custom woodworking projects.",
      metaDescription:
        "Carpentry and custom woodworking in Escanaba, MI. Wood repairs, outdoor woodworking projects and practical wood construction from 40 Acres Handyman Services.",
      description:
        "Quality carpentry built around your needs. From everyday wood repairs to custom woodworking projects, 40 Acres Handyman Services delivers thoughtful craftsmanship and attention to detail.",
      image: photo("raised-garden-bed-side.webp"),
      imageAlt: "Wooden raised garden bed with cedar-toned boards on a grassy field",
      imagePosition: "center 60%",
      commonProjects: [
        "General carpentry",
        "Custom woodworking",
        "Wood repairs",
        "Outdoor woodworking projects",
        "Practical wood construction projects",
      ],
      benefits: [
        "Thoughtful, detail-oriented craftsmanship",
        "Projects built around your needs",
        "Workmanship Robert stands behind",
      ],
      supportingImage: {
        src: photo("robert-pearson-sawmill.webp"),
        alt: "Portable sawmill with a long aluminum track on a snowy field, with a pine log resting on supports beside it",
        title: "Hands-on woodworking",
        text: "Robert takes pride in hands-on woodworking and quality craftsmanship, bringing practical experience and attention to detail to custom carpentry, furniture, cabinetry and outdoor projects. Shown: his sawmill.",
      },
      faqs: [
        {
          question: "Can you build something to my specifications?",
          answer:
            "Custom woodworking is a big part of what we do. Share your idea, the space, and any measurements in your estimate request and we'll discuss what's possible.",
        },
        {
          question: "Do you do outdoor wood projects?",
          answer:
            "Yes. Outdoor woodworking and practical wood construction projects are part of our carpentry services. Contact us to talk through your project.",
        },
      ],
    },
    {
      slug: "custom-furniture-cabinetry",
      name: "Custom Furniture & Cabinetry",
      shortDescription:
        "Functional, handcrafted furniture and cabinetry designed around your space, from custom shelving to kitchen cabinet improvements.",
      metaDescription:
        "Custom furniture, outdoor furniture and kitchen cabinet improvements in Escanaba, MI. Handcrafted wooden storage built around your space by 40 Acres Handyman Services.",
      description:
        "Get functional, handcrafted furniture and cabinetry designed around your space. From custom shelving and kitchen cabinet improvements to outdoor furniture, Robert takes pride in building pieces that serve a purpose.",
      image: photo("custom-wood-bookshelf-angle.webp"),
      imageAlt: "Handcrafted wooden bookcase with an arched top standing in a living room",
      imagePosition: "center 35%",
      commonProjects: [
        "Custom furniture",
        "Outdoor furniture",
        "Kitchen cabinets",
        "Cabinet improvements",
        "Custom wooden storage solutions",
      ],
      benefits: [
        "Built to fit your space and needs",
        "Functional pieces made with care",
        "Attention to detail in every joint and finish",
      ],
      faqs: [
        {
          question: "Can you improve my existing kitchen cabinets?",
          answer:
            "Cabinet improvements are part of this service. Describe what you'd like changed in your estimate request and we'll discuss the options.",
        },
        {
          question: "Do you build custom shelving and storage?",
          answer:
            "Yes. Custom shelving and wooden storage solutions are designed around your space. Share your measurements and ideas to get started.",
        },
      ],
    },
    {
      slug: "general-handyman-home-repairs",
      name: "General Handyman & Home Repairs",
      shortDescription:
        "Everyday repairs, maintenance, and small improvement projects for residential and commercial properties.",
      metaDescription:
        "General handyman and home repair services in Escanaba, MI for homes and businesses. Everyday repairs, maintenance and small projects — no job is too small.",
      description:
        "Everyday repairs, maintenance, and small improvement projects for residential and commercial properties. No job is too small — if it's been sitting on your to-do list, tell us about it.",
      image: "/images/illustrative/handyman-tools-workbench.webp",
      imageAlt: "Illustrative image: handyman tools neatly arranged on a wooden workbench",
      commonProjects: [
        "Everyday home repairs",
        "Routine maintenance tasks",
        "Small improvement projects",
        "Repairs for residential and commercial properties",
        "The running to-do list",
      ],
      benefits: [
        "No job is too small",
        "Residential and commercial customers welcome",
        "Workmanship guaranteed",
      ],
      faqs: [
        {
          question: "Can I combine several small repairs into one request?",
          answer:
            "Yes. List everything in your estimate request so we can discuss your whole to-do list together.",
        },
        {
          question: "Do you work on commercial properties?",
          answer:
            "Yes. We serve both residential and commercial customers. Contact us to talk about your property.",
        },
      ],
    },
    {
      slug: "painting",
      name: "Painting",
      shortDescription:
        "Painting and practical surface improvements for residential and commercial properties.",
      metaDescription:
        "Painting services in Escanaba, MI for homes and businesses. Practical surface improvements with careful attention to detail from 40 Acres Handyman Services.",
      description:
        "Painting and practical surface improvements for residential and commercial properties. Tell us what you'd like refreshed and we'll discuss the scope of your project.",
      image: "/images/illustrative/interior-wall-painting.webp",
      imageAlt: "Illustrative image: a roller applying paint to an interior wall",
      commonProjects: [
        "Painting projects",
        "Touch-ups and refreshes",
        "Practical surface improvements",
        "Residential and commercial properties",
      ],
      benefits: [
        "Careful, detail-oriented work",
        "Residential and commercial customers welcome",
        "Workmanship guaranteed",
      ],
      faqs: [
        {
          question: "Do I need to provide the paint?",
          answer:
            "Material requirements depend on the project. We'll discuss what's needed when reviewing your estimate request.",
        },
      ],
    },
    {
      slug: "yard-work-junk-removal",
      name: "Yard Work & Junk Removal",
      shortDescription:
        "General yard work, outdoor property maintenance, junk removal, and property cleanup assistance.",
      metaDescription:
        "Yard work and junk removal in Escanaba, MI. Outdoor property maintenance and property cleanup assistance from 40 Acres Handyman Services.",
      description:
        "General yard work and outdoor property maintenance, plus junk removal and property cleanup assistance. Tell us what needs tidying up and we'll talk through your project.",
      image: photo("raised-garden-bed-front.webp"),
      imageAlt: "Wooden raised garden bed on an open lawn with evergreen trees in the distance",
      imagePosition: "center 60%",
      commonProjects: [
        "General yard work",
        "Outdoor property maintenance",
        "Junk removal",
        "Property cleanup assistance",
      ],
      benefits: [
        "Help keeping your property tidy",
        "Residential and commercial customers welcome",
        "No job is too small",
      ],
      faqs: [
        {
          question: "What kinds of junk removal do you help with?",
          answer:
            "We help with general junk removal and property cleanup. Describe what you need removed in your estimate request so we can confirm whether it's a fit.",
        },
      ],
    },
  ] as ServiceItem[],

  // ---- PENDING-APPROVAL services: NOT rendered anywhere on the site ----
  // The client reported these offerings, but Michigan licensing requirements and
  // the owner's permitted scope have not been verified. Do not publish or add
  // them to `services` / `serviceOptions` until verified (see LAUNCH-NOTES.md).
  pendingServices: [
    {
      name: "Plumbing & Drain Cleaning",
      note: "Client-reported. Verify Michigan plumbing licensing and permitted scope first.",
    },
    {
      name: "Light Switch & Outlet Replacement",
      note: "Client-reported. Regulated electrical work — verify licensing/qualifications first.",
    },
  ],

  // ---- About ----
  about: {
    label: "Your Local Handyman",
    heading: "Built on Integrity. Backed by Experience.",
    pageHeading: "Meet Robert Pearson",
    pageSubtitle: "A veteran-owned handyman whose name stands behind every project.",
    paragraphs: [
      "After a 25-year career in water and wastewater management, Robert Pearson returned home after inheriting his family farm and decided to turn his passion for hands-on work into a business.",
      "With 20 years of home repair experience and having remodeled three of his own homes, Robert understands the value of quality craftsmanship and doing things right.",
      "As a veteran and the owner of 40 Acres Handyman Services, he brings integrity, dedication, and personal accountability to every project. He takes pride in his work because his name stands behind it.",
      "Whether you need a small repair, custom woodworking, or help improving your property, Robert is committed to providing dependable service and workmanship he stands behind.",
      "Proudly serving residential and commercial customers throughout Escanaba and surrounding Upper Peninsula communities, 40 Acres Handyman Services also offers discounts to senior citizens and veterans.",
    ],
    closing: "No job is too small.",
    highlights: [
      "Veteran-owned",
      "20 years of home repair experience",
      "Senior & veteran discounts",
    ],
  },

  // ---- Why Choose Us benefits ----
  whyChooseUs: [
    {
      label: "Veteran-Owned",
      description: "Built on dedication, integrity, and personal accountability.",
      icon: "flag",
    },
    {
      label: "20 Years of Home Repair Experience",
      description:
        "Practical hands-on experience across home repairs, woodworking, and improvements.",
      icon: "hammer",
    },
    {
      label: "Insured",
      description: "An insured handyman business committed to professional service.",
      icon: "shield",
    },
    {
      label: "Workmanship Guaranteed",
      description: "Robert stands behind his work and takes pride in every project.",
      icon: "badge",
    },
    {
      label: "Senior & Veteran Discounts",
      description: "Special discounts available for senior citizens and fellow veterans.",
      icon: "tag",
    },
    {
      label: "No Job Is Too Small",
      description:
        "From everyday repairs to larger improvement projects, every job receives attention and care.",
      icon: "home",
    },
  ] as Benefit[],

  // ---- Benefits strip ----
  benefitsStrip: [
    { label: "Veteran-Owned", icon: "flag" },
    { label: "Insured", icon: "shield" },
    { label: "Workmanship Guaranteed", icon: "badge" },
    { label: "Residential & Commercial", icon: "home" },
  ] as Benefit[],

  // ---- How it works ----
  howItWorks: [
    {
      step: "01",
      title: "Tell Us What You Need",
      description:
        "Give us a call or fill out our estimate form with a few details about your project.",
    },
    {
      step: "02",
      title: "Get Your Estimate",
      description: "We'll discuss your needs, review the scope of work, and provide an estimate.",
    },
    {
      step: "03",
      title: "Get Your Project Taken Care Of",
      description:
        "Once everything is agreed upon, we'll coordinate the work and help get your project completed.",
    },
  ],

  // ---- FAQ ----
  faqs: [
    {
      question: "How do I request an estimate?",
      answer:
        "Call (906) 241-1191 or submit the estimate form on this site with details about your project. Robert will follow up to discuss your needs and provide an estimate.",
    },
    {
      question: "What types of projects do you handle?",
      answer:
        "We help with small remodels and bathroom updates, carpentry and woodworking, custom furniture and cabinetry, general home repairs, painting, yard work, and junk removal. Contact us to confirm whether we can assist with your specific project.",
    },
    {
      question: "Do you serve both homes and businesses?",
      answer:
        "Yes. We work with residential and commercial customers throughout Escanaba and surrounding Upper Peninsula communities.",
    },
    {
      question: "Do you offer discounts?",
      answer:
        "Yes. 40 Acres Handyman Services offers discounts to senior citizens and veterans. Ask Robert about discounts when you request your estimate.",
    },
    {
      question: "Can I request help with multiple projects?",
      answer:
        "Yes. You can include multiple projects in your estimate request so we can discuss your entire to-do list.",
    },
    {
      question: "How much do your services cost?",
      answer:
        "Pricing depends on the type of work, materials, and scope of the project. Contact us for an estimate based on your specific needs.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We're based in Escanaba and also serve Gladstone, Rapid River, Manistique, Iron Mountain, Kingsford, and Marquette. Contact Robert to confirm availability in your area.",
    },
  ] as ServiceFaq[],

  // ---- SEO / indexing ----
  // Keep false until a real production domain is connected and launch is approved.
  allowIndexing: false,
} as const;

export type SiteConfig = typeof site;

// Convenience derived values
export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services", hasDropdown: true },
  { label: "Our Work", to: "/work", conditional: "showOurWork" as const },
  { label: "About Us", to: "/about" },
  { label: "Service Areas", to: "/service-areas" },
  { label: "Contact", to: "/contact" },
];

export const footerServices = site.services.map((s) => ({
  label: s.name,
  to: `/services/${s.slug}`,
}));
