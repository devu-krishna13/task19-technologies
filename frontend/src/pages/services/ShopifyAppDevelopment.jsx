import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Code2, Layers, Cpu, Zap, 
  Database, ShieldCheck, CheckCircle2, Box, Sparkles
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const capabilities = [
  {
    title: 'Custom B2B Quotation & RFQ Engines',
    desc: 'Empower wholesale buyers to submit quote requests for custom volume pricing, negotiate line items in draft orders, and receive automated approvals.',
    icon: Code2
  },
  {
    title: 'Customer-Specific Tier Pricing Logic',
    desc: 'Bespoke pricing rules powered by Shopify Functions running natively on Shopify Plus infrastructure without fragile client-side JavaScript overrides.',
    icon: Zap
  },
  {
    title: 'Bulk Order Matrix Portals',
    desc: 'High-speed SKU-based wholesale order forms enabling B2B buyers to add dozens of variants, case packs, and pallets to checkout in seconds.',
    icon: Box
  },
  {
    title: 'Checkout Extensibility UI Extensions',
    desc: 'Custom checkout fields, purchase order (PO) number capture, custom tax exemption validators, and corporate delivery scheduling.',
    icon: Cpu
  },
  {
    title: 'Real-Time ERP & WMS Bi-Directional Sync',
    desc: 'Automated connectors syncing company accounts, inventory allocations, Net terms, and order fulfillment between Shopify and SAP, NetSuite, or Dynamics.',
    icon: Database
  },
  {
    title: 'Private & Custom App Governance',
    desc: 'Built strictly with Shopify App Bridge, Remix, Node.js, and GraphQL Admin API. Upgrade-safe, high-concurrency architecture that will never break on core updates.',
    icon: ShieldCheck
  }
];

const comparison = [
  { feature: 'Architecture', public: 'Shared multitenant cloud', custom: 'Dedicated private app for your store' },
  { feature: 'B2B Logic', public: 'Rigid, off-the-shelf limits', custom: '100% bespoke to your wholesale terms' },
  { feature: 'Shopify Functions', public: 'Rarely supports deep native functions', custom: 'Native backend execution via Rust/Wasm' },
  { feature: 'ERP Integration', public: 'Generic webhooks with delays', custom: 'Real-time bi-directional API pipelines' },
  { feature: 'Monthly SaaS Fees', public: 'Perpetual recurring subscription costs', custom: 'One-time engineering with zero ongoing SaaS fees' }
];

const processSteps = [
  {
    num: '01',
    name: 'Scoping & Business Logic Audit',
    desc: 'Mapping your pricing tiers, company account structures, ERP endpoints, and checkout constraints.'
  },
  {
    num: '02',
    name: 'UI Extension & Admin Design',
    desc: 'Designing clean Shopify Admin embedded UI and Checkout Extensibility blocks using Polaris design tokens.'
  },
  {
    num: '03',
    name: 'Shopify Functions & API Engineering',
    desc: 'Developing high-speed backend logic using GraphQL Admin API, Webhooks, and Shopify Functions.'
  },
  {
    num: '04',
    name: 'Sandbox Testing & Load Audits',
    desc: 'Simulating high-volume draft orders, bulk cart loads, and ERP edge cases in a staging environment.'
  },
  {
    num: '05',
    name: 'Deployment & SLA Maintenance',
    desc: 'Zero-downtime production installation, merchant team onboarding, and dedicated SLA support.'
  }
];

