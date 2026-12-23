import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Code2, ShieldCheck, Zap, 
  CreditCard, Truck, RefreshCw, Database, Layers, CheckCircle2
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const pluginCategories = [
  {
    title: 'Custom Payment Gateways',
    desc: 'Connecting regional payment processors, custom installment options, and proprietary corporate payment rails directly into WooCommerce checkout via official API bridges.',
    icon: CreditCard
  },
  {
    title: 'Live Courier Shipping Calculators',
    desc: 'Automating real-time dimensional weight shipping rates, parcel tracking webhooks, and automated label generation for DHL, FedEx, Aramex, or local 3PL freight providers.',
    icon: Truck
  },
  {
    title: 'Bi-Directional ERP & CRM Connectors',
    desc: 'Syncing orders, customer accounts, inventory deductions, and credit limits in real-time with SAP, NetSuite, Salesforce, HubSpot, or bespoke internal backends.',
    icon: Database
  },
  {
    title: 'Bespoke Pricing & Discount Engines',
    desc: 'Engineering complex tier pricing matrices, dynamic cart rules, customer-group specific price breaks, and automated bundle discounts without performance overhead.',
    icon: Zap
  },
  {
    title: 'React Admin & Gutenberg Blocks',
    desc: 'Developing modern, React-powered WooCommerce admin dashboards, custom merchant settings pages, and Gutenberg product blocks built with @wordpress/scripts.',
    icon: Code2
  },
  {
    title: 'Strict Security & Upgrade-Safe Code',
    desc: 'Every plugin is written using standard WordPress hooks and filters adhering to WordPress VIP coding standards, SQL sanitization, and strict PHP 8.2+ compatibility.',
    icon: ShieldCheck
  }
];

const standards = [
  { title: 'WordPress VIP Coding Standards', desc: 'Strict PHP_CodeSniffer validation ensuring high security and peak server performance.' },
  { title: 'Zero Core File Modifications', desc: 'All logic is encapsulated within hooks (actions and filters) to keep core updates seamless.' },
  { title: 'Database Optimization', desc: 'Dedicated custom tables when needed, eliminating postmeta table bloat on high-traffic sites.' },
  { title: 'Automated Unit & E2E Testing', desc: 'Tested against new WordPress and WooCommerce releases before production deployment.' }
];

const processSteps = [
  {
    num: '01',
    name: 'Scoping & Architecture Audit',
    desc: 'Mapping technical inputs, API endpoints, webhook listeners, database requirements, and admin UI.'
  },
  {
    num: '02',
    name: 'Hook & Filter Implementation',
    desc: 'Clean PHP development adhering to WordPress VIP guidelines with strict input sanitization and nonce verification.'
  },
  {
    num: '03',
    name: 'React Admin & UI Development',
    desc: 'Building responsive, native-feeling WooCommerce admin settings interfaces with React and WordPress components.'
  },
  {
    num: '04',
    name: 'Security & Compatibility Testing',
    desc: 'Rigorous testing with multi-currency, caching layers (Redis/Varnish), and edge-case error handling.'
  },
  {
    num: '05',
    name: 'Release, Documentation & SLA',
    desc: 'Comprehensive code documentation, installation guidance, and versioned maintenance updates.'
  }
];

const faqs = [
  {
    question: 'Why build a custom WooCommerce plugin instead of using an existing marketplace plugin?',
    answer: 'Marketplace plugins often carry bloated features you do not need, slowing down your website and triggering plugin conflicts. A custom plugin is written specifically for your store with clean code, zero unused assets, and precise functionality that never breaks on WordPress core updates.'
  },
  {
    question: 'Will our custom plugin break when WooCommerce or WordPress updates?',
    answer: 'No. We strictly adhere to official WordPress hooks and filters rather than overriding core templates or altering database structures recklessly. This ensures your custom plugin remains fully upgrade-safe across major WordPress releases.'
  },
  {
    question: 'How long does a custom WooCommerce plugin take to build?',
    answer: 'A standard custom plugin (such as a regional payment gateway or custom courier shipping integration) typically takes 2–4 weeks. Complex enterprise connectors with bi-directional ERP syncing and real-time queues take 4–8 weeks.'
  },
  {
    question: 'Who owns the plugin source code and license?',
    answer: 'You own 100% of the custom plugin code under the standard GNU General Public License (GPL) compatible with WordPress. We provide full source code in your Git repository with complete documentation.'
  },
  {
    question: 'Can you build custom payment gateways that support tokenization and subscriptions?',
    answer: 'Yes. We develop full-featured payment plugins supporting tokenization, saved customer credit cards, webhooks for asynchronous payment status updates, and compatibility with WooCommerce Subscriptions.'
  }
];

export default function WooCommercePluginDevelopment() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Custom WooCommerce Plugin Development Services — Task19"
        description="Expert WooCommerce plugin development agency. We engineer secure, upgrade-safe custom plugins, payment gateways, courier shipping connectors, and ERP integrations."
        canonical="https://www.task19.com/services/woocommerce-plugin-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="Pillar E • WooCommerce Plugin Engineering"
        title={<>WooCommerce Plugin <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Development Services.</span></>}
        description="We build clean, upgrade-safe, high-performance custom WooCommerce plugins for custom payment gateways, live courier calculations, and enterprise ERP integrations."
        orbColor1="bg-purple-300/20"
        orbColor2="bg-indigo-300/20"
      />

      

      {/* Core Categories */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              Custom Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              Plugin Solutions Engineered for Mission-Critical Stores
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              When public marketplace plugins are slow, conflict-ridden, or missing crucial logic, our engineers build tailored plugins adhering strictly to WordPress core architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {pluginCategories.map((cat, i) => (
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
                    <cat.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 leading-snug tracking-tight !text-[15px] sm:!text-[16px]">
                    {cat.title}
                  </h4>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Quality & Standards */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Security & Quality</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Why Our Plugins Never Break Your Store</h2>
            <p className="text-gray-600 font-light mt-3">Engineered strictly against official WordPress and WooCommerce architectural guidelines.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {standards.map((std, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-gray-150 flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-serif font-semibold text-gray-900 mb-2">{std.title}</h4>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed">{std.desc}</p>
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
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our 5-Step Development Process</h2>
            <p className="text-gray-600 font-light mt-3">From scoping custom business logic to automated deployment.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-white border border-gray-150 flex flex-col shadow-sm">
                <span className="font-mono text-xs font-bold text-purple-600 mb-4">{step.num}</span>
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
            <p className="text-gray-600 font-light mt-3">Common questions regarding bespoke WooCommerce plugin engineering.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Need a Custom WooCommerce Plugin Engineered?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Discuss your technical requirements with our dedicated WooCommerce plugin engineers today.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-500 hover:shadow-xl transition-all hover:scale-105"
          >
            Start Plugin Consultation <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

