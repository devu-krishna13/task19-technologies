import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import FAQAccordion from '../components/ui/FAQAccordion';

const projectDetails = [
  { label: 'Client', value: 'Cadfour Supplies' },
  { label: 'Location', value: 'Greater Toronto Area, Canada' },
  { label: 'Sells', value: 'Restaurant packaging, groceries and cleaning supplies' },
  { label: 'Sells to', value: 'Restaurants, caterers, cafes, bakeries and shops' },
  {
    label: 'What we built',
    value: 'Store design, Shopify theme, one-time-code login, customer pricing',
  },
];

const problemPoints = [
  {
    title: 'Discount codes were shared.',
    text: 'Codes meant for one customer spread to others.',
  },
  {
    title: 'Buyers forgot their passwords.',
    text: 'Many went back to ordering by phone and WhatsApp.',
  },
  {
    title: 'Shopify Plus cost too much.',
    text: 'It was over $2,000 a month.',
  },
];

const beforeAfterRows = [
  {
    label: 'Prices',
    before: 'Spreadsheets, discount codes and manual invoices',
    after: 'Customers see their own prices when they log in',
  },
  {
    label: 'Login',
    before: 'Passwords that buyers forgot',
    after: 'One-time code by SMS or WhatsApp',
  },
  {
    label: 'Ordering',
    before: 'Phone calls and WhatsApp messages',
    after: 'Buyers can order online, by the case or the pack',
  },
  {
    label: 'Platform',
    before: 'Shopify Plus, at over $2,000 a month, looked like the only option',
    after: 'Standard Shopify plan with our pricing app',
  },
];

const faqs = [
  {
    question: 'Can each customer have their own price without Shopify Plus?',
    answer:
      'Yes. Our pricing app shows each logged-in customer the prices you set for them, on a standard Shopify plan.',
  },
  {
    question: 'Why use a one-time code instead of a password?',
    answer:
      'Restaurant buyers often order from a phone in a busy kitchen. A code by SMS or WhatsApp is quicker than resetting a password.',
  },
  {
    question: 'Can buyers order both cases and single packs?',
    answer:
      'Yes. Each product can offer both, with the price shown for each.',
  },
];