const faqs = [
  {
    question: 'Why should we build a custom Shopify app instead of using a public app?',
    answer: 'Public apps carry monthly recurring subscriptions, lack flexibility for custom ERP logic, and introduce third-party database dependencies. A custom private app is engineered strictly for your workflows, runs natively on your Shopify store, and eliminates ongoing subscription fees.'
  },
  {
    question: 'Can you build apps that leverage Shopify Functions and Checkout Extensibility?',
    answer: 'Yes. We specialize in building modern Shopify apps utilizing Shopify Functions (discount logic, payment customization, cart transform) and Checkout Extensibility to customize the checkout flow without deprecation risk.'
  },
  {
    question: 'How long does a custom Shopify app take to build?',
    answer: 'A focused private app (such as a custom quotation engine or bulk matrix order form) typically takes 4–6 weeks. Complex apps requiring bi-directional ERP synchronization or enterprise multi-store logic take 6–10 weeks.'
  },
  {
    question: 'Where is the custom app hosted?',
    answer: 'We deploy custom Shopify apps on secure cloud providers like AWS, Fly.io, or Heroku, with automated CI/CD pipelines, daily database backups, and health checks configured for 99.99% uptime.'
  },
  {
    question: 'Do you provide maintenance when Shopify updates their API versions?',
    answer: 'Yes. Shopify updates their API quarterly. We manage deprecation schedules and update your app endpoints proactively to ensure zero interruption to your operations.'
  }
];

export default function ShopifyAppDevelopment() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Custom Shopify App Development for B2B & Enterprise — Task19"
        description="Certified Shopify app developers engineering bespoke private apps, Shopify Functions, Checkout Extensibility, and ERP connectors for high-growth merchants."
        canonical="https://www.task19.com/services/shopify-app-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="Pillar B • Shopify App Engineering"
        title={<>Shopify App Development <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">for B2B & Enterprise.</span></>}
        description="When off-the-shelf apps fail to meet your unique wholesale pricing, quoting, or ERP workflows, we engineer high-performance private Shopify apps."
        orbColor1="bg-emerald-300/20"
        orbColor2="bg-teal-300/20"
      />

      

      {/* Capabilities Section */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              Custom B2B Apps
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              Bespoke Applications Built for Your Exact Workflows
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              Standard marketplace apps force your business into generic templates. We build custom private apps using modern GraphQL APIs, Shopify Functions, and Checkout Extensibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 sm:p-6 md:p-7 border border-gray-150 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
                    <cap.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 leading-snug tracking-tight !text-[15px] sm:!text-[16px]">
                    {cap.title}
                  </h4>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison: Custom App vs Public App */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Decision Framework</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Custom B2B App vs. Public App</h2>
            <p className="text-gray-600 font-light mt-3">Why scaling brands replace fragmented public apps with custom private software.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200">
                  <th className="p-4 font-semibold text-gray-900">Feature</th>
                  <th className="p-4 font-semibold text-gray-500">Public Marketplace App</th>
                  <th className="p-4 font-semibold text-emerald-700 bg-emerald-50/50">Custom Private App</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-medium text-gray-900">{row.feature}</td>
                    <td className="p-4 text-gray-500 font-light">{row.public}</td>
                    <td className="p-4 text-gray-900 font-medium bg-emerald-50/20">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5-Step App Development Process */}
      <section className="py-24 bg-[#FAFAFA] border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Execution</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our 5-Step Development Process</h2>
            <p className="text-gray-600 font-light mt-3">From scoping custom business rules to automated deployment.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-white border border-gray-150 flex flex-col shadow-sm">
                <span className="font-mono text-xs font-bold text-emerald-600 mb-4">{step.num}</span>
                <h4 className="font-semibold text-gray-900 mb-1.5 leading-snug !text-[13px] sm:!text-[14px]">{step.name}</h4>
                <p className="text-gray-600 text-xs font-light leading-relaxed mt-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Frequently Asked Questions</h2>
            <p className="text-gray-600 font-light mt-3">Common questions about custom Shopify app development.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Ready to Build Your Custom Shopify App?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Consult directly with our Shopify app architects to scope your custom pricing, checkout, or ERP application.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-emerald-500 text-gray-950 font-semibold rounded-full hover:bg-emerald-400 hover:shadow-xl transition-all hover:scale-105"
          >
            Start App Consultation <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

