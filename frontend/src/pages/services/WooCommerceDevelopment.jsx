import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Package, Code2, Zap, Database, 
  Layers, ShieldCheck, RefreshCw, Server, CheckCircle2
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const features = [
  {
    title: 'From-Scratch WooCommerce Store Builds',
    desc: 'Clean-coded, tailor-made WooCommerce themes engineered with precision PHP, modular template overrides, and zero bloated multi-purpose themes that destroy store velocity.',
    icon: Package
  },
  {
    title: 'Extreme Redis & Object Caching Speed',
    desc: 'Slow WooCommerce stores kill conversions. We implement Redis persistent object caching, Nginx microcaching, database query indexing, and automated image CDN pipelines to hit sub-second load times.',
    icon: Zap
  },
  {
    title: 'Custom WooCommerce Plugin Engineering',
    desc: 'When marketplace plugins conflict or lack functionality, we develop secure, upgrade-safe custom plugins for regional payment gateways, live courier shipping, and ERP synchronization.',
    icon: Code2
  },
  {
    title: 'B2B Wholesale & Hybrid Portals',
    desc: 'Bespoke wholesale engines with role-based tiered pricing, customer registration approvals, bulk quick-order matrix forms, tax exemptions, and custom quote request flows.',
    icon: Layers
  },
  {
    title: 'High-Volume Catalog Optimization',
    desc: 'Architecting WooCommerce to comfortably manage 100,000+ SKUs with custom product tables, Elasticsearch integration, and decoupled background cron task scheduling.',
    icon: Database
  },
  {
    title: 'Zero-Downtime Platform Migrations',
    desc: 'Preserve 100% of your historical order data, customer passwords, products, and SEO rankings when moving from Magento, OpenCart, Shopify, or older WordPress installations.',
    icon: RefreshCw
  }
];

const processSteps = [
  {
    num: '01',
    name: 'Discovery & Database Scoping',
    desc: 'Auditing catalog structure, custom fields, order volumes, hosting infrastructure, and third-party integrations.'
  },
  {
    num: '02',
    name: 'Bespoke UI/UX & Checkout Design',
    desc: 'Designing frictionless, distraction-free checkout flows and mobile-first catalog navigation optimized for commercial conversions.'
  },
  {
    num: '03',
    name: 'Clean Code & Plugin Development',
    desc: 'Building custom themes and upgrade-safe plugins strictly adhering to WordPress VIP and WooCommerce coding standards.'
  },
  {
    num: '04',
    name: 'Redis Caching & Load Testing',
    desc: 'Stress-testing simultaneous cart checkouts, fine-tuning Redis hit ratios, and locking down database query execution times.'
  },
  {
    num: '05',
    name: 'Seamless Cutover & SLA Support',
    desc: 'Validated DNS cutover with zero cart interruption, 301 redirect validation, real-time error tracking, and ongoing maintenance.'
  }
];

const faqs = [
  {
    question: 'Can WooCommerce handle high-volume catalogs and heavy traffic spikes?',
    answer: 'Yes, when built correctly. Out-of-the-box WooCommerce slows down because off-the-shelf themes load massive unnecessary scripts. We build custom clean-coded themes paired with Redis persistent object caching, optimized database indexes, and fast hosting architecture to effortlessly support catalogs of 50,000+ SKUs.'
  },
  {
    question: 'How do you prevent WooCommerce plugins from conflicting or breaking on updates?',
    answer: 'We minimize reliance on third-party plugins by engineering lightweight custom plugins using official WooCommerce hooks and filters. All custom code is isolated from core WooCommerce files, making updates completely smooth and upgrade-safe.'
  },
  {
    question: 'Can you migrate our store from Magento or Shopify without losing historic orders and customer accounts?',
    answer: 'Yes. We run validated ETL (Extract, Transform, Load) pipelines to migrate your entire product catalog, historic orders, customer data, and attributes with 100% data fidelity on a staging environment before performing a seamless, zero-downtime cutover.'
  },
  {
    question: 'Can WooCommerce support both retail (B2C) and wholesale (B2B) on the same website?',
    answer: 'Absolutely. We build hybrid B2B/B2C stores where retail customers see standard consumer pricing while verified wholesale accounts unlock discounted pricing tiers, net-30 terms, bulk order forms, and tax exemption upon logging in.'
  },
  {
    question: 'What hosting do you recommend for high-performance WooCommerce stores?',
    answer: 'We recommend isolated cloud instances on AWS, Cloudways (DigitalOcean/Vultr High Frequency), Kinsta, or WP Engine with dedicated Redis instances, PHP 8.2+, and OPcache enabled for consistent sub-second page delivery.'
  }
];

