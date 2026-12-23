import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, ShoppingBag, Code2, Layers, 
  Zap, Database, Building2
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const features = [
  {
    title: 'Custom Online Store 2.0 Themes',
    desc: 'Bespoke Shopify themes engineered from scratch using clean, modular Liquid and Section Architecture. Zero bloat, instant rendering, and optimal Core Web Vitals tailored to your brand.',
    icon: ShoppingBag
  },
  {
    title: 'Hydrogen & Headless Commerce',
    desc: 'Lightning-fast, app-like storefronts built on Shopify Hydrogen and Remix. Decoupled frontend architectures powered by the Storefront GraphQL API for ultimate UX control.',
    icon: Zap
  },
  {
    title: 'Bespoke Shopify Apps & Functions',
    desc: 'Custom backend business logic using Shopify Functions and Checkout Extensibility. We build volume discounts, custom validation rules, and automated fulfillment workflows.',
    icon: Code2
  },
  {
    title: 'Shopify Plus B2B Wholesale Portals',
    desc: 'Native wholesale experiences with company accounts, customer-specific catalogs, negotiated price tiers, net payment terms, and draft order approval pipelines.',
    icon: Building2
  },
  {
    title: 'Enterprise Migrations (Zero Data Loss)',
    desc: 'Seamless data migration from WooCommerce, Magento, BigCommerce, or legacy custom platforms. Complete preservation of products, customer records, order history, and 301 SEO redirects.',
    icon: Database
  },
  {
    title: 'ERP, CRM & 3PL Integrations',
    desc: 'Deep bi-directional sync connecting Shopify with NetSuite, SAP, Microsoft Dynamics, HubSpot, and regional shipping carriers through robust API integrations.',
    icon: Layers
  }
];

const processSteps = [
  {
    num: '01',
    name: 'Discovery & Architecture',
    desc: 'We audit your catalog, sales workflows, integrations, and performance goals to design the optimal Shopify architecture.'
  },
  {
    num: '02',
    name: 'UI/UX & Interactive Prototyping',
    desc: 'Custom, mobile-first design crafted around commercial conversion, clear information hierarchy, and frictionless checkout.'
  },
  {
    num: '03',
    name: 'Clean Liquid & App Engineering',
    desc: 'Modular theme development adhering to Shopify best practices, strict version control, and zero unnecessary script bloat.'
  },
  {
    num: '04',
    name: 'QA, Speed & Security Audit',
    desc: 'Rigorous cross-device testing, Core Web Vitals optimization, schema validation, and checkout vulnerability checks.'
  },
  {
    num: '05',
    name: 'Launch & Continuous Growth',
    desc: 'Flawless DNS cutover with zero downtime, post-launch monitoring, conversion optimization, and dedicated SLA support.'
  }
];

const faqs = [
  {
    question: 'Are you an official certified Shopify Partner?',
    answer: 'Yes. Task19 Technologies is a certified Shopify Partner agency. Our engineers specialize in both standard Shopify and enterprise Shopify Plus architectures, including Liquid, Hydrogen, and Shopify Functions.'
  },
  {
    question: 'How long does a custom Shopify store build typically take?',
    answer: 'A bespoke Online Store 2.0 build typically takes 4–8 weeks from discovery to launch. Enterprise Shopify Plus projects involving headless setups, custom apps, or complex ERP migrations take 8–14 weeks.'
  },
  {
    question: 'Can you migrate our store without losing SEO rankings and customer history?',
    answer: 'Absolutely. We enforce a zero-loss migration protocol: all product handles, collection structures, historical order data, customer passwords/accounts, and exhaustive 301 redirect mappings are rigorously validated on staging before launch.'
  },
  {
    question: 'Do you build private apps and Shopify Functions for custom business logic?',
    answer: 'Yes. We develop private and custom Shopify apps leveraging Checkout Extensibility and Shopify Functions to execute custom tier pricing, bulk order validations, and bi-directional ERP syncing without slowing down your store.'
  },
  {
    question: 'What is the difference between custom theme development and modifying a pre-made theme?',
    answer: 'Pre-made marketplace themes carry substantial bloat, unused CSS/JS, and rigid code structures that harm Core Web Vitals. Our custom themes contain only the code your brand needs, resulting in sub-second load times and higher conversion rates.'
  }
];

export default function ShopifyServices() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Shopify Development Services | Certified Shopify Partner Agency — Task19"
        description="Certified Shopify Partner agency engineering high-converting Shopify stores, Shopify Plus B2B wholesale portals, and bespoke private apps for high-growth brands."
        canonical="https://www.task19.com/services/shopify-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="Certified Shopify Partner"
        title={<>Shopify Development <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">Services.</span></>}
        description="We architect and build high-performing Shopify stores, custom B2B wholesale portals, and private apps engineered for conversion, speed, and long-term brand equity."
        orbColor1="bg-emerald-300/20"
        orbColor2="bg-teal-300/20"
      />

      

      {/* Core Engineering Capabilities (Pillar A Hub) */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              Technical Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              Full-Spectrum Shopify Engineering
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              From bespoke Online Store 2.0 themes to complex headless Hydrogen architectures and private B2B applications, we deliver clean code that scales effortlessly.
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
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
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

          {/* Deep-Dive Links to Pillar B and Pillar C */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-150 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Pillar B Solution</span>
                <h4 className="text-lg sm:text-xl font-serif font-semibold text-gray-900 mt-2 mb-2">Custom Shopify App Development</h4>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-6">
                  Need custom pricing matrices, draft order approval logic, or bulk order forms that off-the-shelf apps cannot deliver? We engineer bespoke private apps.
                </p>
              </div>
              <Link 
                to="/services/shopify-app-development" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gray-900 text-white hover:bg-emerald-600 transition-colors w-fit shadow-sm"
              >
                <span>Explore Shopify App Development</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-150 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">Pillar C Solution</span>
                <h4 className="text-lg sm:text-xl font-serif font-semibold text-gray-900 mt-2 mb-2">Shopify Plus B2B Wholesale Stores</h4>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-6">
                  Scale high-ticket wholesale orders with native company profiles, quantity price breaks, net-30 terms, and blended B2B/B2C storefronts.
                </p>
              </div>
              <Link 
                to="/services/shopify-b2b-development" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gray-900 text-white hover:bg-teal-600 transition-colors w-fit shadow-sm"
              >
                <span>Explore Shopify B2B Development</span>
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
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">How We Deliver</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our 5-Step Development Process</h2>
            <p className="text-gray-600 font-light mt-3">Structured, transparent execution from kickoff to launch and beyond.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-slate-50 border border-gray-150 flex flex-col">
                <span className="font-mono text-xs font-bold text-emerald-600 mb-4">{step.num}</span>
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
            <p className="text-gray-600 font-light mt-3">Everything you need to know about partnering with Task19 for Shopify development.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Ready to Build a High-Performing Shopify Store?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Discuss your requirements with our certified Shopify engineers today. We respond within 2 business hours.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-emerald-500 text-gray-950 font-semibold rounded-full hover:bg-emerald-400 hover:shadow-xl transition-all hover:scale-105"
          >
            Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
