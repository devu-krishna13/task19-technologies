import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Star, Phone, Mail, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

const builtForChips = [
  'Wholesalers',
  'Distributors',
  'Manufacturers',
  'Brands selling to retailers',
  'Suppliers to restaurants, clinics and shops',
];

const whatWeBuildCards = [
  {
    icon: '/images/home-1/card-1-contract-pricing.svg',
    title: 'Contract pricing per customer',
    text: 'Each trade account sees its own prices, tiers and volume breaks, applied automatically.',
  },
  {
    icon: '/images/home-1/card-2-fast-trade-logins.svg',
    title: 'Fast trade logins',
    text: 'Buyers sign in with a one-time code by SMS or WhatsApp, with no passwords to forget.',
  },
  {
    icon: '/images/home-1/card-3-bulk-ordering.svg',
    title: 'Bulk and quick ordering',
    text: 'Order forms, reorder lists and minimum quantities for buyers who order by the case.',
  },
  {
    icon: '/images/home-1/card-4-b2b-retail.svg',
    title: 'B2B and retail in one store',
    text: 'Wholesale and retail customers share one catalog and one admin, each seeing the right prices.',
  },
];

const cadfourPoints = [
  'Own prices for every customer',
  'One-time-code login',
  'No Shopify Plus needed',
];

const comparisonRows = [
  {
    need: 'Monthly platform cost',
    builtin: 'Included in Basic, Grow and Advanced plans',
    plus: 'Over $2,000 a month',
    standard: 'Standard Shopify plan plus our pricing app',
  },
  {
    need: 'Prices per customer',
    builtin: 'Up to 3 active price catalogs, not assigned to individual companies',
    plus: 'Unlimited catalogs, assigned to individual companies',
    standard: 'Each customer can have their own prices, with our Wholesale B2B Custom Pricing app',
  },
  {
    need: 'Trade login',
    builtin: 'Customer accounts',
    plus: 'Customer accounts',
    standard: 'One-time code by SMS or WhatsApp',
  },
  {
    need: 'Bulk and quick ordering',
    builtin: 'Quick order list',
    plus: 'Quick order list',
    standard: 'Custom order forms and case selectors',
  },
  {
    need: 'Best for',
    builtin: 'Wholesalers with one to three price lists',
    plus: 'Large wholesalers in several markets, with high order volumes and an ERP connection',
    standard: 'Wholesalers with many customer prices who do not want the Plus bill',
  },
];

const projectSteps = [
  {
    num: '01',
    title: 'Audit',
    text: 'We review your store, price lists and ordering, and send a plan with a fixed quote.',
  },
  {
    num: '02',
    title: 'Plan',
    text: 'We map your buyer types, price levels and order rules before any build starts.',
  },
  {
    num: '03',
    title: 'Build',
    text: 'We set up accounts, pricing, ordering and integrations, with weekly updates.',
  },
  {
    num: '04',
    title: 'Test',
    text: 'Your team places test orders as each buyer type and signs off.',
  },
  {
    num: '05',
    title: 'Launch and support',
    text: 'We watch the first orders go through and stay on for changes.',
  },
];

const storeProjects = [
  {
    id: 'cadfour',
    name: 'Cadfour Supplies',
    subtitle: 'Restaurant and foodservice supplies, Canada',
    desc: 'Customer-specific prices and one-time-code login, without Shopify Plus.',
    image: '/images/home-1/store-1-cadfour.png',
    type: 'b2b',
    badge: 'B2B',
    link: '/portfolio/cadfour',
    linkText: 'Read the case study',
    featured: true,
  },
  {
    id: 'rea-med',
    name: 'Rea Med',
    subtitle: 'Healthcare and medical supplies',
    desc: 'A B2B and B2C platform for premium medical supplies and equipment.',
    image: '/images/home-1/store-2-rea-med.png',
    type: 'b2b',
    badge: 'B2B',
    featured: false,
  },
  {
    id: 'riza-uae',
    name: 'Riza UAE',
    subtitle: 'Retail and lifestyle, UAE',
    desc: 'An ecommerce store serving the UAE market with curated collections.',
    image: '/images/home-1/store-4-riza-uae.png',
    type: 'brand',
  },
  {
    id: 'folk-and-fab',
    name: 'Folk & Fab',
    subtitle: 'Home decor and textiles',
    desc: 'A marketplace for handcrafted home textiles and artisan decor.',
    image: '/images/home-1/store-7-folk-and-fab.png',
    type: 'brand',
  },
];

