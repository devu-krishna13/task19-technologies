import React, { useEffect } from 'react';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import { ArrowRight } from 'lucide-react';
import FAQAccordion from '../components/ui/FAQAccordion';

// Official Shopify Shopping Bag Icon
const ShopifyIcon = () => (
  <svg className="w-5 h-5 text-[#95BF47] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"/>
  </svg>
);

// Official WooCommerce "Woo" Speech Bubble Vector SVG Icon (matching ShopifyIcon style)
const WooCommerceIcon = () => (
  <svg className="w-5 h-5 text-[#7F54B3] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.227 4.857A2.228 2.228 0 000 7.094v7.457c0 1.236 1.001 2.237 2.237 2.237h9.253l4.229 2.355-.962-2.355h7.006c1.236 0 2.237-1 2.237-2.237V7.094c0-1.236-1-2.237-2.237-2.237zm8.08 1.311c.194.002.372.071.535.2a.769.769 0 01.304.56.851.851 0 01-.098.47c-.382.707-.696 1.894-.951 3.542-.246 1.6-.334 2.846-.275 3.739.02.245-.02.46-.118.647a.632.632 0 01-.52.353c-.255.02-.52-.098-.775-.362-.913-.933-1.639-2.326-2.169-4.18a184.085 184.085 0 00-1.413 2.825c-.578 1.11-1.069 1.678-1.481 1.708-.265.02-.49-.206-.687-.677-.5-1.286-1.04-3.768-1.619-7.448-.03-.255.02-.48.157-.657.137-.186.344-.284.618-.304.5-.04.785.196.854.706.304 2.051.638 3.788.991 5.21L5.809 8.41c.196-.373.441-.57.736-.589.431-.03.696.245.804.824.246 1.305.56 2.414.932 3.356.255-2.492.687-4.288 1.295-5.397.148-.274.363-.412.648-.431a.866.866 0 01.084-.004zm3.734 1.063c.167 0 .343.02.53.06.687.146 1.216.52 1.57 1.137.314.53.47 1.168.47 1.933 0 1.011-.254 1.933-.765 2.777-.588.981-1.354 1.472-2.305 1.472-.167 0-.344-.02-.53-.059-.697-.147-1.217-.52-1.57-1.138-.314-.54-.471-1.187-.471-1.943 0-1.01.255-1.933.765-2.767.599-.981 1.364-1.472 2.306-1.472zm6.152 0c.167 0 .343.02.53.06.696.146 1.216.52 1.57 1.137.314.53.47 1.168.47 1.933 0 1.011-.254 1.933-.765 2.777-.588.981-1.354 1.472-2.305 1.472-.167 0-.344-.02-.53-.059-.697-.147-1.217-.52-1.57-1.138-.314-.54-.471-1.187-.471-1.943 0-1.01.255-1.933.765-2.767.599-.981 1.364-1.472 2.306-1.472zm-6.107 1.645c-.307-.002-.606.201-.889.622a3.173 3.173 0 00-.52 1.168c-.05.225-.069.47-.069.716 0 .284.06.589.177.893.147.382.343.589.579.638.245.049.51-.06.795-.315.363-.323.608-.804.745-1.452.05-.225.069-.47.069-.726a2.49 2.49 0 00-.176-.893c-.148-.382-.344-.588-.58-.637a.714.714 0 00-.131-.014zm6.152 0c-.307-.002-.606.201-.889.622a3.173 3.173 0 00-.52 1.168c-.049.225-.069.47-.069.716 0 .284.06.589.177.893.147.382.343.589.579.638.245.049.51-.06.795-.315.363-.323.608-.804.745-1.452.05-.225.069-.47.069-.726a2.49 2.49 0 00-.176-.893c-.148-.382-.344-.588-.58-.637a.714.714 0 00-.131-.014z"/>
  </svg>
);

