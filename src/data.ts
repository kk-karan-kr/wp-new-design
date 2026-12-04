import { LayoutTemplate, ShoppingCart, Puzzle, Wind, ShieldCheck, Search, PenTool, Code2, Rocket } from 'lucide-react';

export const services = [
  {
    Icon: LayoutTemplate,
    title: 'Custom Theme Development',
    desc: 'Pixel-perfect, hand-coded themes built from scratch — no bloated page builders.',
    tags: ['Gutenberg blocks', 'Figma to WP', 'Reusable templates'],
  },
  {
    Icon: ShoppingCart,
    title: 'WooCommerce Builds',
    desc: 'High-converting storefronts with friction-free checkout and gateways configured end to end.',
    tags: ['Checkout flow', 'Subscriptions', 'Gateways'],
  },
  {
    Icon: Puzzle,
    title: 'Plugin & API Development',
    desc: 'Custom plugins that wire WordPress into your CRM, ERP, payment stack or anything with an API.',
    tags: ['REST API', 'Webhooks', 'CRM sync'],
  },
  {
    Icon: Wind,
    title: 'Speed & Core Web Vitals',
    desc: 'We refactor, cache and compress until every page passes Core Web Vitals.',
    tags: ['Sub-1s LCP', 'CDN', 'Image pipelines'],
  },
  {
    Icon: ShieldCheck,
    title: 'Security & Maintenance',
    desc: 'Hardened logins, firewalls, malware monitoring and off-site backups. Always online.',
    tags: ['WAF', 'Backups', 'Uptime monitor'],
  },
];

export const steps = [
  {
    n: '01',
    Icon: Search,
    title: 'Discover',
    desc: 'We dig into your goals, audience and competitors, then define exactly what the site must achieve.',
  },
  {
    n: '02',
    Icon: PenTool,
    title: 'Design',
    desc: 'High-fidelity designs with motion baked in from the start. You approve every screen first.',
  },
  {
    n: '03',
    Icon: Code2,
    title: 'Develop',
    desc: 'Hand-coded themes, tuned queries, staged deploys. You watch progress on a live link.',
  },
  {
    n: '04',
    Icon: Rocket,
    title: 'Launch & Grow',
    desc: 'Speed audit, SEO checks, analytics wired in, then a zero-downtime launch.',
  },
];

export const projects = [
  { title: 'Aurelia Fine Jewellery', category: 'WooCommerce', url: 'https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: '+212% revenue' },
  { title: 'Northwind Consulting', category: 'Corporate', url: 'https://images.pexels.com/photos/1181449/pexels-photo-1181449.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: '3x more leads' },
  { title: 'Bistro Verde', category: 'Restaurant', url: 'https://images.pexels.com/photos/8864543/pexels-photo-8864543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: 'Full bookings' },
  { title: 'Meridian Realty', category: 'Corporate', url: 'https://images.pexels.com/photos/10964081/pexels-photo-10964081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: '0.8s load time' },
  { title: 'Peak Travel Co.', category: 'Blog', url: 'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: '180k readers' },
  { title: 'MedCare Clinics', category: 'Healthcare', url: 'https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: 'Online visits' },
  { title: 'Vela Fashion Store', category: 'WooCommerce', url: 'https://images.pexels.com/photos/6956903/pexels-photo-6956903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: '+64% AOV' },
  { title: 'Pulse Analytics', category: 'SaaS', url: 'https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', metric: 'Headless WP' },
];

export const projectFilters = ['All', 'WooCommerce', 'Corporate', 'Blog', 'Healthcare', 'SaaS', 'Restaurant'];

export const plans = [
  {
    name: 'Launch',
    price: 999,
    period: 'one-time',
    tagline: 'A sharp, fast presence for new businesses.',
    features: ['Up to 6 custom pages', 'Hand-coded responsive theme', 'On-page SEO setup', 'Forms + analytics', '2 weeks delivery'],
    highlight: false,
  },
  {
    name: 'Growth',
    price: 2499,
    period: 'one-time',
    tagline: 'Turn your site into a sales engine.',
    features: ['Up to 15 pages + blog', 'WooCommerce store', 'Custom block library', 'Core Web Vitals tuning', 'CRM / API integrations', '60 days support'],
    highlight: true,
  },
  {
    name: 'Care Plan',
    price: 149,
    period: 'per month',
    tagline: 'Fast, safe and up to date — forever.',
    features: ['Weekly updates & backups', 'Security monitoring & WAF', 'Uptime + speed reports', '2h edits monthly'],
    highlight: false,
  },
];

export const stats = [
  { value: 250, suffix: '+', label: 'Projects shipped' },
  { value: 98, suffix: '%', label: 'Clients return' },
  { value: 99, suffix: '/100', label: 'Lighthouse score' },
  { value: 14, suffix: ' days', label: 'Avg. launch time' },
];
