import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Users, CreditCard, Building2, 
  Layers, Database, ShieldCheck, CheckCircle2, FileText, ShoppingCart
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const b2bFeatures = [
  {
    title: 'Custom Registration & Approval Workflows',
    desc: 'Require tax IDs, trade licenses, or business verification during registration before wholesale price visibility is unlocked with manual or automated approvals.',
    icon: Building2
  },
  {
    title: 'Role-Based Tier Pricing & Customer Groups',
    desc: 'Assign distinct user roles (Wholesale Tier 1, Distributor, VIP) with granular percentage or fixed discounts and custom minimum order quantities (MOQ).',
    icon: Users
  },
  {
    title: 'Quote Requests (RFQ) & Price Negotiation',
    desc: 'Enable wholesale buyers to submit shopping carts as Request for Quotes, allowing sales reps to adjust line item prices and reply with digital invoices.',
    icon: FileText
  },
  {
    title: 'Fast Matrix Bulk Ordering & Quick Order Forms',
    desc: 'High-speed tabular order interfaces where corporate buyers can enter SKU lists or variant grids to add hundreds of items to cart in a single click.',
    icon: ShoppingCart
  },
  {
    title: 'Net Terms, PO Numbers & Credit Limits',
    desc: 'Offer approved corporate clients Net 15/30 payment terms, capture purchase order (PO) numbers at checkout, and enforce account credit limits.',
    icon: CreditCard
  },
  {
    title: 'Tax Exemption & ERP Inventory Sync',
    desc: 'Automated VAT/GST exemption validation via Avalara or TaxJar, combined with real-time stock sync with your enterprise ERP or warehouse system.',
    icon: Database
  }
];

const pluginStrategy = [
  {
    strategy: 'Off-the-Shelf Wholesale Suite',
    recommendedWhen: 'Standard wholesale rules, under 500 SKUs, standard role-based pricing matrices.',
    approach: 'We configure battle-tested plugins (WooCommerce Wholesale Prices, B2BKing) and strip out unnecessary scripts.'
  },
  {
    strategy: 'Bespoke Custom B2B Engine',
    recommendedWhen: 'Complex buyer hierarchies, custom quote negotiation, high SKU count, custom ERP endpoints.',
    approach: 'We engineer lightweight custom plugins with dedicated database tables and zero performance bloat.'
  }
];

const processSteps = [
  {
    num: '01',
    name: 'Wholesale Journey Scoping',
    desc: 'Mapping customer approval logic, price tier formulas, Net terms, and order approval chains.'
  },
  {
    num: '02',
    name: 'B2B UX & Bulk Order Wireframing',
    desc: 'Designing fast bulk order matrix forms, quote request workflows, and corporate account dashboards.'
  },
  {
    num: '03',
    name: 'Engine Development & Integration',
    desc: 'Developing role-based pricing rules, tax exemption systems, and bi-directional ERP pipelines.'
  },
  {
    num: '04',
    name: 'Stress Testing & Volume Scenarios',
    desc: 'Testing high-volume bulk orders, tax recalculations, and concurrent corporate checkouts.'
  },
  {
    num: '05',
    name: 'Launch & Wholesale Onboarding',
    desc: 'Zero-downtime cutover, corporate buyer invitations, and ongoing maintenance support.'
  }
];

const faqs = [
  {
    question: 'Can we run retail and wholesale on the same WooCommerce store?',
    answer: 'Yes. A hybrid B2B/B2C store allows standard retail shoppers to browse and buy at standard MSRP, while logged-in wholesale buyers see custom tier pricing, bulk order forms, tax exemptions, and Net payment terms.'
  },
  {
    question: 'How do you handle customer registration and approval for wholesale accounts?',
    answer: 'We build custom verification workflows where prospective buyers submit company information, tax certificates, and trade licenses. Your sales team receives notifications to approve or reject accounts with automated onboarding emails.'
  },
  {
    question: 'How does WooCommerce B2B compare to Shopify Plus B2B?',
    answer: 'Shopify Plus requires a minimum $2,500/month plan. WooCommerce B2B offers unlimited flexibility, full ownership of your data, and zero monthly platform fees, making it an ideal choice for businesses requiring deep customization without enterprise SaaS lock-in.'
  },
  {
    question: 'Can corporate buyers submit quote requests instead of purchasing directly?',
    answer: 'Yes. We build complete Request for Quote (RFQ) engines where wholesale buyers can convert their cart into a quote request, request volume discounts, and receive negotiated digital proposals.'
  },
  {
    question: 'Can we restrict specific product categories to authorized wholesale buyers only?',
    answer: 'Yes. We implement category-level and product-level access controls so exclusive or restricted product lines are only visible to specific verified buyer tiers.'
  }
];

export default function WooCommerceB2BDevelopment() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="WooCommerce Custom B2B Store Development Services — Task19"
        description="Bespoke WooCommerce B2B wholesale store development. Role-based pricing, corporate buyer accounts, bulk order matrix forms, Net terms, and ERP integrations."
        canonical="https://www.task19.com/services/woocommerce-b2b-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="Pillar F • WooCommerce B2B Agency"
        title={<>WooCommerce Custom <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">B2B Store Development.</span></>}
        description="We engineer high-performance WooCommerce wholesale portals, hybrid B2B/B2C storefronts, role-based pricing matrices, and automated quote request engines."
        orbColor1="bg-purple-300/20"
        orbColor2="bg-indigo-300/20"
      />

      

      {/* Core B2B Features */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
              Wholesale Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              Wholesale Features Built for High-Volume Corporate Buyers
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              Wholesale purchasing requires speed and precision. We architect clean WooCommerce B2B experiences that automate administrative overhead and empower buyers.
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
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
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

      {/* Plugin Strategy: Off-the-Shelf vs Bespoke */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Technical Strategy</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our Transparent B2B Plugin Strategy</h2>
            <p className="text-gray-600 font-light mt-3">We balance proven off-the-shelf tooling with custom engineering to protect performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pluginStrategy.map((strat, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-gray-150 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-sm sm:text-[15px] font-semibold text-gray-900 mb-2 tracking-tight leading-snug">{strat.strategy}</h3>
                  <p className="text-gray-600 font-light text-[12.5px] sm:text-[13px] leading-relaxed mb-6">{strat.approach}</p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <span className="text-xs font-semibold text-purple-700 uppercase tracking-wide">Best For:</span>
                  <p className="text-xs font-medium text-gray-800 mt-1">{strat.recommendedWhen}</p>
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
            <p className="text-gray-600 font-light mt-3">From scoping custom wholesale rules to automated deployment.</p>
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
            <p className="text-gray-600 font-light mt-3">Everything you need to know about custom WooCommerce B2B wholesale development.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Ready to Build a High-Converting WooCommerce B2B Portal?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Discuss your wholesale buyer workflows, role-based pricing, and ERP integration with our WooCommerce specialists.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-500 hover:shadow-xl transition-all hover:scale-105"
          >
            Start B2B Consultation <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