export default function WooCommerceDevelopment() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="WooCommerce Store Development Services | Custom & High-Speed — Task19"
        description="Bespoke WooCommerce store development agency. Clean-coded themes, custom plugins, B2B wholesale portals, and Redis performance optimization engineered for high-growth e-commerce."
        canonical="https://www.task19.com/services/woocommerce-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="WooCommerce Specialists"
        title={<>WooCommerce Store <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Development.</span></>}
        description="We engineer blazing-fast, custom-coded WooCommerce stores and scalable wholesale infrastructure without bloated themes or fragile plugin stacks."
        orbColor1="bg-purple-300/20"
        orbColor2="bg-indigo-300/20"
      />

      

      {/* Core Engineering Capabilities (Pillar D Hub) */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              Pillar D Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              Enterprise WooCommerce Engineering
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              We eliminate the common pitfalls of slow, bloated WordPress stores. Our custom architectures deliver lightning-fast speed, bulletproof security, and seamless API integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 sm:p-6 md:p-7 border border-gray-150 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 leading-snug tracking-tight !text-[15px] sm:!text-[16px]">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Deep-Dive Links to Pillar E and Pillar F */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-150 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">Pillar E Solution</span>
                <h4 className="text-lg sm:text-xl font-serif font-semibold text-gray-900 mt-2 mb-2">Custom WooCommerce Plugin Development</h4>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-6">
                  Need custom payment gateway bridges, courier logistics calculation, or automated warehouse sync? We build secure, upgrade-safe custom plugins.
                </p>
              </div>
              <Link 
                to="/services/woocommerce-plugin-development" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gray-900 text-white hover:bg-purple-600 transition-colors w-fit shadow-sm"
              >
                <span>Explore Plugin Development</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-150 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Pillar F Solution</span>
                <h4 className="text-lg sm:text-xl font-serif font-semibold text-gray-900 mt-2 mb-2">WooCommerce Custom B2B Wholesale Stores</h4>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-6">
                  Empower wholesale buyers with role-based pricing matrices, corporate account verification, RFQ request-a-quote forms, and Net terms.
                </p>
              </div>
              <Link 
                to="/services/woocommerce-b2b-development" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gray-900 text-white hover:bg-indigo-600 transition-colors w-fit shadow-sm"
              >
                <span>Explore B2B Wholesale Development</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5-Step Engineering Process */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">How We Build</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our 5-Step Development Process</h2>
            <p className="text-gray-600 font-light mt-3">Engineered for zero downtime, lightning speed, and scalable commerce.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-slate-50 border border-gray-150 flex flex-col">
                <span className="font-mono text-xs font-bold text-purple-600 mb-4">{step.num}</span>
                <h4 className="font-semibold text-gray-900 mb-1.5 leading-snug !text-[13px] sm:!text-[14px]">{step.name}</h4>
                <p className="text-gray-600 text-xs font-light leading-relaxed mt-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs with FAQ Schema */}
      <section className="py-24 bg-[#FAFAFA] border-t border-gray-100">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Frequently Asked Questions</h2>
            <p className="text-gray-600 font-light mt-3">Everything you need to know about high-performance WooCommerce engineering.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Ready to Build a Fast, Scalable WooCommerce Store?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Discuss your requirements with our dedicated WooCommerce engineers. We deliver clean code with measurable commercial conversion.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-500 hover:shadow-xl transition-all hover:scale-105"
          >
            Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
