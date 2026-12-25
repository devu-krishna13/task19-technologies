import{j as e}from"./animations-D3h_EKCJ.js";import{f as I,r as n,L as m}from"./vendor-C_i2g2SD.js";import{S as T}from"./SEO-DEUpIcwJ.js";import{g as L,s as z}from"./idb-DbqZLIUa.js";import{a as A,g as P,B as v,t as x,b as F,r as G}from"./blogApi-C9cRkWym.js";import{C as $,ad as H}from"./ui-e_jXT3tO.js";import"./index-Cp4mApz_.js";function Y(){var b,j,w,E,y,N;const{slug:a}=I(),[t,p]=n.useState(null),[c,k]=n.useState([]),[B,d]=n.useState(!0),[g,h]=n.useState(!1);n.useEffect(()=>{const r=new AbortController;return L(v).then(s=>{s&&!r.signal.aborted&&f(s)}).catch(()=>{}),Promise.allSettled([A(a,{signal:r.signal}),P({page:1,perPage:12,signal:r.signal})]).then(([s,l])=>{var o;r.signal.aborted||(l.status==="fulfilled"&&((o=l.value)!=null&&o.blogs)&&(z(v,l.value).catch(S=>console.warn("Could not save to IDB",S)),f(l.value)),s.status==="fulfilled"&&s.value?(p(x(s.value)),d(!1)):l.status!=="fulfilled"&&d(!1))}),()=>r.abort()},[a]);const f=r=>{if(r&&r.blogs){const s=r.blogs.find(o=>(o.slug||F(o.title))===a);s&&p(o=>o&&o.slug===a?o:x(s));const l=r.blogs.filter(o=>(o.slug||F(o.title))!==a).slice(0,3).map(x);k(l)}d(!1)},_=()=>{var r;typeof window>"u"||(r=navigator.clipboard)==null||r.writeText(window.location.href).then(()=>{h(!0),setTimeout(()=>h(!1),2e3)})},C=()=>{if(typeof window>"u")return;const r=encodeURIComponent(window.location.href);window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${r}`,"_blank","noopener,noreferrer")};if(B)return e.jsx("div",{className:"pt-40 pb-24 min-h-screen flex items-center justify-center bg-white",children:e.jsx("p",{className:"text-[#5B6070] text-sm font-body",children:"Loading article..."})});if(!t)return e.jsxs("div",{className:"pt-40 pb-24 min-h-screen flex flex-col items-center justify-center bg-white gap-4 px-6",children:[e.jsx("p",{className:"text-[#5B6070] text-base font-body",children:"Article not found."}),e.jsx(m,{to:"/blog",className:"text-sm font-semibold text-[#2B4EFF] hover:underline",children:"← All posts"})]});const i=t.author_name||"Task19 Technologies",u=i.charAt(0).toUpperCase();return e.jsxs("div",{className:"bg-white text-[#121419] min-h-screen font-body",children:[e.jsx(T,{title:((b=t.seo)==null?void 0:b.title)||`${t.title} — Task19 Technologies Blog`,description:((j=t.seo)==null?void 0:j.description)||t.excerpt||`${t.title} - Read the full article on Task19 Technologies.`,canonical:((w=t.seo)==null?void 0:w.canonical_url)||`https://www.task19.com/blog/${a}`,image:((y=(E=t.seo)==null?void 0:E.open_graph)==null?void 0:y.image_url)||t.image}),e.jsx("style",{children:`
        .letter-prose p {
          margin: 0 0 22px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 20px;
          line-height: 1.65;
          color: #23262E;
        }
        .letter-prose h2 {
          margin: 48px 0 16px;
          font-family: 'Inter', sans-serif;
          font-size: 26px !important;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #121419;
        }
        .letter-prose h3 {
          margin: 36px 0 12px;
          font-family: 'Inter', sans-serif;
          font-size: 21px !important;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
          color: #121419;
        }
        .letter-prose ul,
        .letter-prose ol {
          margin: 0 0 24px;
          padding-left: 22px;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 20px;
          line-height: 1.6;
          color: #23262E;
        }
        .letter-prose ul { list-style-type: disc; }
        .letter-prose ol { list-style-type: decimal; }
        .letter-prose li {
          margin-bottom: 8px;
        }
        .letter-prose li::marker {
          color: #2B4EFF;
        }
        .letter-prose a {
          color: #2B4EFF;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .letter-prose a:hover {
          color: #1A36D1;
        }
        .letter-prose blockquote {
          margin: 40px 0;
          padding: 0;
          font-family: 'Newsreader', Georgia, serif;
          font-size: 28px;
          line-height: 1.3;
          font-style: italic;
          color: #121419;
          text-align: center;
          border: none;
        }
        .letter-prose img {
          width: 100%;
          height: auto;
          border-radius: 14px;
          margin: 28px 0;
        }
        .letter-prose strong {
          font-weight: 600;
          color: #121419;
        }
        @media (max-width: 640px) {
          .letter-prose p,
          .letter-prose ul,
          .letter-prose ol {
            font-size: 18px;
          }
          .letter-prose h2 {
            font-size: 22px !important;
          }
          .letter-prose blockquote {
            font-size: 23px;
          }
        }
      `}),e.jsxs("main",{className:"max-w-[680px] mx-auto px-6 pt-32 sm:pt-36 pb-12",children:[e.jsx(m,{to:"/blog",className:"inline-block text-[14px] text-[#5B6070] hover:text-[#2B4EFF] transition-colors",children:"← All posts"}),e.jsx("p",{className:"mt-7 mb-3.5 !text-[13px] font-semibold uppercase tracking-[0.08em] !leading-normal",style:{color:"#2B4EFF"},children:t.category}),e.jsx("h1",{className:"m-0 font-semibold !text-[#121419] !text-[34px] sm:!text-[46px]",style:{fontFamily:"'Newsreader', Georgia, serif",lineHeight:1.1,letterSpacing:"-0.02em"},children:t.title}),t.excerpt&&e.jsx("p",{className:"mt-4 !text-[19px] sm:!text-[22px] !text-[#5B6070]",style:{fontFamily:"'Newsreader', Georgia, serif",lineHeight:1.5},children:t.excerpt}),e.jsxs("div",{className:"mt-7 py-4 border-y border-[#E6E8EE] flex items-center justify-between gap-4 flex-wrap",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[t.author_avatar?e.jsx("img",{src:t.author_avatar,alt:i,className:"w-11 h-11 rounded-full object-cover flex-shrink-0"}):e.jsx("span",{className:"w-11 h-11 rounded-full grid place-items-center font-bold text-[16px] flex-shrink-0",style:{backgroundColor:"#EEF1FF",color:"#2B4EFF"},children:u}),e.jsxs("div",{children:[e.jsx("p",{className:"m-0 font-semibold !text-[15px] !text-[#121419] !leading-snug",children:i}),e.jsxs("p",{className:"m-0 mt-0.5 !text-[14px] !text-[#5B6070] !leading-snug",children:[t.date," · ",t.readTime]})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button",onClick:C,"aria-label":"Share on LinkedIn",className:"w-11 h-11 rounded-full border border-[#E6E8EE] bg-white hover:border-[#2B4EFF] hover:text-[#2B4EFF] text-[#5B6070] font-semibold text-[13px] transition-colors cursor-pointer grid place-items-center",children:"in"}),e.jsx("button",{type:"button",onClick:_,"aria-label":"Copy link",title:g?"Copied!":"Copy link",className:"w-11 h-11 rounded-full border border-[#E6E8EE] bg-white hover:border-[#2B4EFF] hover:text-[#2B4EFF] text-[#5B6070] transition-colors cursor-pointer grid place-items-center",children:g?e.jsx($,{className:"w-[18px] h-[18px] text-[#0a9b6c]"}):e.jsx(H,{className:"w-[18px] h-[18px]"})})]})]}),t.image&&e.jsxs("figure",{className:"my-9",children:[e.jsx("img",{src:t.image,alt:t.cover_image_alt||t.title,className:"w-full h-auto max-h-[440px] object-cover rounded-[14px] border border-[#E6E8EE]",loading:"lazy"}),t.cover_image_caption&&e.jsx("figcaption",{className:"mt-2.5 text-center text-[13px] text-[#5B6070]",children:t.cover_image_caption})]}),e.jsxs("article",{className:"letter-prose mt-8",children:[t.content&&e.jsx("div",{dangerouslySetInnerHTML:{__html:t.content}}),(N=t.sections)==null?void 0:N.map((r,s)=>e.jsxs("div",{className:"mb-7",children:[r.image_path&&e.jsx("img",{src:G(r.image_path),alt:`Section ${s+1}`,className:"w-full h-auto max-h-[440px] object-cover rounded-[14px] mb-6",loading:"lazy"}),r.text_content&&e.jsx("div",{dangerouslySetInnerHTML:{__html:r.text_content.replace(/\n/g,"<br/>")}})]},s))]}),e.jsxs("div",{className:"mt-12 pt-6 border-t border-[#E6E8EE] flex gap-4 items-start",children:[t.author_avatar?e.jsx("img",{src:t.author_avatar,alt:i,className:"w-14 h-14 rounded-full object-cover flex-shrink-0"}):e.jsx("span",{className:"w-14 h-14 rounded-full grid place-items-center font-bold text-[20px] flex-shrink-0",style:{backgroundColor:"#EEF1FF",color:"#2B4EFF"},children:u}),e.jsxs("div",{children:[e.jsx("p",{className:"m-0 !text-[13px] !text-[#5B6070] !leading-normal",children:"Written by"}),e.jsx("p",{className:"m-0 mt-0.5 mb-1.5 font-bold !text-[17px] !text-[#121419] !leading-snug",children:i}),e.jsx("p",{className:"m-0 !text-[15px] !leading-[1.55] !text-[#5B6070]",children:t.author_bio||t.author_title||"Engineering and growth specialists focused on Shopify, WooCommerce, and custom e-commerce."}),e.jsx("a",{href:"https://www.linkedin.com/company/task19-technologies/",target:"_blank",rel:"noreferrer",className:"inline-block mt-2 text-[14px] font-semibold text-[#2B4EFF] hover:text-[#1A36D1]",children:"Follow on LinkedIn →"})]})]})]}),c.length>0&&e.jsx("section",{"aria-labelledby":"keep-reading-heading",className:"border-t border-[#E6E8EE] bg-[#FAFAFB]",children:e.jsxs("div",{className:"max-w-[680px] mx-auto px-6 py-12 pb-16",children:[e.jsx("h2",{id:"keep-reading-heading",className:"m-0 mb-2 font-bold text-[#121419] !text-[20px]",children:"Keep reading"}),e.jsx("div",{children:c.map((r,s)=>e.jsxs(m,{to:`/blog/${r.slug}`,className:`block py-5 group ${s<c.length-1?"border-b border-[#E6E8EE]":""}`,children:[e.jsxs("p",{className:"m-0 mb-1.5 !text-[12px] font-semibold uppercase tracking-[0.08em] !text-[#5B6070] !leading-normal",children:[r.category," · ",r.readTime]}),e.jsx("p",{className:"m-0 !text-[20px] sm:!text-[22px] font-semibold !text-[#121419] group-hover:!text-[#2B4EFF] transition-colors",style:{fontFamily:"'Newsreader', Georgia, serif",lineHeight:1.3},children:r.title})]},r.slug))})]})})]})}export{Y as default};