const auditChips = [
  'Pricing and tiers',
  'Trade accounts and login',
  'Bulk ordering',
  'Catalog setup',
  'Apps and Shopify plan',
  'Speed and mobile',
  'ERP and spreadsheets',
];

const auditTickList = [
  'A recorded video walkthrough of your store',
  'A written report, ranked by cost to you',
  'The setup we recommend, and which Shopify plan you need',
  'A fixed quote and timeline for the fixes',
  'A 30-minute call to go through it all',
];

const alsoFromTask19 = [
  {
    title: 'Shopify development and migration',
    desc: 'New stores, redesigns and moves from WooCommerce or Magento.',
    to: '/services/shopify-development',
  },
  {
    title: 'Shopify SEO',
    desc: 'Technical fixes and content that help your store rank on Google.',
    to: '/services/seo',
  },
  {
    title: 'Custom software',
    desc: 'Web apps, mobile apps and system integrations.',
    to: '/services/custom-development',
  },
  {
    title: 'WordPress and WooCommerce',
    desc: 'Builds and support for WordPress sites and WooCommerce stores.',
    to: '/services/woocommerce-development',
  },
];

export default function Home1() {
  const location = useLocation();
  const [projectFilter, setProjectFilter] = useState('all');

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [location.hash]);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    whatsapp: '',
    website: '',
    sellTo: 'Other businesses (wholesale or B2B)',
    tradeCustomers: '20 to 100',
    platform: 'Shopify',
    budget: '$2,000 to $5,000',
    timeline: 'Within a month',
    problem: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects = storeProjects.filter((p) => {
    if (projectFilter === 'all') return true;
    return p.type === projectFilter;
  });

  const scrollToForm = (e) => {
    e?.preventDefault();
    const el = document.getElementById('enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white !text-[#0f172a] font-body">
      <SEO
        title="Shopify B2B Agency for Wholesalers | Task19"
        description="Task19 builds Shopify B2B stores for wholesalers and distributors: customer-specific pricing, trade logins and bulk ordering, without Shopify Plus. Shopify Select Partner."
        canonical="https://www.task19.com/"
        image="https://www.task19.com/images/home-1/social-share.png"
      />

      {/* ── Row 02 · Hero Section ── */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-[#f8fafc] via-white to-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1a5cf5]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#4f46e5]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 !text-[#4f46e5] !text-xs font-semibold tracking-wide mb-5">
                Shopify B2B agency for wholesalers
              </span>

              <h1 className="font-display font-bold !text-[#0f172a] leading-[1.12] tracking-tight mb-5 !text-[32px] sm:!text-[42px] lg:!text-[48px]">
                Shopify stores that sell to trade buyers{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a5cf5] to-[#4f46e5]">
                  without the spreadsheets
                </span>
              </h1>

              <p className="!text-slate-600 !text-[16px] sm:!text-[17px] !leading-relaxed mb-7 max-w-xl">
                We build Shopify B2B stores for wholesalers, distributors and manufacturers. Each trade customer logs in, sees their own prices and reorders by the case, without paying for Shopify Plus.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-4">
                <a
                  href="#enquiry-form"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1a5cf5] !text-white font-display font-semibold !text-sm transition-colors duration-200 shadow-sm"
                >
                  <span>Book a 20-minute call</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#case-study"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 !text-[#0f172a] border border-slate-200 font-display font-semibold !text-sm transition-colors duration-200"
                >
                  <span>See how a Canadian supplier did it</span>
                </a>
              </div>

              {/* Filter line under buttons */}
              <p className="!text-xs sm:!text-[13px] !text-slate-500 !leading-relaxed mb-8">
                For businesses that sell to other businesses. Building a retail store?{' '}
                <Link
                  to="/services/shopify-development"
                  className="!text-[#1a5cf5] font-medium hover:underline"
                >
                  See our Shopify development services.
                </Link>
              </p>

              {/* Proof strip */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-4">
                <div className="flex items-center">
                  <img
                    src="/images/home-1/badge-select-blk.svg"
                    alt="Shopify Select Partner"
                    className="w-[100px] sm:w-[130px] h-auto object-contain block"
                  />
                </div>
                <div className="h-6 w-px bg-slate-200 hidden sm:block" />
                <span className="!text-xs sm:!text-sm font-medium !text-slate-700">
                  10+ years building ecommerce
                </span>
                <div className="h-6 w-px bg-slate-200 hidden sm:block" />
                <span className="!text-xs sm:!text-sm font-medium !text-slate-700">
                  5 apps on the Shopify App Store
                </span>
              </div>
            </motion.div>

            {/* Right Visual: Desktop Quick-Order Screen */}
            <motion.div
              className="lg:col-span-6 hidden md:block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(15,23,42,0.12)] border border-slate-200/80 bg-white">
                <img
                  src="/images/home-1/hero-quick-order-desktop.png"
                  alt="Shopify B2B quick order screen showing contract distributor pricing"
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>

            {/* Mobile Visual: Quick-Order Screen Mobile */}
            <div className="block md:hidden mt-2">
              <div className="rounded-2xl overflow-hidden shadow-[0_14px_40px_rgba(15,23,42,0.1)] border border-slate-200/80 bg-white">
                <img
                  src="/images/home-1/hero-quick-order-mobile.png"
                  alt="Shopify B2B mobile quick order screen"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Row 03 · What We Build ── */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <span className="!text-xs font-bold uppercase tracking-widest !text-[#4f46e5] block mb-2.5">
                B2B Expertise
              </span>
              <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
                Everything your trade buyers need to order on their own
              </h2>
              <p className="!text-slate-600 !text-base !leading-relaxed">
                Set up inside your Shopify store, so your team stops sending quotes and taking orders by phone.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                to="/services/shopify-b2b-development"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0f172a] hover:bg-[#1a5cf5] !text-white !text-sm font-semibold transition-colors"
              >
                <span>See Shopify B2B services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Built for chips */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <span className="!text-xs font-semibold !text-slate-500 mr-1">Built for:</span>
            {builtForChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-slate-200 !text-slate-700 !text-xs font-medium shadow-xs"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* 4 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whatWeBuildCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 p-2">
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="w-7 h-7 object-contain block"
                  />
                </div>
                <h3 className="font-display font-bold !text-[#0f172a] !text-[17px] leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="!text-slate-600 !text-sm !leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Row 04 · Case Study Band ── */}
      <section id="case-study" className="py-16 md:py-24 bg-[#0f172a] !text-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block !text-xs font-bold uppercase tracking-widest !text-[#0a9b6c] bg-[#0a9b6c]/10 border border-[#0a9b6c]/30 px-3 py-1 rounded-full mb-4">
                Case Study
              </span>
              <h2 className="font-display font-bold !text-white !text-[28px] sm:!text-[38px] leading-tight mb-4">
                How a Canadian restaurant supplies company moved its wholesale pricing online
              </h2>
              <p className="!text-slate-300 !text-base sm:!text-lg !leading-relaxed mb-8 max-w-2xl">
                Every trade customer had different contract prices. We built a store where each buyer logs in with a one-time code, sees their own prices and places the order, without Shopify Plus.
              </p>

              {/* 3 Short Points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {cadfourPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-xl bg-white/5 border border-white/10 px-4 py-3.5 flex items-center gap-2.5"
                  >
                    <Check className="w-4 h-4 text-[#0a9b6c] flex-shrink-0" />
                    <span className="!text-white text-sm font-medium leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/portfolio/cadfour"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 !text-[#0f172a] font-display font-semibold !text-sm transition-colors"
              >
                <span>Read the full case study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Image (hidden on mobile per PDF) */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-white">
                <img
                  src="/images/home-1/cadfour-product-page.png"
                  alt="Wholesale product page showing a trade customer's own price"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Row 05 · Shopify Plus or Standard Shopify ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="!text-xs font-bold uppercase tracking-widest !text-[#4f46e5] block mb-2.5">
              Plus or Standard
            </span>
            <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
              Do you need Shopify Plus for B2B?
            </h2>
            <p className="!text-slate-600 !text-base !leading-relaxed">
              Shopify&apos;s built-in B2B gives you up to three price catalogs. If your customers each have their own prices, you need more than that, but you may not need Plus.
            </p>
          </div>

          {/* Desktop 4-Column Comparison Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#0f172a] text-white">
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-200 w-[20%]">
                    What you need
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-white w-[26%]">
                    Shopify built-in B2B
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-white w-[27%]">
                    Shopify Plus
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-white bg-[#1a5cf5] w-[27%]">
                    Standard Shopify + Task19
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.need} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#0f172a] align-top">
                      {row.need}
                    </td>
                    <td className="py-4 px-5 text-slate-600 leading-relaxed align-top">
                      {row.builtin}
                    </td>
                    <td className="py-4 px-5 text-slate-600 leading-relaxed align-top">
                      {row.plus}
                    </td>
                    <td className="py-4 px-5 text-[#0f172a] font-medium bg-emerald-50/60 leading-relaxed align-top">
                      {row.standard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards (Each option as its own card) */}
          <div className="md:hidden space-y-4">
            {[
              { title: 'Shopify built-in B2B', field: 'builtin', highlighted: false },
              { title: 'Shopify Plus', field: 'plus', highlighted: false },
              { title: 'Standard Shopify + Task19', field: 'standard', highlighted: true },
            ].map((option) => (
              <div
                key={option.field}
                className={`rounded-2xl p-5 border ${
                  option.highlighted
                    ? 'bg-emerald-50/60 border-[#0a9b6c]/40 shadow-sm'
                    : 'bg-white border-slate-200'
                }`}
              >
                <h3
                  className={`font-display font-bold !text-[17px] mb-4 pb-3 border-b ${
                    option.highlighted
                      ? '!text-[#0a9b6c] border-[#0a9b6c]/20'
                      : '!text-[#0f172a] border-slate-200'
                  }`}
                >
                  {option.title}
                </h3>
                <dl className="space-y-3 text-sm">
                  {comparisonRows.map((row) => (
                    <div key={row.need}>
                      <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        {row.need}
                      </dt>
                      <dd className="text-[#0f172a] mt-0.5 leading-relaxed">
                        {row[option.field]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <p className="!text-sm !text-slate-600 mt-6">
            Not sure which you need? Our{' '}
            <a href="#b2b-audit" className="!text-[#1a5cf5] font-semibold hover:underline">
              B2B Store Audit
            </a>{' '}
            tells you, and we build on both.
          </p>
        </div>
      </section>

      {/* ── Row 06 · How a Project Runs ── */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="!text-xs font-bold uppercase tracking-widest !text-[#4f46e5] block mb-2.5">
              How We Work
            </span>
            <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
              How a project runs
            </h2>
            <p className="!text-slate-600 !text-base !leading-relaxed">
              You know the cost before the build starts, and you test every buyer type before launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {projectSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col"
              >
                <span className="font-mono text-xs font-bold text-[#1a5cf5] mb-3">
                  {step.num}
                </span>
                <h3 className="font-display font-bold !text-[#0f172a] !text-[16px] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="!text-slate-600 !text-xs sm:!text-[13px] !leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Row 07 · Stores We've Built ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="!text-xs font-bold uppercase tracking-widest !text-[#4f46e5] block mb-2.5">
                Our Work
              </span>
              <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
                Stores we&apos;ve built
              </h2>
              <p className="!text-slate-600 !text-base !leading-relaxed">
                Wholesale and retail stores we have built on Shopify.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All projects' },
                { key: 'b2b', label: 'B2B and wholesale' },
                { key: 'brand', label: 'Brand stores' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setProjectFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    projectFilter === tab.key
                      ? 'bg-[#0f172a] !text-white'
                      : 'bg-slate-100 !text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col ${
                  project.featured && projectFilter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="relative bg-slate-100 overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover block"
                  />
                  {project.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0f172a] !text-white text-xs font-bold tracking-wide">
                      {project.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs font-medium text-[#1a5cf5] mb-1">
                    {project.subtitle}
                  </div>
                  <h3 className="font-display font-bold !text-[#0f172a] !text-[19px] mb-2">
                    {project.name}
                  </h3>
                  <p className="!text-slate-600 !text-sm !leading-relaxed mb-4 flex-1">
                    {project.desc}
                  </p>
                  {project.link && (
                    <Link
                      to={project.link}
                      className="inline-flex items-center gap-1.5 !text-sm font-semibold !text-[#1a5cf5] hover:underline mt-auto"
                    >
                      <span>{project.linkText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1a5cf5] !text-white !text-sm font-semibold transition-colors"
            >
              <span>See all case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Row 08 · What Clients Say ── */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="!text-xs font-bold uppercase tracking-widest !text-[#4f46e5] block mb-2.5">
              Our Clients
            </span>
            <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
              What clients say
            </h2>
            <p className="!text-slate-600 !text-base !leading-relaxed">
              Reviews left on Task19&apos;s Shopify Partner Directory profile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="!text-[#0f172a] !text-[15px] !leading-relaxed mb-6">
                  &ldquo;The team demonstrated excellent collaboration and completed all tasks according to my specifications.&rdquo;
                </p>
              </div>
              <div className="text-xs font-semibold text-slate-500">
                Oxynect &middot; Shopify Partner Directory review
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="!text-[#0f172a] !text-[15px] !leading-relaxed mb-6">
                  &ldquo;Excellent work! Professional design, fast turnaround, and great support after launch.&rdquo;
                </p>
              </div>
              <div className="text-xs font-semibold text-slate-500">
                USEDIFI STORE &middot; Shopify Partner Directory review
              </div>
            </div>

            <div className="bg-[#0f172a] !text-white rounded-2xl p-7 flex flex-col justify-center">
              <div className="font-display font-bold text-5xl !text-white mb-2">
                4.8
              </div>
              <div className="flex gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="!text-slate-300 !text-sm !leading-relaxed">
                Average rating from clients on the Shopify Partner Directory
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Row 09 · B2B Store Audit Offer ── */}
      <section id="b2b-audit" className="py-16 md:py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Chips + Audit Report Preview */}
            <div className="lg:col-span-7">
              <span className="!text-xs font-bold uppercase tracking-widest !text-[#4f46e5] block mb-2.5">
                Start Here
              </span>
              <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
                Not sure where to start? Start with a B2B Store Audit.
              </h2>
              <p className="!text-slate-600 !text-base !leading-relaxed mb-7">
                We review your store, price lists and ordering process, then send a plan with a fixed quote. If you go ahead with the build, the audit fee comes off the price.
              </p>

              <h3 className="font-display font-bold !text-[#0f172a] !text-[15px] mb-3">
                What we look at
              </h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {auditChips.map((chip) => (
                  <span
                    key={chip}
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 !text-slate-700 text-xs font-medium"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-md bg-white max-w-xl">
                <img
                  src="/images/home-1/audit-report-preview.png"
                  alt="B2B Store Audit report preview"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Right Column: Offer Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#f8fafc] rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="font-display font-bold !text-[#0f172a] !text-[22px] mb-1.5">
                  B2B Store Audit
                </h3>
                <p className="!text-sm font-semibold !text-[#0a9b6c] !leading-snug mb-6">
                  Fixed price &middot; Delivered in 5 working days &middot; Fee credited to your build
                </p>

                <ul className="space-y-3.5 mb-8">
                  {auditTickList.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-[#0a9b6c]/15 text-[#0a9b6c] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3">
                  <a
                    href="#enquiry-form"
                    onClick={scrollToForm}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1a5cf5] hover:bg-[#013ad6] !text-white font-display font-semibold !text-sm transition-colors"
                  >
                    <span>Get a B2B Store Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#enquiry-form"
                    onClick={scrollToForm}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 !text-[#0f172a] border border-slate-200 font-display font-semibold !text-sm transition-colors"
                  >
                    <span>Book a 20-minute call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Row 10 · Enquiry Form (Lead Validation) ── */}
      <section id="enquiry-form" className="py-16 md:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight mb-3">
                Book a 20-minute call
              </h2>
              <p className="!text-slate-600 !text-base !leading-relaxed mb-8">
                Tell us about your business. We&apos;ll reply on WhatsApp or email to book a time.
              </p>

              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs inline-flex flex-col items-start gap-3">
                <img
                  src="/images/home-1/badge-select-blk.svg"
                  alt="Shopify Select Partner"
                  className="w-[130px] h-auto object-contain block"
                />
                <span className="text-xs font-semibold text-slate-600">
                  Vetted by Shopify
                </span>
              </div>

              <div className="mt-8 space-y-3 text-sm">
                <a
                  href="https://wa.me/917012639646"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 !text-slate-700 hover:!text-[#1a5cf5] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0a9b6c]" />
                  <span>WhatsApp: +91 70126 39646</span>
                </a>
                <a
                  href="mailto:Sales@task19.com"
                  className="flex items-center gap-2.5 !text-slate-700 hover:!text-[#1a5cf5] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1a5cf5]" />
                  <span>Sales@task19.com</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#0a9b6c] mx-auto mb-4" />
                    <h3 className="font-display font-bold !text-[#0f172a] !text-[22px] mb-2">
                      Thanks, {formState.name || 'there'}!
                    </h3>
                    <p className="!text-slate-600 !text-sm max-w-md mx-auto mb-6">
                      We&apos;ve received your details and will reply on WhatsApp or email shortly to book your 20-minute call.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 !text-[#0f172a] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Who do you sell to?
                      </label>
                      <select
                        value={formState.sellTo}
                        onChange={(e) => setFormState({ ...formState, sellTo: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                      >
                        <option>Other businesses (wholesale or B2B)</option>
                        <option>Both businesses and consumers</option>
                        <option>Only consumers (retail)</option>
                      </select>
                    </div>

                    {formState.sellTo === 'Only consumers (retail)' ? (
                      <div className="rounded-xl bg-blue-50/80 border border-blue-100 p-5 text-sm text-[#0f172a] leading-relaxed">
                        This call is for wholesale businesses. For a retail store, see our{' '}
                        <Link
                          to="/services/shopify-development"
                          className="!text-[#1a5cf5] font-semibold hover:underline"
                        >
                          Shopify development services
                        </Link>
                        .
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              Your name
                            </label>
                            <input
                              type="text"
                              required
                              value={formState.name}
                              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                              placeholder="Jane Doe"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              Work email
                            </label>
                            <input
                              type="email"
                              required
                              value={formState.email}
                              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                              placeholder="jane@company.com"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              WhatsApp number
                            </label>
                            <input
                              type="tel"
                              required
                              value={formState.whatsapp}
                              onChange={(e) => setFormState({ ...formState, whatsapp: e.target.value })}
                              placeholder="+1 555 012 3456"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              Company website
                            </label>
                            <input
                              type="text"
                              value={formState.website}
                              onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                              placeholder="https://yourstore.com"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              How many trade customers do you have?
                            </label>
                            <select
                              value={formState.tradeCustomers}
                              onChange={(e) => setFormState({ ...formState, tradeCustomers: e.target.value })}
                              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            >
                              <option>Under 20</option>
                              <option>20 to 100</option>
                              <option>100 to 500</option>
                              <option>Over 500</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              What are you using today?
                            </label>
                            <select
                              value={formState.platform}
                              onChange={(e) => setFormState({ ...formState, platform: e.target.value })}
                              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            >
                              <option>Shopify</option>
                              <option>Shopify Plus</option>
                              <option>WooCommerce</option>
                              <option>Another platform</option>
                              <option>No online store yet</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              What is your budget for this project?
                            </label>
                            <select
                              value={formState.budget}
                              onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            >
                              <option>Under $2,000</option>
                              <option>$2,000 to $5,000</option>
                              <option>$5,000 to $10,000</option>
                              <option>Over $10,000</option>
                              <option>Not sure yet</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                              When do you want to start?
                            </label>
                            <select
                              value={formState.timeline}
                              onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                            >
                              <option>Within a month</option>
                              <option>In 1 to 3 months</option>
                              <option>Later</option>
                              <option>Just researching</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            What&apos;s your biggest ordering problem?
                          </label>
                          <textarea
                            rows={3}
                            value={formState.problem}
                            onChange={(e) => setFormState({ ...formState, problem: e.target.value })}
                            placeholder="Tell us about your pricing tiers, order forms, or spreadsheets..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0f172a] bg-white focus:outline-none focus:border-[#1a5cf5]"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1a5cf5] !text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                        >
                          <span>Request my call</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Row 11 · Also from Task19 ── */}
      <section className="py-12 bg-white border-b border-slate-200/70">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
            Also from Task19
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {alsoFromTask19.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="p-4 rounded-xl border border-slate-200/80 hover:border-slate-300 transition-colors block !text-[#0f172a]"
              >
                <div className="font-display font-semibold text-sm !text-[#0f172a] mb-1">
                  {item.title}
                </div>
                <p className="!text-xs !text-slate-500 !leading-relaxed">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Row 12 · Dark CTA Band ── */}
      <section className="py-16 md:py-20 bg-[#0f172a] !text-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display font-bold !text-white !text-[28px] sm:!text-[36px] leading-tight mb-3">
                Tell us how you sell wholesale
              </h2>
              <p className="!text-slate-300 !text-base !leading-relaxed">
                Tell us about your wholesale business and we&apos;ll suggest where to start.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <img
                src="/images/home-1/badge-select-wht.svg"
                alt="Shopify Select Partner"
                className="w-[150px] sm:w-[170px] h-auto object-contain block"
              />
              <a
                href="#enquiry-form"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 !text-[#0f172a] font-display font-semibold !text-sm transition-colors flex-shrink-0"
              >
                <span>Book a 20-minute call</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
