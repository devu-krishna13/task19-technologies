import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Code2, Server, Database, Smartphone, 
  Cloud, Layers, Cpu, ShieldCheck, Zap
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import PageHero from '../../components/ui/PageHero';
import FAQAccordion from '../../components/ui/FAQAccordion';

const features = [
  {
    title: 'Custom Web Applications & Portals',
    desc: 'Architecting fast, reactive web applications using modern React, Next.js, and Node.js. Tailored to complex business logic that off-the-shelf software cannot accommodate.',
    icon: Code2
  },
  {
    title: 'Scalable SaaS Platforms & Multi-Tenancy',
    desc: 'Engineering multi-tenant SaaS platforms with secure role-based access control (RBAC), automated recurring subscription billing (Stripe/Paddle), and frictionless user onboarding.',
    icon: Server
  },
  {
    title: 'Custom RESTful & GraphQL APIs',
    desc: 'Building secure, high-throughput APIs to integrate disparate enterprise systems, legacy databases, ERPs, CRMs, and third-party microservices.',
    icon: Database
  },
  {
    title: 'Cross-Platform Mobile Apps (React Native)',
    desc: 'Extending your digital presence across iOS and Android with high-performance native-feeling mobile applications built from a single, maintainable TypeScript codebase.',
    icon: Smartphone
  },
  {
    title: 'Cloud Architecture & DevOps Automation',
    desc: 'Deploying auto-scaling, highly resilient cloud infrastructure on AWS, Google Cloud, and DigitalOcean with Docker containerization, CI/CD pipelines, and zero-downtime releases.',
    icon: Cloud
  },
  {
    title: 'Enterprise Security & Compliance',
    desc: 'Rigorous application hardening, data encryption in transit and at rest, OWASP Top 10 vulnerability prevention, and GDPR/CCPA data privacy compliance.',
    icon: ShieldCheck
  }
];

const processSteps = [
  {
    num: '01',
    name: 'Requirements & Architecture',
    desc: 'Deconstructing your functional requirements, data models, scalability expectations, and third-party integration points.'
  },
  {
    num: '02',
    name: 'Interactive UI/UX Prototyping',
    desc: 'Wireframing and designing responsive, user-tested interfaces in Figma with atomic design systems.'
  },
  {
    num: '03',
    name: 'Agile Full-Stack Engineering',
    desc: 'Iterative two-week sprints with clean code, automated unit/integration tests, and bi-weekly demo deployments on staging.'
  },
  {
    num: '04',
    name: 'Security & Penetration Testing',
    desc: 'Exhaustive code reviews, automated security scanning, performance benchmarking, and load testing under high concurrency.'
  },
  {
    num: '05',
    name: 'Production Release & DevOps SLA',
    desc: 'Zero-downtime deployment, continuous monitoring with Sentry and Datadog, and ongoing proactive maintenance.'
  }
];

const faqs = [
  {
    question: 'What tech stack do you specialize in for custom development?',
    answer: 'Our core full-stack expertise includes React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, Python (FastAPI/Django), PostgreSQL, MySQL, Redis, Docker, and AWS/GCP cloud environments.'
  },
  {
    question: 'How do you estimate costs and timelines for custom software?',
    answer: 'We break every project down into clearly scoped user stories and deliverables. An MVP typically takes 6–10 weeks, while full enterprise web applications take 3–6 months. We work on either fixed-scope milestones or dedicated sprint teams.'
  },
  {
    question: 'Who owns the intellectual property and source code?',
    answer: 'You retain 100% ownership of all source code, design assets, and intellectual property upon payment. We deliver everything in your private GitHub or GitLab repository with thorough documentation.'
  },
  {
    question: 'Can you integrate our custom software with our Shopify or WooCommerce store?',
    answer: 'Yes. A large part of our work involves building custom middleware, customer portals, warehouse management bridges, and private microservices that communicate directly with e-commerce storefronts via REST and GraphQL APIs.'
  },
  {
    question: 'Do you provide post-launch support and maintenance?',
    answer: 'Yes. We offer structured SLA maintenance plans that include 24/7 uptime monitoring, security patching, dependency upgrades, cloud resource optimization, and dedicated development hours for iterative feature rollouts.'
  }
];

export default function CustomDevelopment() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Custom Software Development Services | Web, SaaS & APIs — Task19"
        description="Bespoke software engineering agency. We build scalable React web applications, multi-tenant SaaS platforms, custom APIs, and cloud infrastructure engineered for performance and scalability."
        canonical="https://www.task19.com/services/custom-development"
      />

      {/* Hero Section */}
      <PageHero
        badgeText="Bespoke Software Engineering"
        title={<>Custom Software <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Development.</span></>}
        description="When off-the-shelf software falls short, we engineer tailor-made React web applications, scalable SaaS systems, and bespoke APIs crafted for your exact commercial objectives."
        orbColor1="bg-blue-300/20"
        orbColor2="bg-indigo-300/20"
      />

      

      {/* Core Engineering Capabilities */}
      <section id="capabilities" className="py-24 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Technical Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-gray-900 mt-4 leading-tight">
              End-to-End Software Engineering
            </h2>
            <p className="text-gray-600 font-light text-base md:text-lg mt-4 leading-relaxed">
              We design and construct full-stack software architectures that eliminate manual bottlenecks, integrate fragmented business tools, and unlock new digital revenue streams.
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
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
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

        </div>
      </section>

      {/* 5-Step Engineering Process */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">How We Build</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mt-3">Our 5-Step Engineering Process</h2>
            <p className="text-gray-600 font-light mt-3">Agile, test-driven development focused on rapid time-to-value.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl bg-slate-50 border border-gray-150 flex flex-col">
                <span className="font-mono text-xs font-bold text-blue-600 mb-4">{step.num}</span>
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
            <p className="text-gray-600 font-light mt-3">Clear answers about our engineering methodology, intellectual property, and pricing.</p>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-6">
            Have a Complex Software Project in Mind?
          </h2>
          <p className="text-gray-300 font-light text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Speak directly with our senior software architects. We provide honest technical guidance and transparent project scopes.
          </p>
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-500 hover:shadow-xl transition-all hover:scale-105"
          >
            Start Technical Scoping <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
