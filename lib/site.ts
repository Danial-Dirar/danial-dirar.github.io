export const site = {
  name: "Danial Dirar",
  fullName: "Md. Danial Dirar",
  handle: "danial",
  role: "ML/AI & Software Engineer",
  tagline: "Machine Learning · Generative AI · Local AI for business",
  description:
    "Md. Danial Dirar is an ML/AI and software engineer in Dhaka, Bangladesh, building machine learning, generative AI and private local AI for businesses, and researching groundwater in the Barind Tract.",
  url: "https://danial-dirar.github.io",
  email: "danieldirar@protonmail.com",
  /** Same number as on the CV; WhatsApp takes it without the + or spaces. */
  phone: "+880 1818-843999",
  whatsapp: "https://wa.me/8801818843999",
  location: "Dhaka, Bangladesh · Remote worldwide",
  social: {
    github: "https://github.com/Danial-Dirar",
    scholar: "https://scholar.google.com/citations?user=OeiDTrwAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/md-danial-dirar/",
    orcid: "https://orcid.org/0009-0002-4081-4175",
  },
  /**
   * Search-console ownership codes. Paste the `content` value of the meta
   * tag Google Search Console / Bing Webmaster Tools gives you; empty means
   * no tag is emitted.
   */
  verification: {
    google: "vEETSPACe9KGiNpAp2dOQf4U73KmqA2C5Xqik0zDnQQ",
    bing: "",
  },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;