// Official WordPress (W) Circle Logo Icon
const WordPressIcon = () => (
  <svg className="w-5 h-5 text-[#21759B] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 4.935 2.983 9.176 7.24 11.02L2.735 9.774A11.96 11.96 0 0 1 12 .002V0zm8.995 7.15c.068.528.105 1.077.105 1.65 0 1.754-.45 3.734-1.275 5.83l-3.328 9.61A11.97 11.97 0 0 0 24 12c0-1.78-.39-3.468-1.085-4.99-.023.044-.435.698-1.92.14zm-9.356 16.81a11.95 11.95 0 0 0 4.19-.893l-4.19-12.146-4.298 12.146c1.32.58 2.766.893 4.298.893zM1.042 12c0 2.222.613 4.3 1.677 6.074L8.33 2.98C3.96 4.35 1.042 8.448 1.042 12zm14.137-5.597c.563-.03 1.072-.088 1.072-.088.47-.058.413-.765-.058-.765 0 0-1.428.117-2.35.117-.893 0-2.32-.117-2.32-.117-.472 0-.53.707-.06.765 0 0 .482.058 1.015.088l1.506 4.133-2.12 6.36-2.544-7.58c.328-.016.63-.042.884-.07.47-.058.413-.765-.058-.765 0 0-1.428.117-2.35.117-.234 0-.52-.01-.813-.018l4.475 13.064 3.323-9.974-1.552-4.15z"/>
  </svg>
);

