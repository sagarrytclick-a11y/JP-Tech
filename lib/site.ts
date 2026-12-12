/**
 * Canonical site URL.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL  — set this to force a domain (e.g. the custom domain).
 *  2. VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL — set automatically by Vercel,
 *     so canonicals stay correct on the *.vercel.app domain until
 *     jptechnologies.co is attached.
 *  3. Production domain     — final fallback.
 */
const vercelUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
  process.env.VERCEL_URL?.trim();

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelUrl ? `https://${vercelUrl.replace(/^https?:\/\//, '')}` : '') ||
  'https://jptechnologies.co'
).replace(/\/+$/, '');

export const site = {
  name: 'JP Technology',
  legalName: 'JP Technology Private Limited',
  tagline: 'Web, CRM & App Development Company',
  url: resolvedSiteUrl,
  email: 'Abhishek@vidyavriddhi.com',
  phone: '+91-9839865347',
  phoneHref: '+919839865347',
  address:
    'S0-2, Geniefolks Building (2nd Floor), Block A, Plot No. A-28, Sector 4, Noida, Uttar Pradesh - 201301',
  addressShort: 'Sector 4, Noida, Uttar Pradesh',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Geniefolks+Building+Block+A+Plot+A-28+Sector+4+Noida',
  emailFrom: 'JP Technology <Abhishek@vidyavriddhi.com>',

  social: {
    linkedin:
      'https://www.linkedin.com/posts/webdevelopment-digitalsolutions-jptechnologies-share-7355892852918235136-ZvJY/',
    facebook: 'https://www.facebook.com/profile.php?id=61596809047664',
    instagram: 'https://www.instagram.com/jptechnologies123/',
  },

  nav: [
    {
      label: 'Services',
      href: '/services',
      children: [
        {
          label: 'Web Development',
          href: '/services/web-development',
          desc: 'Fast, SEO-ready sites and portals',
        },
        {
          label: 'CRM & Dashboards',
          href: '/services/crm-development',
          desc: 'Pipelines, routing and reporting',
        },
        {
          label: 'Mobile Apps',
          href: '/services/mobile-apps',
          desc: 'iOS, Android and field apps',
        },
        {
          label: 'SaaS Platforms',
          href: '/services/saas-development',
          desc: 'Subscriptions, roles and billing',
        },
        {
          label: 'Internal Tools',
          href: '/services/internal-tools',
          desc: 'Operations, inventory and approvals',
        },
        {
          label: 'All Services',
          href: '/services',
          desc: 'See how the pieces fit together',
        },
      ],
    },
    { label: 'Portfolio', href: '/#work' },
    {
      label: 'Industries',
      href: '/#industries',
      children: [
        {
          label: 'Automotive',
          href: '/#industries-automotive',
          desc: 'Dealer portals, warranty, claims',
        },
        {
          label: 'Edtech',
          href: '/#industries-edtech',
          desc: 'Admissions, learning, student services',
        },
        {
          label: 'SaaS',
          href: '/#industries-saas',
          desc: 'Multi-tenant products, billing',
        },
        {
          label: 'Healthcare',
          href: '/#industries-healthcare',
          desc: 'Appointments, records, care coordination',
        },
        {
          label: 'Fintech',
          href: '/#industries-fintech',
          desc: 'Onboarding, dashboards, compliance',
        },
        {
          label: 'Real estate',
          href: '/#industries-real-estate',
          desc: 'Listings, enquiries, agent operations',
        },
        {
          label: 'E-commerce',
          href: '/#industries-ecommerce',
          desc: 'Storefronts, catalogues, order ops',
        },
        {
          label: 'Manufacturing',
          href: '/#industries-manufacturing',
          desc: 'Inventory, dealer ops, production',
        },
        {
          label: 'Logistics',
          href: '/#industries-logistics',
          desc: 'Dispatch, tracking, partner portals',
        },
      ],
    },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Pricing', href: '/pricing' },
  ],

  secondaryNav: [{ label: 'Careers', href: '/careers' }],

  techStack: [
    { name: 'Next.js', logo: '/images/tech/nextjs.png' },
    { name: 'React', logo: '/images/tech/react.png' },
    { name: 'TypeScript', logo: '/images/tech/ts.png' },
    { name: 'Tailwind CSS', logo: '/images/tech/tailwind.png' },
    { name: 'Node.js', logo: '/images/tech/nodejs.png' },
  ],

  services: [
    'Business Website',
    'Custom CRM & Dashboards',
    'Educational Platform',
    'Native & Mobile App',
    'SaaS Platform',
    'AI Agents & Automation',
    'E-Commerce',
    'Something Else',
  ],

  faqs: [
    {
      q: 'What exactly does JP Technology build?',
      a: 'We build business websites, custom CRM systems and dashboards, educational platforms, native and cross-platform mobile apps, SaaS products, e-commerce storefronts, and AI-powered automations. Most clients start with one product and expand into a long-term build partnership.',
    },
    {
      q: 'How long does a typical project take?',
      a: 'A focused business website usually takes 3 to 6 weeks. A custom CRM or admin dashboard takes 6 to 12 weeks depending on integrations. Native apps and SaaS platforms typically run 3 to 6 months. You get a milestone plan before we start, so timelines are visible from day one.',
    },
    {
      q: 'How much does a project cost?',
      a: 'Websites start at \u20b99,999 for a launch page and \u20b919,999 for a complete business site. Custom CRMs start around \u20b939,999, and larger SaaS or native app builds are scoped individually. Every quote includes a fixed scope, payment milestones, and a clear list of what is included.',
    },
    {
      q: 'Do you work with existing codebases and teams?',
      a: 'Yes. We regularly join products mid-way, audit the existing stack, stabilise what is fragile, and then ship new features. We can work alongside your in-house team, take ownership of a module, or run the full delivery.',
    },
    {
      q: 'Who owns the code and design files?',
      a: 'You do. Once the final invoice is cleared, you get the repository, design files, environment documentation, and deployment access. There is no vendor lock-in and no hidden licence fee.',
    },
    {
      q: 'Can you connect payments, WhatsApp, ERP or other tools?',
      a: 'Yes. We integrate Razorpay, Stripe, WhatsApp Business, email platforms, ERPs, CRMs, accounting tools, logistics APIs, and custom internal systems. If an API exists, we can usually wire it into your product.',
    },
    {
      q: 'What happens after launch?',
      a: 'Every project includes a post-launch stabilisation window. After that you can move to a monthly care plan covering monitoring, security updates, backups, small improvements, and a monthly hours bucket for new work.',
    },
    {
      q: 'Why work with an agency instead of hiring developers?',
      a: 'Hiring gives you capacity but also recruitment, tooling, and management overhead. A senior agency team gives you product strategy, UI design, engineering, QA, and DevOps from week one, with a delivery process that is already running.',
    },
  ],
} as const;