export default function CadfourCaseStudy() {
  return (
    <div className="bg-white !text-[#0f172a] font-body">
      <SEO
        title="Cadfour Supplies Case Study — Task19 Technologies"
        description="Cadfour Supplies sells packaging, groceries and cleaning products to restaurants and caterers around Toronto. We built them a Shopify store where trade customers log in with a one-time code and see their own prices."
        canonical="https://www.task19.com/portfolio/cadfour"
        image="https://www.task19.com/images/home-1/store-1-cadfour.png"
      />

      {/* ── 1. Top of the Page ── */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-gradient-to-b from-[#f8fafc] to-white border-b border-slate-200/70">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-6 text-sm">
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1.5 !text-[#1a5cf5] font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> All Case Studies
            </Link>
            <span className="text-slate-300">|</span>
            <Link
              to="/portfolio"
              className="!text-slate-500 hover:!text-[#0f172a] font-medium transition-colors"
            >
              Portfolio Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 !text-[#4f46e5] text-xs font-semibold mb-4">
                Shopify B2B Case Study
              </span>

              <h1 className="font-display font-bold !text-[#0f172a] !text-[30px] sm:!text-[40px] leading-[1.15] tracking-tight mb-4">
                How a Canadian restaurant supplies company moved its wholesale pricing online
              </h1>

              <p className="!text-slate-600 !text-base sm:!text-[17px] !leading-relaxed mb-7">
                Cadfour Supplies sells packaging, groceries and cleaning products to restaurants and caterers around Toronto. We built them a Shopify store where trade customers log in with a one-time code and see their own prices.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1a5cf5] !text-white font-display font-semibold !text-sm transition-colors"
                >
                  <span>Book a 20-minute call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://cadfour.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 !text-[#0f172a] border border-slate-200 font-display font-semibold !text-sm transition-colors"
                >
                  <span>Visit the live store</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.1)] bg-white">
                <img
                  src="/images/home-1/store-1-cadfour.png"
                  alt="Cadfour Supplies wholesale Shopify store"
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. Project Details Box ── */}
      <section className="py-14 bg-white border-b border-slate-200/70">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[#f8fafc] rounded-2xl p-6 sm:p-8 border border-slate-200/80">
            <h2 className="font-display font-bold !text-[#0f172a] !text-[20px] sm:!text-[22px] mb-6">
              Project details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {projectDetails.map((d) => (
                <div key={d.label}>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    {d.label}
                  </div>
                  <div className="text-sm font-medium text-[#0f172a] leading-relaxed">
                    {d.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. The Problem ── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold !text-[#0f172a] !text-[26px] sm:!text-[34px] leading-tight mb-3">
              One price for everyone did not work
            </h2>
            <p className="!text-slate-600 !text-base sm:!text-lg !leading-relaxed">
              Cadfour agrees different prices with different customers. Their online store could not show that.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problemPoints.map((pt, idx) => (
              <div
                key={pt.title}
                className="rounded-2xl p-6 bg-[#f8fafc] border border-slate-200/80"
              >
                <span className="font-mono text-xs font-bold text-[#1a5cf5] block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="font-display font-bold !text-[#0f172a] !text-[17px] mb-2">
                  {pt.title}
                </h3>
                <p className="!text-slate-600 !text-sm !leading-relaxed">
                  {pt.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 & 6. What We Built (Alternating Blocks + Screenshots) ── */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 space-y-16 md:space-y-24">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight">
              A store that knows each customer&apos;s price
            </h2>
          </div>

          {/* Block 1: Text left, Image right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-bold text-[#1a5cf5] block mb-2">
                01
              </span>
              <h3 className="font-display font-bold !text-[#0f172a] !text-[22px] sm:!text-[26px] mb-3">
                Their own prices.
              </h3>
              <p className="!text-slate-600 !text-base !leading-relaxed">
                Each trade customer logs in and sees the prices agreed with them, on every page and in the cart. No discount codes.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <img
                  src="/images/home-1/cadfour-product-page.png"
                  alt="Product page logged in as a test trade customer showing custom contract price"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>

          {/* Block 2: Image left (desktop), Text right (on mobile: text first, picture under text) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 lg:order-2">
              <span className="font-mono text-xs font-bold text-[#1a5cf5] block mb-2">
                02
              </span>
              <h3 className="font-display font-bold !text-[#0f172a] !text-[22px] sm:!text-[26px] mb-3">
                Login with a one-time code.
              </h3>
              <p className="!text-slate-600 !text-base !leading-relaxed">
                Buyers get a code by SMS or WhatsApp. There is no password to remember.
              </p>
            </div>
            <div className="lg:col-span-7 lg:order-1">
              {/* Clean full-width browser frame showing OTP login box */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <div className="px-4 py-3 bg-slate-100 border-b border-slate-200 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-slate-500 border border-slate-200">
                    yourstore.com/account/login
                  </div>
                </div>
                <div className="p-8 sm:p-12 bg-slate-50 flex justify-center">
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#4f46e5] mb-1">
                      Trade buyer sign in
                    </div>
                    <div className="font-display font-bold text-lg text-[#0f172a] mb-1">
                      Enter your one-time code
                    </div>
                    <p className="!text-xs !text-slate-500 !leading-normal mb-5">
                      We sent a 6-digit login code to your phone via SMS / WhatsApp.
                    </p>
                    <div className="grid grid-cols-6 gap-2 mb-5">
                      {['4', '8', '2', '9', '1', '5'].map((digit, i) => (
                        <div
                          key={i}
                          className="h-11 rounded-lg border border-slate-300 bg-slate-50 flex items-center justify-center font-mono font-bold text-[#0f172a] text-base"
                        >
                          {digit}
                        </div>
                      ))}
                    </div>
                    <div className="w-full py-2.5 rounded-full bg-[#0f172a] text-white text-center text-xs font-semibold">
                      Sign in to trade account
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: Text left, Image right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-bold text-[#1a5cf5] block mb-2">
                03
              </span>
              <h3 className="font-display font-bold !text-[#0f172a] !text-[22px] sm:!text-[26px] mb-3">
                Order by the case or the pack.
              </h3>
              <p className="!text-slate-600 !text-base !leading-relaxed">
                Buyers choose a case or a single pack and see the price for each.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <img
                  src="/images/home-1/hero-quick-order-desktop.png"
                  alt="Wholesale quick order table showing case quantities and contract prices"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Before and After Table ("What changed") ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight">
              What changed
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#0f172a] text-white">
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-300 w-[18%]" />
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-white w-[41%]">
                    Before
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-white bg-[#0a9b6c] w-[41%]">
                    With the new store
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {beforeAfterRows.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#0f172a] align-top">
                      {row.label}
                    </td>
                    <td className="py-4 px-5 text-slate-600 leading-relaxed align-top">
                      {row.before}
                    </td>
                    <td className="py-4 px-5 text-[#0f172a] font-medium bg-emerald-50/50 leading-relaxed align-top">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0a9b6c] flex-shrink-0 mt-0.5" />
                        <span>{row.after}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 8. Questions ── */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-t border-slate-200/70">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="font-display font-bold !text-[#0f172a] !text-[28px] sm:!text-[36px] leading-tight">
              Questions
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* ── 9. End of the Page CTA ── */}
      <section className="py-16 md:py-20 bg-[#0f172a] !text-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold !text-white !text-[28px] sm:!text-[38px] leading-tight mb-3">
            Do your customers each have their own prices?
          </h2>
          <p className="!text-slate-300 !text-base sm:!text-lg !leading-relaxed mb-8 max-w-xl mx-auto">
            Tell us how you sell and we will suggest where to start.
          </p>
          <Link
            to="/#enquiry-form"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 !text-[#0f172a] font-display font-semibold !text-sm transition-colors"
          >
            <span>Book a 20-minute call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
