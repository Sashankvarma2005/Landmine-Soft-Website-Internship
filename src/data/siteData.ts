import {
  Activity,
  AppWindow,
  Blocks,
  Brush,
  Cloud,
  Code2,
  Database,
  Fingerprint,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'

export const services = [
  {
    title: 'Web Development',
    description:
      'Fast, accessible websites and web apps with clean architecture, SEO, and measurable performance.',
    Icon: Globe,
  },
  {
    title: 'Mobile App Development',
    description:
      'Cross-platform mobile experiences that feel native, ship quickly, and scale with your roadmap.',
    Icon: Smartphone,
  },
  {
    title: 'UI/UX Design',
    description:
      'Design systems, product flows, and pixel-perfect interfaces built for conversion and clarity.',
    Icon: Brush,
  },
  {
    title: 'Backend & API Development',
    description:
      'Secure APIs, event-driven services, and data models that keep your product reliable under load.',
    Icon: Server,
  },
] as const

export const reasons = [
  {
    title: 'Product-minded delivery',
    description:
      'We optimize for outcomes, not output—aligning features to business goals and customer value.',
    Icon: Sparkles,
  },
  {
    title: 'Security by design',
    description:
      'Pragmatic threat modeling, least-privilege access, and secure defaults baked into every build.',
    Icon: ShieldCheck,
  },
  {
    title: 'Performance that’s visible',
    description:
      'Core Web Vitals, fast APIs, and tight bundles so your users feel speed on every interaction.',
    Icon: Activity,
  },
  {
    title: 'Clean systems, fewer surprises',
    description:
      'Maintainable codebases, reusable components, and clear documentation to keep momentum.',
    Icon: Layers,
  },
] as const

export const technologies = [
  { name: 'React', Icon: AppWindow },
  { name: 'TypeScript', Icon: Code2 },
  { name: 'Node.js', Icon: Blocks },
  { name: 'PostgreSQL', Icon: Database },
  { name: 'Cloud', Icon: Cloud },
  { name: 'Auth', Icon: Fingerprint },
] as const

export const testimonials = [
  {
    quote:
      'Landmine Soft took our messy MVP and turned it into a product we could actually sell—without losing speed.',
    name: 'Aarav Mehta',
    role: 'Founder, Nimbus SaaS',
  },
  {
    quote:
      'Their UI/UX system immediately improved our onboarding conversion and reduced support tickets.',
    name: 'Riya Sharma',
    role: 'Product Lead, ArgoPay',
  },
  {
    quote:
      'Clear communication, strong engineering discipline, and delivery we could trust week after week.',
    name: 'Daniel Cruz',
    role: 'CTO, Northwind Labs',
  },
] as const

export const jobs = [
  {
    title: 'Frontend Developer (React)',
    location: 'Remote / India',
    level: 'Intern / Junior',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Backend Developer (Node)',
    location: 'Hybrid',
    level: 'Junior',
    tags: ['Node.js', 'Postgres', 'APIs'],
  },
  {
    title: 'UI/UX Designer',
    location: 'Remote',
    level: 'Junior',
    tags: ['Figma', 'Design Systems', 'Prototyping'],
  },
] as const

export const team = [
  {
    name: 'Neha Verma',
    role: 'Product & Strategy',
    bio: 'Bridges business goals and product execution with a bias for clarity.',
  },
  {
    name: 'Arjun Nair',
    role: 'Frontend Engineering',
    bio: 'Builds fast, accessible interfaces and reusable design systems.',
  },
  {
    name: 'Sana Khan',
    role: 'Backend Engineering',
    bio: 'Designs secure APIs and scalable data models with clean observability.',
  },
  {
    name: 'Vikram Reddy',
    role: 'QA & Reliability',
    bio: 'Ensures quality with practical automation and real-world test strategy.',
  },
] as const

