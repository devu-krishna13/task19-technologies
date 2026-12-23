import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Link2, Check } from 'lucide-react';
import { getFromIDB, saveToIDB } from '../utils/idb';
import {
  BLOG_CACHE_KEY,
  generateSlug,
  getPost,
  getPosts,
  resolveBlogImage,
  transformBlog,
} from '../utils/blogApi';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    getFromIDB(BLOG_CACHE_KEY)
      .then((cachedData) => {
        if (cachedData && !controller.signal.aborted) {
          processPostData(cachedData);
        }
      })
      .catch(() => {});

    Promise.allSettled([
      getPost(slug, { signal: controller.signal }),
      getPosts({ page: 1, perPage: 12, signal: controller.signal }),
    ]).then(([postResult, listResult]) => {
      if (controller.signal.aborted) return;

      if (listResult.status === 'fulfilled' && listResult.value?.blogs) {
        saveToIDB(BLOG_CACHE_KEY, listResult.value).catch((err) =>
          console.warn('Could not save to IDB', err)
        );
        processPostData(listResult.value);
      }

      if (postResult.status === 'fulfilled' && postResult.value) {
        setPost(transformBlog(postResult.value));
        setLoading(false);
      } else if (listResult.status !== 'fulfilled') {
        setLoading(false);
      }
    });

    return () => controller.abort();
  }, [slug]);

  const processPostData = (data) => {
    if (data && data.blogs) {
      const matchedPost = data.blogs.find(
        (b) => (b.slug || generateSlug(b.title)) === slug
      );

      if (matchedPost) {
        setPost((prev) =>
          prev && prev.slug === slug ? prev : transformBlog(matchedPost)
        );
      }

      const relatedPosts = data.blogs
        .filter((b) => (b.slug || generateSlug(b.title)) !== slug)
        .slice(0, 3)
        .map(transformBlog);
      setRelated(relatedPosts);
    }
    setLoading(false);
  };

  const handleCopyLink = () => {
    if (typeof window === 'undefined') return;
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShareLinkedIn = () => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  if (loading) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex items-center justify-center bg-white">
        <p className="text-[#5B6070] text-sm font-body">Loading article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-40 pb-24 min-h-screen flex flex-col items-center justify-center bg-white gap-4 px-6">
        <p className="text-[#5B6070] text-base font-body">Article not found.</p>
        <Link
          to="/blog"
          className="text-sm font-semibold text-[#2B4EFF] hover:underline"
        >
          ← All posts
        </Link>
      </div>
    );
  }

  const authorName = post.author_name || 'Task19 Technologies';
  const authorInitial = authorName.charAt(0).toUpperCase();

  return (
    <div className="bg-white text-[#121419] min-h-screen font-body">
      <SEO
        title={post.seo?.title || `${post.title} — Task19 Technologies Blog`}
        description={
          post.seo?.description ||
          post.excerpt ||
          `${post.title} - Read the full article on Task19 Technologies.`
        }
        canonical={
          post.seo?.canonical_url || `https://www.task19.com/blog/${slug}`
        }
        image={post.seo?.open_graph?.image_url || post.image}
      />

      {/* Scoped Letter (Substack-style) Editorial Typography */}
      <style>{`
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
      `}</style>

      {/* Main Centered Editorial Column (680px) */}
      <main className="max-w-[680px] mx-auto px-6 pt-32 sm:pt-36 pb-12">
        <Link
          to="/blog"
          className="inline-block text-[14px] text-[#5B6070] hover:text-[#2B4EFF] transition-colors"
        >
          ← All posts
        </Link>

        {/* Category Eyebrow */}
        <p
          className="mt-7 mb-3.5 !text-[13px] font-semibold uppercase tracking-[0.08em] !leading-normal"
          style={{ color: '#2B4EFF' }}
        >
          {post.category}
        </p>

        {/* Article Title */}
        <h1
          className="m-0 font-semibold !text-[#121419] !text-[34px] sm:!text-[46px]"
          style={{
            fontFamily: "'Newsreader', Georgia, serif",
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}
        >
          {post.title}
        </h1>

        {/* Subtitle / Excerpt */}
        {post.excerpt && (
          <p
            className="mt-4 !text-[19px] sm:!text-[22px] !text-[#5B6070]"
            style={{
              fontFamily: "'Newsreader', Georgia, serif",
              lineHeight: 1.5,
            }}
          >
            {post.excerpt}
          </p>
        )}

        {/* Author & Share Strip */}
        <div className="mt-7 py-4 border-y border-[#E6E8EE] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            {post.author_avatar ? (
              <img
                src={post.author_avatar}
                alt={authorName}
                className="w-11 h-11 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <span
                className="w-11 h-11 rounded-full grid place-items-center font-bold text-[16px] flex-shrink-0"
                style={{ backgroundColor: '#EEF1FF', color: '#2B4EFF' }}
              >
                {authorInitial}
              </span>
            )}
            <div>
              <p className="m-0 font-semibold !text-[15px] !text-[#121419] !leading-snug">
                {authorName}
              </p>
              <p className="m-0 mt-0.5 !text-[14px] !text-[#5B6070] !leading-snug">
                {post.date} &middot; {post.readTime}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareLinkedIn}
              aria-label="Share on LinkedIn"
              className="w-11 h-11 rounded-full border border-[#E6E8EE] bg-white hover:border-[#2B4EFF] hover:text-[#2B4EFF] text-[#5B6070] font-semibold text-[13px] transition-colors cursor-pointer grid place-items-center"
            >
              in
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy link"
              title={copied ? 'Copied!' : 'Copy link'}
              className="w-11 h-11 rounded-full border border-[#E6E8EE] bg-white hover:border-[#2B4EFF] hover:text-[#2B4EFF] text-[#5B6070] transition-colors cursor-pointer grid place-items-center"
            >
              {copied ? (
                <Check className="w-[18px] h-[18px] text-[#0a9b6c]" />
              ) : (
                <Link2 className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>
        </div>

        {/* Cover Image */}
        {post.image && (
          <figure className="my-9">
            <img
              src={post.image}
              alt={post.cover_image_alt || post.title}
              className="w-full h-auto max-h-[440px] object-cover rounded-[14px] border border-[#E6E8EE]"
              loading="lazy"
            />
            {post.cover_image_caption && (
              <figcaption className="mt-2.5 text-center text-[13px] text-[#5B6070]">
                {post.cover_image_caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Article Body */}
        <article className="letter-prose mt-8">
          {post.content && (
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          )}

          {post.sections?.map((section, idx) => (
            <div key={idx} className="mb-7">
              {section.image_path && (
                <img
                  src={resolveBlogImage(section.image_path)}
                  alt={`Section ${idx + 1}`}
                  className="w-full h-auto max-h-[440px] object-cover rounded-[14px] mb-6"
                  loading="lazy"
                />
              )}
              {section.text_content && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: section.text_content.replace(/\n/g, '<br/>'),
                  }}
                />
              )}
            </div>
          ))}
        </article>

        {/* Author Bio Footer Card */}
        <div className="mt-12 pt-6 border-t border-[#E6E8EE] flex gap-4 items-start">
          {post.author_avatar ? (
            <img
              src={post.author_avatar}
              alt={authorName}
              className="w-14 h-14 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <span
              className="w-14 h-14 rounded-full grid place-items-center font-bold text-[20px] flex-shrink-0"
              style={{ backgroundColor: '#EEF1FF', color: '#2B4EFF' }}
            >
              {authorInitial}
            </span>
          )}
          <div>
            <p className="m-0 !text-[13px] !text-[#5B6070] !leading-normal">Written by</p>
            <p className="m-0 mt-0.5 mb-1.5 font-bold !text-[17px] !text-[#121419] !leading-snug">
              {authorName}
            </p>
            <p className="m-0 !text-[15px] !leading-[1.55] !text-[#5B6070]">
              {post.author_bio ||
                post.author_title ||
                'Engineering and growth specialists focused on Shopify, WooCommerce, and custom e-commerce.'}
            </p>
            <a
              href="https://www.linkedin.com/company/task19-technologies/"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-2 text-[14px] font-semibold text-[#2B4EFF] hover:text-[#1A36D1]"
            >
              Follow on LinkedIn →
            </a>
          </div>
        </div>
      </main>

      {/* Keep Reading Section */}
      {related.length > 0 && (
        <section
          aria-labelledby="keep-reading-heading"
          className="border-t border-[#E6E8EE] bg-[#FAFAFB]"
        >
          <div className="max-w-[680px] mx-auto px-6 py-12 pb-16">
            <h2
              id="keep-reading-heading"
              className="m-0 mb-2 font-bold text-[#121419] !text-[20px]"
            >
              Keep reading
            </h2>
            <div>
              {related.map((p, idx) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className={`block py-5 group ${
                    idx < related.length - 1 ? 'border-b border-[#E6E8EE]' : ''
                  }`}
                >
                  <p className="m-0 mb-1.5 !text-[12px] font-semibold uppercase tracking-[0.08em] !text-[#5B6070] !leading-normal">
                    {p.category} &middot; {p.readTime}
                  </p>
                  <p
                    className="m-0 !text-[20px] sm:!text-[22px] font-semibold !text-[#121419] group-hover:!text-[#2B4EFF] transition-colors"
                    style={{
                      fontFamily: "'Newsreader', Georgia, serif",
                      lineHeight: 1.3,
                    }}
                  >
                    {p.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
