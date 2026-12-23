import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Building2, Users, CreditCard, 
  Layers, Database, ShieldCheck, CheckCircle2, TrendingUp, RefreshCw
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const b2bFeatures = [
  {
    title: 'Company Profiles & Multi-Location Accounts',
    desc: 'Enable buying committees with distinct user permissions, purchasing managers, billing contacts, and multiple shipping locations under one company record.',
    icon: Building2
  },
  {
    title: 'Customer-Specific Catalogs & Tier Pricing',
    desc: 'Assign personalized price lists, volume price breaks, quantity minimums/increments, and custom product catalogs per buyer segment.',
    icon: Users
  },
  {
    title: 'Flexible B2B Payment & Net Terms',
    desc: 'Automate payment terms (Net 15, 30, 60), vaulted corporate credit cards, draft order invoices, and deposit payments seamlessly at checkout.',
    icon: CreditCard
  },
  {
    title: 'Blended B2B + B2C or Dedicated Portals',
    desc: 'Architect a single unified storefront that adapts dynamically between retail shoppers and authenticated wholesale accounts, or deploy an isolated B2B expansion store.',
    icon: Layers
  },
  {
    title: 'Custom Quick-Order & Reorder Tools',
    desc: 'High-efficiency B2B UX: CSV bulk order uploads, SKU-based fast order matrices, and 1-click reordering from order history.',
    icon: RefreshCw
  },
  {
    title: 'Enterprise ERP & 3PL Integration',
    desc: 'Automate high-volume wholesale order routing, inventory synchronization, and price tier updates directly with SAP, NetSuite, Dynamics 365, or QuickBooks.',
    icon: Database
  }
];

const storefrontModels = [
  {
    type: 'Blended Storefront (B2B + B2C)',
    desc: 'A single URL where standard consumers purchase at MSRP while authenticated wholesale buyers log in to reveal negotiated pricing, Net terms, and custom catalogs.',
    pros: 'Single brand domain, unified inventory, single marketing destination'
  },
  {
    type: 'Dedicated B2B Wholesale Portal',
    desc: 'An isolated password-protected expansion store designed exclusively for wholesale distributors, dealers, and commercial partners.',
    pros: 'Strict wholesale privacy, dedicated B2B theme, tailored navigation'
  }
];

const processSteps = [
  {
    num: '01',
    name: 'Wholesale Architecture Scoping',
    desc: 'Auditing your wholesale buyer journeys, payment terms, tax exemption rules, and ERP catalog structure.'
  },
  {
    num: '02',
    name: 'B2B UI/UX & Flow Wireframing',
    desc: 'Designing fast bulk order forms, company onboarding flows, and frictionless corporate checkout experiences.'
  },
  {
    num: '03',
    name: 'Shopify Plus B2B Engineering',
    desc: 'Configuring native company profiles, catalogs, quantity increments, and custom Shopify Functions.'
  },
  {
    num: '04',
    name: 'ERP Data Mapping & Testing',
    desc: 'Testing high-volume draft orders, Net payment reconciliations, and ERP catalog synchronization on staging.'
  },
  {
    num: '05',
    name: 'Cutover & Wholesale Onboarding',
    desc: 'Zero-downtime launch, automated wholesale customer invitation emails, and ongoing SLA support.'
  }
];

const faqs = [
  {
    question: 'Do I need Shopify Plus to build a native B2B wholesale store?',
    answer: 'Native Shopify B2B features (company accounts, customer-specific catalogs, payment terms, and draft order checkout) require Shopify Plus. For merchants on standard Shopify plans, we can build custom wholesale workflows using private apps and customer tagging logic.'
  },
  {
    question: 'Can we run retail (B2C) and wholesale (B2B) on a single Shopify store?',
    answer: 'Yes. Shopify Plus supports blended storefronts where retail shoppers browse standard consumer pricing, but upon logging in with a verified company account, the storefront dynamically switches to wholesale catalogs, negotiated tier pricing, and Net payment terms.'
  },
  {
    question: 'Can you migrate our B2B wholesale store from Magento or WooCommerce to Shopify Plus?',
    answer: 'Yes. We have extensive experience migrating complex B2B stores from Magento B2B, WooCommerce Wholesale, or custom legacy systems. We preserve all company account structures, price tier matrices, and historical order data with zero downtime.'
  },
  {
    question: 'How are payment terms like Net 30 or Net 60 handled?',
    answer: 'With native Shopify Plus B2B, payment terms are assigned directly to company profiles. At checkout, approved buyers can submit orders without paying upfront, generating invoices due within 15, 30, or 60 days, with automated payment collection reminders.'
  },
  {
    question: 'Can B2B buyers upload orders via CSV or SKU matrix?',
    answer: 'Yes. We build custom Quick-Order and CSV bulk upload tools allowing wholesale buyers to enter lists of SKUs and quantities to add hundreds of units directly to their cart in seconds.'
  }
];

export default function ShopifyB2BDevelopment() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Shopify Plus B2B Store Development Services — Task19"
        description="Certified Shopify Plus agency engineering enterprise B2B wholesale portals, customer-specific pricing catalogs, Net terms, and seamless ERP integrations."
        canonical="https://www.task19.com/services/shopify-b2b-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="Pillar C • Shopify Plus B2B Agency"
        title={<>Shopify B2B Store <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">Development.</span></>}
        description="Transform complex wholesale operations into effortless digital purchasing experiences with native Shopify Plus B2B company accounts, tiered pricing, and Net terms."
        orbColor1="bg-teal-300/20"
        orbColor2="bg-emerald-300/20"
      />

      

      {/* Core B2B Features */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
              Wholesale Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              Enterprise B2B Features Built for Wholesale Scale
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              B2B commerce demands customized pricing, purchasing permissions, and flexible payment terms. We build robust wholesale systems that your corporate buyers will love.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {b2bFeatures.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 sm:p-6 md:p-7 border border-gray-150 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
                    <feat.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 leading-snug tracking-tight !text-[15px] sm:!text-[16px]">
                    {feat.title}
                  </h4>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Storefront Models: Blended vs Dedicated */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Architecture Options</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Which B2B Storefront Model Fits Your Brand?</h2>
            <p className="text-gray-600 font-light mt-3">We architect both unified and isolated wholesale storefronts depending on your distribution model.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {storefrontModels.map((model, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-gray-150 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-sm sm:text-[15px] font-semibold text-gray-900 mb-2 tracking-tight leading-snug">{model.type}</h3>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed mb-6">{model.desc}</p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">Key Advantage:</span>
                  <p className="text-xs font-medium text-gray-800 mt-1">{model.pros}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-24 bg-[#FAFAFA] border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Methodology</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our 5-Step B2B Implementation Process</h2>
            <p className="text-gray-600 font-light mt-3">Structured, zero-downtime execution for high-ticket wholesale operations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-white border border-gray-150 flex flex-col shadow-sm">
                <span className="font-mono text-xs font-bold text-teal-600 mb-4">{step.num}</span>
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
            <p className="text-gray-600 font-light mt-3">Everything you need to know about Shopify Plus B2B store development.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Ready to Scale Your B2B Wholesale Revenue on Shopify?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Discuss your wholesale catalogs, Net terms, and ERP integrations with our certified Shopify Plus specialists.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-teal-500 text-gray-950 font-semibold rounded-full hover:bg-teal-400 hover:shadow-xl transition-all hover:scale-105"
          >
            Schedule B2B Strategy Session <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

