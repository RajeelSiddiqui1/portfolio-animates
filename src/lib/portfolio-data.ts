import { PlaceHolderImages } from './placeholder-images';

export const developerData = {
  name: "Rajeel",
  tagline: "Senior Full-Stack Engineer & Architect",
  bio: "Specializing in building exceptional digital experiences that combine robust back-end architecture with pixel-perfect, interactive front-end interfaces.",
  email: "contact@rajeel-dev.info",
  phone: "+1 (555) 123-4567",
  location: "New York, USA",
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    twitter: "https://twitter.com/",
  },
};

export const skills = {
  frontend: [
    { name: "React / Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Three.js / GSAP", level: 85 },
    { name: "Vue.js", level: 80 },
  ],
  backend: [
    { name: "Node.js / NestJS", level: 90 },
    { name: "Python / Django", level: 85 },
    { name: "Go", level: 75 },
    { name: "GraphQL", level: 88 },
  ],
  database: [
    { name: "PostgreSQL", level: 92 },
    { name: "MongoDB", level: 88 },
    { name: "Redis", level: 85 },
    { name: "Firebase", level: 90 },
  ],
  devops: [
    { name: "Docker / Kubernetes", level: 82 },
    { name: "AWS / Google Cloud", level: 85 },
    { name: "CI/CD (GitHub Actions)", level: 88 },
    { name: "Terraform", level: 75 },
  ],
};

export const experiences = [
  {
    company: "TechFlow Systems",
    role: "Senior Full-Stack Lead",
    period: "2021 - Present",
    contributions: [
      "Architected a scalable microservices ecosystem using NestJS and Kubernetes.",
      "Led a team of 8 developers in delivering a high-performance FinTech dashboard.",
      "Improved system performance by 40% through Redis caching and query optimization.",
    ],
    logo: "https://picsum.photos/seed/techflow/100/100",
  },
  {
    company: "InnoVibe Studio",
    role: "Full-Stack Developer",
    period: "2018 - 2021",
    contributions: [
      "Developed a comprehensive e-commerce platform with Next.js and Stripe integration.",
      "Implemented a real-time analytics engine using Python and WebSockets.",
      "Collaborated with UI/UX designers to create a design system used across 4 major apps.",
    ],
    logo: "https://picsum.photos/seed/innovibe/100/100",
  },
  {
    company: "WebCraft Solutions",
    role: "Junior Web Developer",
    period: "2016 - 2018",
    contributions: [
      "Maintained and updated legacy WordPress and PHP applications.",
      "Built responsive landing pages for high-traffic marketing campaigns.",
      "Assisted in migrating on-premise servers to AWS Cloud.",
    ],
    logo: "https://picsum.photos/seed/webcraft/100/100",
  },
];

export const education = [
  {
    institution: "Stanford University",
    degree: "M.S. in Computer Science",
    years: "2014 - 2016",
    achievements: "Specialization in Artificial Intelligence and Web Systems.",
    logo: "https://picsum.photos/seed/stanford/100/100",
  },
  {
    institution: "University of Toronto",
    degree: "B.S. in Software Engineering",
    years: "2010 - 2014",
    achievements: "Dean's List for all four years. Graduated with honors.",
    logo: "https://picsum.photos/seed/utoronto/100/100",
  },
];

export const projects = [
  {
    id: "p1",
    title: "Echelon SaaS Dashboard",
    description: "A comprehensive SaaS management platform for tracking real-time metrics, user engagement, and revenue projections. Features advanced data visualization and complex state management.",
    longDescription: "Built with Next.js, Recharts, and Framer Motion. This dashboard provides users with an immersive data analysis experience. The backend leverages Node.js microservices and PostgreSQL for robust data integrity.",
    technologies: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Recharts"],
    image: PlaceHolderImages.find(img => img.id === 'project-1')?.imageUrl || "",
    link: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: "p2",
    title: "Lumina E-Commerce",
    description: "High-performance e-commerce storefront with headless CMS integration, multi-currency support, and localized checkout experiences.",
    longDescription: "Utilizes Shopify Storefront API with a custom Next.js frontend. Implements server-side rendering for optimal SEO and dynamic inventory updates via WebSockets.",
    technologies: ["React", "NestJS", "Stripe", "Redis", "Shopify API"],
    image: PlaceHolderImages.find(img => img.id === 'project-2')?.imageUrl || "",
    link: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: "p3",
    title: "Pulse Mobile App",
    description: "A secure and intuitive FinTech mobile application focusing on personal wealth management and crypto-currency tracking.",
    longDescription: "Cross-platform mobile application developed using React Native. Features biometric authentication, real-time push notifications, and detailed transaction history visualization.",
    technologies: ["React Native", "Firebase", "Node.js", "GraphQL", "Python"],
    image: PlaceHolderImages.find(img => img.id === 'project-3')?.imageUrl || "",
    link: "https://github.com",
    demo: "https://demo.com",
  },
];

export const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    year: "2023",
    image: PlaceHolderImages.find(img => img.id === 'cert-1')?.imageUrl || "",
    link: "#",
  },
  {
    title: "Google Professional Cloud Architect",
    issuer: "Google Cloud",
    year: "2022",
    image: "https://picsum.photos/seed/gcp-cert/400/300",
    link: "#",
  },
  {
    title: "Meta Front-End Developer Professional",
    issuer: "Coursera / Meta",
    year: "2021",
    image: "https://picsum.photos/seed/meta-cert/400/300",
    link: "#",
  },
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO at TechFlow",
    text: "Rajeel is an exceptional developer who brings both technical depth and creative vision to every project. His ability to architect complex systems is unmatched.",
    avatar: "https://picsum.photos/seed/avatar1/100/100",
  },
  {
    name: "Michael Chen",
    role: "Product Manager at InnoVibe",
    text: "Working with Rajeel was a game-changer for our team. He consistently delivered high-quality code and provided valuable insights that shaped our product direction.",
    avatar: "https://picsum.photos/seed/avatar2/100/100",
  },
  {
    name: "Elena Rodriguez",
    role: "Lead Designer at CreativePulse",
    text: "It's rare to find a developer who truly understands design. Rajeel translated our complex UI prototypes into fluid, animated interfaces with perfect precision.",
    avatar: "https://picsum.photos/seed/avatar3/100/100",
  },
];
