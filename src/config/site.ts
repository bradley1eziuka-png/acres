// =============================================================================
// Central site configuration — the single source of truth for 40 Acres Handyman
// Services. Business facts here come from the client's onboarding brief; anything
// marked "PENDING" has NOT been verified by the owner and must be confirmed
// before public launch (see LAUNCH-NOTES.md).
// =============================================================================

export type ServiceFaq = { question: string; answer: string };
export type ServiceSection = { heading: string; paragraphs: string[] };
export type ServiceExample = { src: string; alt: string; title: string; text: string };
export type ServiceItem = {
  slug: string;
  name: string;
  /** Page H1 (keyword-focused); `name` stays as the short card/nav label. */
  h1: string;
  /** Page <title>. */
  seoTitle: string;
  /** Long-form copy. Inline links use [text](/path). */
  sections: ServiceSection[];
  /** What customers should include when requesting an estimate. */
  estimateTips: string[];
  /** Authentic project photos relevant to this service (omit if none apply). */
  examples?: ServiceExample[];
  /** Slugs of related services, in display order. */
  relatedSlugs: string[];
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
  /** Service page this project relates to (renders a contextual link). */
  serviceSlug?: string;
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
  homeTitle: "Handyman in Escanaba, MI | 40 Acres Handyman",
  homeDescription:
    "Veteran-owned handyman in Escanaba, MI: home repairs, carpentry, custom furniture, cabinetry and small remodels for homes and businesses. Request an estimate.",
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
    "Based in Escanaba, 40 Acres Handyman Services provides residential and commercial handyman services in surrounding Upper Peninsula communities. Contact Robert to discuss your project and confirm availability in your area.",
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
    subheadline: "Veteran-Owned. Built on Integrity.",
    description:
      "40 Acres Handyman Services provides dependable home repairs, custom carpentry, cabinetry, and small home improvement projects in Escanaba and surrounding Upper Peninsula communities. Owner Robert Pearson brings 20 years of home repair experience, personalized service, and guaranteed workmanship to residential and commercial properties.",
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
        "A handcrafted wooden bookcase with an arched top detail, shown from the front, at an angle and up close. An example of Robert's custom furniture work.",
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
      serviceSlug: "custom-furniture-cabinetry",
    },
    {
      title: "Cabinet Drawers & Doors",
      caption:
        "Wooden pull-out cabinet drawers and a raised-panel oak cabinet door, examples of cabinetry and storage work.",
      afterImage: photo("cabinet-pull-out-drawers.webp"),
      alt: "Wooden cabinet with two pull-out drawers holding food storage containers",
      position: "center 55%",
      moreImages: [
        {
          src: photo("oak-cabinet-door.webp"),
          alt: "Raised-panel oak cabinet door resting on a workbench",
        },
      ],
      serviceSlug: "custom-furniture-cabinetry",
    },
    {
      title: "Raised Garden Beds",
      caption:
        "A large wooden raised garden bed, shown from two angles. An example of outdoor woodworking.",
      afterImage: photo("raised-garden-bed-front.webp"),
      alt: "Wooden raised garden bed sitting on an open lawn under a blue sky",
      position: "center 55%",
      moreImages: [
        {
          src: photo("raised-garden-bed-side.webp"),
          alt: "Side view of a wooden raised garden bed on a grassy field",
        },
      ],
      serviceSlug: "carpentry-woodworking",
    },
    {
      title: "Elevated Garden Planters",
      caption:
        "Three waist-high wooden planters built on legs with slatted lower shelves, an example of outdoor woodworking.",
      afterImage: photo("elevated-garden-planters.webp"),
      alt: "Three elevated wooden garden planters standing in a row on a lawn",
      position: "center 60%",
      serviceSlug: "carpentry-woodworking",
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
      serviceSlug: "carpentry-woodworking",
    },
    {
      title: "Wooden Privacy Fence",
      caption:
        "A wooden privacy fence section built from vertical boards, an example of outdoor woodworking.",
      afterImage: photo("wooden-privacy-fence.webp"),
      alt: "Tall wooden privacy fence section standing on a grassy lawn",
      position: "center 55%",
      serviceSlug: "carpentry-woodworking",
    },
    {
      title: "Outdoor Storage Shed",
      caption: "A storage shed with a barn-style roof, double doors, and black trim.",
      afterImage: photo("outdoor-storage-shed.webp"),
      alt: "White storage shed with black trim and a barn-style shingled roof",
      serviceSlug: "carpentry-woodworking",
    },
    {
      title: "Porch Framing",
      caption: "Wood framing on a covered porch.",
      afterImage: photo("porch-framing.webp"),
      alt: "Wood framing and rafters of a covered porch structure",
      serviceSlug: "carpentry-woodworking",
    },
    {
      title: "Woodworking Detail Work",
      caption:
        "Close-up details of joinery and finished wood edges, showing the care that goes into custom pieces.",
      afterImage: photo("wood-frame-joint.webp"),
      alt: "Close-up of an oak frame corner joint",
      moreImages: [
        {
          src: photo("furniture-wood-detail.webp"),
          alt: "Close-up of a mitered hardwood tabletop edge",
        },
      ],
      serviceSlug: "custom-furniture-cabinetry",
    },
    {
      title: "Sawmill & Woodworking",
      caption:
        "A look at Robert's sawmill equipment, reflecting his hands-on approach to woodworking and craftsmanship.",
      afterImage: photo("robert-pearson-sawmill.webp"),
      alt: "Portable sawmill with a long aluminum track on a snowy field, with a pine log resting on supports beside it",
      position: "center",
      serviceSlug: "carpentry-woodworking",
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
      h1: "Small Home Remodeling Services in Escanaba, MI",
      seoTitle: "Small Remodels in Escanaba, MI | 40 Acres",
      shortDescription:
        "Practical small remodels and home improvements planned around your space, with bathroom updates and project scope discussed one project at a time.",
      metaDescription:
        "Small home remodeling in Escanaba, MI from veteran-owned 40 Acres Handyman Services. Practical improvements, with scope and estimate discussed up front.",
      description:
        "Improve the comfort and function of your home with practical small remodeling projects. Robert Pearson has remodeled three of his own homes, so he knows what it takes to plan a project and carry it through with attention to detail.",
      image: photo("porch-framing.webp"),
      imageAlt: "Wood framing and rafters of a covered porch",
      sections: [
        {
          heading: "Practical improvements, not large-scale renovations",
          paragraphs: [
            "40 Acres Handyman Services focuses on small remodeling projects: practical updates that change how part of your home looks, feels or works. Owner Robert Pearson has 20 years of home repair experience and has remodeled three of his own homes, so he understands what goes into planning a project and seeing it through.",
            "Small projects are different from large-scale renovations. Major additions and whole-home overhauls are not what this service is about. If you are weighing a bigger project, Robert will be straightforward about whether it is a good fit.",
          ],
        },
        {
          heading: "How a remodeling estimate works",
          paragraphs: [
            "Every project starts with a conversation about what you want to change and what you want the result to be. Robert reviews the scope of work with you, talks through what is involved, and provides an estimate. Because each home and each project is different, the details are settled before work begins.",
            "You can also combine remodeling with other items on your list. Smaller repairs are covered under [general handyman and home repairs](/services/general-handyman-home-repairs), and new woodwork such as shelving is covered under [carpentry and woodworking](/services/carpentry-woodworking).",
          ],
        },
        {
          heading: "Bathroom updates and regulated trades",
          paragraphs: [
            "Bathroom updates and other small remodels can overlap with trades that are regulated in Michigan, such as plumbing and electrical work. When you describe your project, Robert will tell you what he can take on and be upfront about any work that may need a separate qualified professional.",
          ],
        },
      ],
      estimateTips: [
        "A short description of the space and what you would like changed",
        "Photos of the area as it is now",
        "Approximate measurements, if you have them",
        "Any materials, finishes or ideas you have in mind",
        "Whether other repairs or painting should be included",
      ],
      examples: [
        {
          src: photo("porch-framing.webp"),
          alt: "Wood framing and rafters of a covered porch",
          title: "Porch framing",
          text: "Wood framing on a covered porch, an example of Robert's hands-on carpentry.",
        },
      ],
      relatedSlugs: [
        "general-handyman-home-repairs",
        "carpentry-woodworking",
        "painting",
        "custom-furniture-cabinetry",
      ],
      commonProjects: [
        "Small remodeling projects",
        "Bathroom updates (scope discussed per project)",
        "Practical home improvements",
        "Small interior improvement projects",
      ],
      benefits: [
        "Attention to detail on every project",
        "Pride in workmanship: Robert's name stands behind it",
        "Insured, with workmanship guaranteed",
      ],
      faqs: [
        {
          question: "What size remodeling projects do you take on?",
          answer:
            "The focus is small remodels, bathroom updates and practical home improvements. Describe your project in your estimate request and Robert will let you know whether it is a good fit.",
        },
        {
          question: "Does a remodel include plumbing or electrical work?",
          answer:
            "Some remodeling work involves plumbing or electrical, which can be regulated. Tell Robert about your project and he will discuss what he can handle and what may need a separate qualified professional.",
        },
        {
          question: "Can I include other repairs in the same estimate?",
          answer:
            "Yes. You can list several items in one request, such as a small remodel along with repairs or painting, and Robert will talk through the whole list with you.",
        },
        {
          question: "How is the cost of a remodel determined?",
          answer:
            "Cost depends on the scope of work, the materials involved and the details of your space. Robert reviews your project with you and provides an estimate based on what you need.",
        },
      ],
    },
    {
      slug: "carpentry-woodworking",
      name: "Carpentry & Woodworking",
      h1: "Carpentry & Woodworking Services in Escanaba, MI",
      seoTitle: "Carpentry & Woodworking in Escanaba, MI | 40 Acres",
      shortDescription:
        "Hands-on carpentry and custom woodworking, from wood repairs to outdoor projects like raised garden beds, planters and fence sections.",
      metaDescription:
        "Carpentry and custom woodworking in Escanaba, MI. Wood repairs, raised garden beds, planters and outdoor woodworking from veteran-owned 40 Acres Handyman.",
      description:
        "Carpentry and woodworking are at the heart of 40 Acres Handyman Services. Robert Pearson has 20 years of home repair experience and a passion for hands-on work, from practical wood repairs to custom pieces made for a specific space or purpose.",
      image: photo("raised-garden-bed-side.webp"),
      imageAlt: "Wooden raised garden bed with cedar-toned boards on a grassy field",
      imagePosition: "center 60%",
      sections: [
        {
          heading: "Hands-on carpentry built around how you will use it",
          paragraphs: [
            "Customers in Escanaba and surrounding Upper Peninsula communities ask about everything from wood repairs and general carpentry to outdoor projects such as planters and garden beds. Each project is approached the same way: understand what you need, talk through the options, and build or repair it with care.",
            "Robert is an owner-operator, so you talk directly with the person doing the work. He takes pride in craftsmanship, and his name stands behind every project.",
          ],
        },
        {
          heading: "The kinds of woodworking Robert does",
          paragraphs: [
            "The photos on this page and in [Our Work](/work) show the kind of woodworking Robert does: a large raised garden bed, a row of waist-high elevated planters, square planter boxes, a wooden privacy fence section, and close-up joinery and tabletop details. They are examples of his craftsmanship. Every project is different, so contact Robert to ask whether he can build or repair what you have in mind.",
            "Outdoor woodworking is a good fit for this service: raised beds, planters and similar practical structures built to suit your yard and how you plan to use it.",
          ],
        },
        {
          heading: "Share measurements, photos and ideas",
          paragraphs: [
            "Custom woodworking goes more smoothly when the details are clear from the start. When you request an estimate, tell Robert what you want to build or repair, where it will go, and how it will be used. Measurements, photos of the space and any design ideas or reference pictures all help. If you are not sure what you need, say so: talking it through is part of the process.",
          ],
        },
        {
          heading: "Furniture, cabinetry and repairs",
          paragraphs: [
            "For furniture, shelving and cabinet work, see [custom furniture and cabinetry](/services/custom-furniture-cabinetry). For repairs and maintenance around your property, see [general handyman and home repairs](/services/general-handyman-home-repairs).",
          ],
        },
      ],
      supportingImage: {
        src: photo("robert-pearson-sawmill.webp"),
        alt: "Portable sawmill with a long aluminum track on a snowy field, with a pine log resting on supports beside it",
        title: "Hands-on woodworking background",
        text: "Robert's woodworking background includes his own sawmill equipment, shown here. It reflects his familiarity with wood and the care he brings to every carpentry and woodworking project.",
      },
      estimateTips: [
        "What you would like built or repaired",
        "Approximate measurements and where it will be located",
        "How it will be used (indoors, outdoors, storage, display)",
        "Photos of the space or reference photos of designs you like",
        "Any preferences for look and finish",
      ],
      examples: [
        {
          src: photo("elevated-garden-planters.webp"),
          alt: "Three elevated wooden garden planters standing in a row on a lawn",
          title: "Elevated garden planters",
          text: "Three waist-high wooden planters on legs with slatted lower shelves.",
        },
        {
          src: photo("wooden-privacy-fence.webp"),
          alt: "Tall wooden privacy fence section standing on a grassy lawn",
          title: "Wooden privacy fence",
          text: "A privacy fence section built from vertical boards.",
        },
        {
          src: photo("finished-wood-planter.webp"),
          alt: "Square wooden planter box with paneled sides on a deck",
          title: "Wooden planter box",
          text: "A square planter box with paneled sides.",
        },
      ],
      relatedSlugs: [
        "custom-furniture-cabinetry",
        "general-handyman-home-repairs",
        "small-remodels-bathroom-remodeling",
        "painting",
      ],
      commonProjects: [
        "General carpentry",
        "Custom woodworking",
        "Wood repairs",
        "Raised garden beds and planters",
        "Outdoor woodworking projects",
      ],
      benefits: [
        "Thoughtful, detail-oriented craftsmanship",
        "Projects built around your needs",
        "Workmanship Robert stands behind",
      ],
      faqs: [
        {
          question: "Can you build something to my specifications?",
          answer:
            "Custom woodworking is a big part of what Robert does. Share your idea, the space and any measurements in your estimate request, and he will talk through what is possible.",
        },
        {
          question: "Do you do outdoor wood projects?",
          answer:
            "Yes. Outdoor woodworking, such as raised garden beds, planters and similar practical projects, is part of the carpentry service. Contact Robert to talk through your project.",
        },
        {
          question: "Do you handle wood repairs as well as new builds?",
          answer:
            "Both. Wood repairs and custom woodworking are part of this service. Describe the repair, include photos if you can, and Robert will let you know how he can help.",
        },
        {
          question: "What should I include to get an accurate estimate?",
          answer:
            "Describe what you want built or repaired, give approximate measurements, say where it will be and how it will be used, and attach or mention photos. The more detail Robert has, the better he can discuss your project.",
        },
        {
          question: "Can I see examples of your woodworking?",
          answer:
            "Yes. Our Work shows raised garden beds, planters, a privacy fence section, bookcase and cabinet work, and woodworking details. Each project is different, so ask Robert about your specific idea.",
        },
      ],
    },
    {
      slug: "custom-furniture-cabinetry",
      name: "Custom Furniture & Cabinetry",
      h1: "Custom Furniture & Cabinetry in Escanaba, MI",
      seoTitle: "Custom Furniture & Cabinets in Escanaba, MI",
      shortDescription:
        "Functional, handcrafted furniture and wooden storage designed around your space, from custom shelving to kitchen cabinet improvements.",
      metaDescription:
        "Custom furniture, shelving and cabinet improvements in Escanaba, MI. Handcrafted wooden storage built around your space by veteran-owned 40 Acres Handyman.",
      description:
        "Get functional, handcrafted furniture and cabinetry designed around your space. From custom shelving and wooden storage to kitchen cabinet improvements and outdoor furniture, Robert Pearson takes pride in building pieces that serve a purpose.",
      image: photo("custom-wood-bookshelf-angle.webp"),
      imageAlt: "Handcrafted wooden bookcase with an arched top standing in a living room",
      imagePosition: "center 35%",
      sections: [
        {
          heading: "Furniture and storage made to fit your space",
          paragraphs: [
            "Store-bought furniture does not always fit the room, the wall or the way you live. 40 Acres Handyman Services builds functional wooden pieces around your space and needs: custom shelving, wooden storage solutions, furniture for indoors or outdoors, and improvements to existing kitchen cabinets.",
            "Robert's work includes a tall wooden bookcase with an arched top, wooden pull-out cabinet drawers, a raised-panel oak cabinet door, and close-up detail work on frames and tabletop edges. You can browse these in [Our Work](/work).",
          ],
        },
        {
          heading: "Start with the space, the purpose and the measurements",
          paragraphs: [
            "The best custom pieces begin with a few practical questions. How much room is available? What will it hold or be used for? What other furniture or finishes should it sit alongside? Sharing measurements, photos of the space and any ideas you have collected lets Robert discuss realistic options before any work begins.",
          ],
        },
        {
          heading: "Cabinet improvements",
          paragraphs: [
            "If you are looking at kitchen cabinets, tell Robert what you would like to improve, such as drawers, doors or the way storage is arranged. This service is about improving cabinets and storage. It is not a full kitchen renovation service.",
            "For outdoor woodworking and wood repairs, see [carpentry and woodworking](/services/carpentry-woodworking). For repairs around the house, see [general handyman and home repairs](/services/general-handyman-home-repairs).",
          ],
        },
      ],
      estimateTips: [
        "What you would like made or improved (shelving, a cabinet, a table, storage)",
        "Available space and approximate measurements",
        "How it will be used and what it needs to hold",
        "Photos of the space and any reference designs you like",
        "Indoor or outdoor use",
      ],
      examples: [
        {
          src: photo("custom-wood-bookshelf-front.webp"),
          alt: "Tall handcrafted wooden bookcase with an arched top, seen from the front",
          title: "Custom wooden bookcase",
          text: "A handcrafted bookcase with an arched top detail.",
        },
        {
          src: photo("cabinet-pull-out-drawers.webp"),
          alt: "Wooden cabinet with two pull-out drawers holding food storage containers",
          title: "Pull-out cabinet drawers",
          text: "Wooden pull-out drawers for cabinet storage.",
        },
        {
          src: photo("oak-cabinet-door.webp"),
          alt: "Raised-panel oak cabinet door resting on a workbench",
          title: "Raised-panel cabinet door",
          text: "A raised-panel oak cabinet door.",
        },
      ],
      relatedSlugs: [
        "carpentry-woodworking",
        "general-handyman-home-repairs",
        "small-remodels-bathroom-remodeling",
        "painting",
      ],
      commonProjects: [
        "Custom furniture",
        "Custom shelving",
        "Outdoor furniture",
        "Kitchen cabinet improvements",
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
            "Cabinet improvements are part of this service. Describe what you would like changed in your estimate request and Robert will discuss the options. Full kitchen renovations are not what this service covers.",
        },
        {
          question: "Do you build custom shelving and storage?",
          answer:
            "Yes. Custom shelving and wooden storage solutions are designed around your space. Share your measurements and ideas to get started.",
        },
        {
          question: "What information do you need to discuss a custom piece?",
          answer:
            "The space available, approximate measurements, what the piece will be used for and any photos or design ideas you have. If you are unsure about any of it, Robert can talk it through with you.",
        },
        {
          question: "Do you build outdoor furniture?",
          answer:
            "Outdoor furniture is part of this service. Tell Robert what you have in mind, where it will go and how it will be used.",
        },
        {
          question: "Can I see examples of your furniture and cabinet work?",
          answer:
            "Yes. Our Work shows a custom bookcase, pull-out cabinet drawers, a raised-panel cabinet door and woodworking details. Each piece is built for a specific purpose, so ask about your own project.",
        },
      ],
    },
    {
      slug: "general-handyman-home-repairs",
      name: "General Handyman & Home Repairs",
      h1: "Handyman & Home Repair Services in Escanaba, MI",
      seoTitle: "Home Repair Services in Escanaba, MI | 40 Acres",
      shortDescription:
        "Dependable repairs and maintenance for homes and businesses. A short fix or a long to-do list, no job is too small.",
      metaDescription:
        "Handyman and home repair services in Escanaba, MI for homes and businesses. Small repairs, maintenance and to-do lists from veteran-owned 40 Acres Handyman.",
      description:
        "Dependable handyman services for homes and businesses. Whether it is a single repair or a long to-do list, Robert Pearson brings 20 years of home repair experience, personal service and workmanship he stands behind.",
      image: "/images/illustrative/handyman-tools-workbench.webp",
      imageAlt: "Illustrative image: handyman tools neatly arranged on a wooden workbench",
      sections: [
        {
          heading: "Why small repairs are worth taking care of",
          paragraphs: [
            "Most homes and small commercial properties collect a running list of things that need attention: something that stopped working properly, something that was damaged, something that has been waiting for months. 40 Acres Handyman Services helps property owners in Escanaba and surrounding Upper Peninsula communities work through that list, one repair at a time or all together.",
            "Taking care of small issues early can keep them from turning into larger, more disruptive problems. A single visit that covers several items can also be easier to schedule than finding a different person for each one. Robert's approach is that no job is too small, so a short list is as welcome as a long one.",
          ],
        },
        {
          heading: "Residential and commercial properties",
          paragraphs: [
            "Robert works with homeowners as well as businesses and other commercial properties. You deal directly with the owner, who listens to what you need, explains what the job involves and stands behind the finished work with a workmanship guarantee. 40 Acres Handyman Services is veteran-owned and insured, and offers discounts to senior citizens and veterans, so be sure to ask when you request your estimate.",
          ],
        },
        {
          heading: "How to describe your repair needs",
          paragraphs: [
            "When you request an estimate, describe each item as plainly as you can. Photos help, and so does a note about where the work is and whether it is a home or a business. You can include several items in one request and Robert will talk through the whole list with you. Start on the [contact page](/contact) or call (906) 241-1191.",
          ],
        },
        {
          heading: "Services that often go together",
          paragraphs: [
            "If your list includes wood repairs or new woodwork, see [carpentry and woodworking](/services/carpentry-woodworking) or [custom furniture and cabinetry](/services/custom-furniture-cabinetry). Touch-up and refresh work is covered under [painting](/services/painting), larger improvements under [small remodels](/services/small-remodels-bathroom-remodeling), and outdoor tidying under [yard work and junk removal](/services/yard-work-junk-removal).",
          ],
        },
      ],
      estimateTips: [
        "A list of the repairs or tasks, even if it is long",
        "Photos of each problem area",
        "Where the work is located and whether it is a home or business",
        "Anything that is urgent or time sensitive",
        "Any questions about discounts for seniors or veterans",
      ],
      relatedSlugs: [
        "carpentry-woodworking",
        "painting",
        "small-remodels-bathroom-remodeling",
        "yard-work-junk-removal",
      ],
      commonProjects: [
        "Everyday home repairs",
        "Property maintenance",
        "Small home improvement projects",
        "Residential and commercial properties",
        "To-do lists with several small items",
      ],
      benefits: [
        "No job is too small",
        "Direct communication with the owner",
        "Workmanship guaranteed and fully insured",
      ],
      faqs: [
        {
          question: "What kinds of repairs can I ask about?",
          answer:
            "Describe the repair in your estimate request and Robert will let you know whether he can take it on. The focus is everyday home and property repairs. Work in regulated trades, such as plumbing and electrical, is not listed on this site.",
        },
        {
          question: "Can I combine several small repairs in one estimate?",
          answer:
            "Yes. List everything you would like help with and Robert will go over the whole list with you.",
        },
        {
          question: "Do you work on commercial properties?",
          answer:
            "Yes. 40 Acres Handyman Services serves residential and commercial customers. Describe the property and the work when you request your estimate.",
        },
        {
          question: "How is the cost of a repair determined?",
          answer:
            "Cost depends on the work involved, any materials and the scope of the project. Robert reviews what you need and provides an estimate.",
        },
        {
          question: "Do you offer senior or veteran discounts?",
          answer:
            "Yes. Discounts are available for senior citizens and veterans. Ask Robert about them when you request your estimate.",
        },
      ],
    },
    {
      slug: "painting",
      name: "Painting",
      h1: "Painting Services in Escanaba, MI",
      seoTitle: "Painting Services in Escanaba, MI | 40 Acres",
      shortDescription:
        "Painting, touch-ups and surface refreshes for homes and businesses, done with careful attention to detail.",
      metaDescription:
        "Painting services in Escanaba, MI for homes and businesses: touch-ups and surface refreshes from veteran-owned 40 Acres Handyman Services. Request an estimate.",
      description:
        "A fresh coat of paint is one of the simplest ways to refresh a space. Robert Pearson helps homeowners and businesses with painting, touch-ups and surface refreshes, with careful attention to the finished result.",
      image: "/images/illustrative/interior-wall-painting.webp",
      imageAlt: "Illustrative image: a roller applying paint to an interior wall",
      sections: [
        {
          heading: "Paint, touch-ups and surface refreshes",
          paragraphs: [
            "Painting is often the finishing step that makes a space feel cared for, whether you are tidying up after a repair, freshening a worn area or updating a room as part of a small project. 40 Acres Handyman Services helps residential and commercial customers in Escanaba and surrounding communities with practical painting work.",
            "Because Robert is an owner-operator, you discuss the work directly with the person who will do it, and he stands behind the finished result.",
          ],
        },
        {
          heading: "Painting alongside other work",
          paragraphs: [
            "Painting often goes hand in hand with other jobs. If a repair leaves a surface that needs refinishing, you can ask about painting in the same estimate. See [general handyman and home repairs](/services/general-handyman-home-repairs) for everyday fixes and [small remodels](/services/small-remodels-bathroom-remodeling) for practical home improvements.",
          ],
        },
        {
          heading: "Tell Robert about the surfaces",
          paragraphs: [
            "Photos are the quickest way to show what you have. Send pictures of the walls, trim or other surfaces, mention roughly how large the area is, and say whether you want a touch-up or a full refresh. Robert will let you know whether the project is a good fit.",
          ],
        },
      ],
      estimateTips: [
        "Photos of the surfaces you want painted",
        "Roughly how large the area is",
        "Whether you want a touch-up or a full refresh",
        "Whether it is a home or a business",
        "Any other repairs you would like included",
      ],
      relatedSlugs: [
        "general-handyman-home-repairs",
        "small-remodels-bathroom-remodeling",
        "carpentry-woodworking",
        "custom-furniture-cabinetry",
      ],
      commonProjects: [
        "Painting",
        "Touch-ups",
        "Surface refreshes",
        "Practical property improvements",
      ],
      benefits: [
        "Careful attention to detail",
        "Homes and businesses",
        "Workmanship Robert stands behind",
      ],
      faqs: [
        {
          question: "Do you do touch-ups or only full rooms?",
          answer:
            "Touch-ups and surface refreshes are part of the painting service. Describe the area and include photos so Robert can discuss what is needed.",
        },
        {
          question: "Can I include painting with other repairs?",
          answer:
            "Yes. Mention painting in your estimate request along with any other repairs or small projects, and Robert will cover the whole list with you.",
        },
        {
          question: "What should I send to get an estimate?",
          answer:
            "Photos of the surfaces, a rough idea of the size of the area and whether you want a touch-up or a complete refresh. Details about the property and its location help too.",
        },
        {
          question: "Do you do exterior painting or cabinet refinishing?",
          answer:
            "Describe the project in your estimate request and Robert will let you know whether it is something he can take on.",
        },
      ],
    },
    {
      slug: "yard-work-junk-removal",
      name: "Yard Work & Junk Removal",
      h1: "Yard Work & Junk Removal in Escanaba, MI",
      seoTitle: "Yard Work & Junk Removal in Escanaba, MI",
      shortDescription:
        "General yard work, outdoor property maintenance, property cleanup and junk removal assistance for homes and businesses.",
      metaDescription:
        "Yard work, property cleanup and junk removal assistance in Escanaba, MI from veteran-owned 40 Acres Handyman. Describe your cleanup and request an estimate.",
      description:
        "Keep your property tidy with help from 40 Acres Handyman Services. Robert Pearson helps with general yard work, outdoor property maintenance, property cleanup and junk removal assistance for homes and businesses.",
      image: photo("raised-garden-bed-front.webp"),
      imageAlt: "Grassy lawn with a wooden raised garden bed and evergreen trees in the distance",
      imagePosition: "center 60%",
      sections: [
        {
          heading: "Outdoor upkeep and property cleanup",
          paragraphs: [
            "A tidy yard and a clear property make a real difference, whether you are keeping up your home, preparing a space for a project or dealing with a buildup of items you no longer want. 40 Acres Handyman Services helps residential and commercial customers around Escanaba with general yard work, outdoor property maintenance, property cleanup and junk removal assistance.",
          ],
        },
        {
          heading: "Describe the cleanup when you request an estimate",
          paragraphs: [
            "Every cleanup is different, so be as specific as you can: what needs to go, roughly how much there is, where it is located, and whether anything is heavy or hard to reach. Photos are especially helpful. Robert will talk through what is involved before any work is scheduled and will let you know honestly whether the job is a good fit.",
          ],
        },
        {
          heading: "Outdoor jobs and repairs together",
          paragraphs: [
            "If your outdoor list also includes repairs, see [general handyman and home repairs](/services/general-handyman-home-repairs). For wood projects such as planters or fence sections, see [carpentry and woodworking](/services/carpentry-woodworking).",
          ],
        },
      ],
      estimateTips: [
        "What needs to be cleaned up, removed or maintained",
        "Roughly how much there is and where it is located",
        "Photos of the area and the items",
        "Anything heavy, bulky or hard to reach",
        "Whether it is a home or a business",
      ],
      relatedSlugs: [
        "general-handyman-home-repairs",
        "carpentry-woodworking",
        "painting",
        "small-remodels-bathroom-remodeling",
      ],
      commonProjects: [
        "General yard work",
        "Outdoor property maintenance",
        "Property cleanup",
        "Junk removal assistance",
      ],
      benefits: [
        "Help for homes and businesses",
        "Straightforward, personal communication",
        "No job is too small",
      ],
      faqs: [
        {
          question: "What yard work and cleanup do you help with?",
          answer:
            "General yard work, outdoor property maintenance, property cleanup and junk removal assistance. Describe what you need in your estimate request and Robert will tell you whether he can help.",
        },
        {
          question: "What should I tell you about the items to be removed?",
          answer:
            "What the items are, roughly how much there is, where they are located and whether anything is heavy or hard to reach. Photos help Robert understand the job.",
        },
        {
          question: "Can I combine cleanup with other work?",
          answer:
            "Yes. Include everything you would like help with in one estimate request and Robert will go through the list with you.",
        },
        {
          question: "How is the cost determined?",
          answer:
            "Cost depends on the amount of work involved and the details of your property. Robert reviews your request and provides an estimate.",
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
    heading: "Your Local Veteran-Owned Handyman",
    pageTitle: "Veteran-Owned Handyman in Escanaba, MI",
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
    slogan: "Does good work.",
    explore:
      "Explore Robert's [handyman and home improvement services](/services), see examples of his carpentry and woodworking in [Our Work](/work), or check the [communities he serves](/service-areas).",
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
      description:
        "Robert is a veteran. Integrity, dedication and personal accountability guide how he runs the business.",
      icon: "flag",
    },
    {
      label: "20 Years of Home Repair Experience",
      description:
        "Hands-on experience with repairs, woodworking and improvements, including remodeling three of his own homes.",
      icon: "hammer",
    },
    {
      label: "Insured",
      description:
        "40 Acres Handyman Services is insured. Ask Robert if you have questions about your specific project.",
      icon: "shield",
    },
    {
      label: "Workmanship Guaranteed",
      description: "Robert stands behind his work, and his name is on every project.",
      icon: "badge",
    },
    {
      label: "Senior & Veteran Discounts",
      description:
        "Discounts are available for senior citizens and veterans. Ask when you request your estimate.",
      icon: "tag",
    },
    {
      label: "No Job Is Too Small",
      description:
        "From a single repair to a longer to-do list, you talk directly with Robert about what you need.",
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
      question: "What handyman services do you offer in Escanaba?",
      answer:
        "40 Acres Handyman Services handles small remodels, carpentry and woodworking, custom furniture and cabinetry, general home repairs, painting, and yard work and junk removal. Describe your project and Robert will let you know whether he can help.",
    },
    {
      question: "Do you take on small home repair projects?",
      answer:
        "Yes. No job is too small. A single repair is as welcome as a longer list of projects.",
    },
    {
      question: "Can I combine multiple repairs into one estimate?",
      answer:
        "Yes. List everything you would like help with in one request and Robert will go through the whole list with you.",
    },
    {
      question: "Do you work with residential and commercial customers?",
      answer:
        "Yes. 40 Acres Handyman Services serves homeowners and commercial customers in Escanaba and surrounding Upper Peninsula communities.",
    },
    {
      question: "Are you insured?",
      answer:
        "Yes. 40 Acres Handyman Services is insured. If you have questions about your specific project, ask Robert when you request your estimate.",
    },
    {
      question: "Do you offer senior citizen or veteran discounts?",
      answer:
        "Yes. Discounts are available for senior citizens and veterans. Ask Robert about them when you request your estimate.",
    },
    {
      question: "Can you build custom furniture or wooden storage solutions?",
      answer:
        "Yes. Custom furniture, shelving and wooden storage are part of the work, along with carpentry and cabinet improvements. See Custom Furniture & Cabinetry for examples, and share your space, measurements and ideas in your estimate request.",
    },
    {
      question: "What communities do you serve?",
      answer:
        "Robert is based in Escanaba and also serves Gladstone, Rapid River, Manistique, Iron Mountain, Kingsford and Marquette. Contact him to confirm availability for your project and location.",
    },
    {
      question: "How do I request an estimate?",
      answer:
        "Call (906) 241-1191 or submit the estimate form on this site with details about your project. Robert will follow up to discuss your needs and provide an estimate.",
    },
    {
      question: "How is the cost of a handyman project determined?",
      answer:
        "Cost depends on the type of work, the materials involved and the scope of the project. Robert reviews what you need and provides an estimate based on your specific project.",
    },
  ] as ServiceFaq[],

  // ---- Per-page SEO (titles/descriptions for non-service pages) ----
  seo: {
    services: {
      title: "Handyman Services in Escanaba, MI | 40 Acres",
      description:
        "Handyman services in Escanaba, MI: small remodels, carpentry, custom furniture and cabinetry, home repairs, painting and yard work. Veteran-owned and insured.",
    },
    about: {
      title: "Veteran-Owned Handyman in Escanaba, MI | 40 Acres",
      description:
        "Meet Robert Pearson, veteran owner of 40 Acres Handyman Services in Escanaba, MI: 20 years of home repair experience and workmanship he stands behind.",
    },
    work: {
      title: "Handyman & Woodworking Projects | 40 Acres",
      description:
        "See carpentry, custom furniture, cabinetry and outdoor woodworking projects by Robert Pearson of 40 Acres Handyman Services in Escanaba, MI.",
    },
    areas: {
      title: "Handyman Services in Michigan's Upper Peninsula",
      description:
        "Handyman services based in Escanaba, MI, serving Gladstone, Rapid River, Manistique, Iron Mountain, Kingsford and Marquette. Confirm availability with Robert.",
    },
    contact: {
      title: "Request a Handyman Estimate in Escanaba, MI",
      description:
        "Request a handyman estimate from 40 Acres Handyman Services in Escanaba, MI. Describe your project online or call (906) 241-1191 to talk with Robert.",
    },
  },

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