// Code / Terminal Icon for Custom Software Dev
const CustomDevIcon = () => (
  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const services = [
  {
    number: '01',
    platformIcon: <ShopifyIcon />,
    badgeText: 'Shopify Core',
    title: 'Shopify Development',
    description: 'Bespoke Online Store 2.0 theme engineering, custom Liquid, and headless architectures with Hydrogen built for speed and conversion.',
    tag: 'OS 2.0 • Headless',
    link: '/services/shopify-development'
  },
  {
    number: '02',
    platformIcon: <ShopifyIcon />,
    badgeText: 'Shopify App',
    title: 'Shopify App Development',
    description: 'Private Shopify apps built with Shopify Functions and Checkout Extensibility for custom pricing tiers, bulk orders, and ERP syncing.',
    tag: 'Functions • APIs',
    link: '/services/shopify-app-development'
  },
  {
    number: '03',
    platformIcon: <ShopifyIcon />,
    badgeText: 'Shopify B2B',
    title: 'Shopify B2B Portals',
    description: 'Native Shopify Plus B2B wholesale portals and blended B2B/B2C stores featuring company accounts, custom catalogs, and net payment terms.',
    tag: 'Wholesale • Net Terms',
    link: '/services/shopify-b2b-development'
  },
  {
    number: '04',
    platformIcon: <WooCommerceIcon />,
    badgeText: 'WooCommerce',
    title: 'WooCommerce Development',
    description: 'Custom, clean-coded WooCommerce stores engineered without bloated multi-purpose themes. Optimized with Redis caching for instant response.',
    tag: 'Clean Code • High Speed',
    link: '/services/woocommerce-development'
  },
  {
    number: '05',
    platformIcon: <WooCommerceIcon />,
    badgeText: 'WooCommerce',
    title: 'WooCommerce Plugin Dev',
    description: 'Secure, upgrade-safe custom plugins for regional payment gateways, live courier shipping calculation, and real-time CRM connectors.',
    tag: 'Custom Gateways • APIs',
    link: '/services/woocommerce-plugin-development'
  },
  {
    number: '06',
    platformIcon: <WooCommerceIcon />,
    badgeText: 'WooCommerce',
    title: 'WooCommerce B2B Stores',
    description: 'Specialized wholesale infrastructure with business verification approvals, role-based pricing matrices, quick-order forms, and tax rules.',
    tag: 'Tier Pricing • MOQ',
    link: '/services/woocommerce-b2b-development'
  },
  {
    number: '07',
    platformIcon: <CustomDevIcon />,
    badgeText: 'Full-Stack',
    title: 'Custom Software Development',
    description: 'When off-the-shelf platforms fall short, we build tailor-made React, Node.js web applications, scalable SaaS systems, and bespoke APIs.',
    tag: 'React • Node • SaaS',
    link: '/services/custom-development'
  }
];

const faqs = [
  {
    question: 'What Shopify plans do you support?',
    answer: 'We work with all Shopify plans — from Basic Shopify through to Shopify Plus. For enterprise brands, we specialize in Shopify Plus features like custom checkouts, B2B portals, and multi-store management.',
  },
  {
    question: 'Can you migrate our store from WooCommerce or Magento to Shopify?',
    answer: 'Yes. We have a proven migration process that preserves all product data, customer data, order history, and SEO rankings. We use validated data mapping and staging environments to ensure zero data loss and zero downtime during migration.',
  },
  {
    question: 'How long does a Shopify store build typically take?',
    answer: 'A standard D2C Shopify store build takes 4–8 weeks from discovery to launch. Complex stores with custom features, multi-language support, or third-party integrations may require 10–14 weeks.',
  },
  {
    question: 'Do you build custom Shopify themes from scratch?',
    answer: 'Yes. We develop fully custom Shopify themes using Liquid, Section Architecture, and JSON templates. We also customize premium themes like Dawn, Prestige, and Impulse when that is the more cost-effective approach.',
  },
  {
    question: 'What makes a custom Shopify app different from a public app?',
    answer: 'A private app is built specifically for your store\'s unique business logic and is not listed on the Shopify App Store. A public app is listed on the App Store and available to all merchants. We develop both, using Shopify\'s official App Bridge, REST, and GraphQL Admin APIs.',
  },
];

export default function Services() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Our Services — Task19 Technologies"
        description="Expert development services including Custom WordPress, Shopify E-Commerce, and bespoke Custom Software Development. Delivered by Task19 Technologies."
        canonical="https://www.task19.com/services"
      />

      {/* ── Original Page Hero Restored Exactly As Before ── */}
      <PageHero 
        badgeText="Premium Digital Agency"
        title={<>Our Expert<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Services.</span></>}
        description="We build high-performance e-commerce stores, tailor-made applications, and digital experiences that drive revenue."
        orbColor1="bg-blue-400/20"
        orbColor2="bg-purple-400/20"
      />

      {/* ── Modern Card Grid Matching the Reference Image ── */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">



          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-7 border border-gray-150 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon + Pill Badge + Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center justify-center">
                        {item.platformIcon}
                      </div>
                      <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50/70 text-blue-700 border border-blue-100/60">
                        {item.badgeText}
                      </span>
                    </div>

                    <span className="font-mono text-xs text-gray-400 font-medium">
                      {item.number}
                    </span>
                  </div>

                  {/* Clean Serif Display Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight group-hover:text-primary-600 transition-colors mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 font-light text-[14px] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Bar: Pill Tag on Left + 'Explore ->' on Right */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2.5">
                  <span className="text-[11px] sm:text-[12px] font-medium text-gray-600 bg-gray-50 px-2.5 sm:px-3 py-1 rounded-full border border-gray-150 whitespace-nowrap flex-shrink-0">
                    {item.tag}
                  </span>

                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-white bg-gray-900 hover:bg-black px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm hover:shadow-md transition-all duration-200 group-hover:bg-blue-600 whitespace-nowrap flex-shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="section bg-slate-50 py-24 border-t border-gray-100">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="inline-block bg-white border border-gray-100 rounded-full px-4 py-1.5 shadow-sm mb-6">
                <span className="font-semibold text-sm tracking-widest uppercase text-gray-800">Common questions</span>
              </div>
              <h2 className="font-display font-bold leading-tight text-gray-900 tracking-tight text-3xl md:text-5xl mb-6">
                Frequently<br />asked questions
              </h2>
              <p className="text-gray-600 font-light max-w-md text-lg mb-10">
                Can't find what you're looking for? Reach out directly — we typically respond within 2 business hours.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center font-medium transition-all hover:shadow-md bg-gray-900 text-white rounded-full px-6 py-3 hover:bg-black hover:-translate-y-1"
              >
                Contact Us <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
            <div>
              <FAQAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
