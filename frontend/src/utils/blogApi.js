export const BLOG_API_URL = 'https://writepost.app/api/v1/projects/blogs';
export const BLOG_API_KEY = 'pk_876ad6bf078718a9671673b6a3909617d58b35aa1148bede';
export const BLOG_BASE_URL = 'https://writepost.app';
export const BLOG_CACHE_KEY = 'writepost_blogs_data';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=360&fit=crop';

export const resolveBlogImage = (path) => {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${BLOG_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

export const generateSlug = (title = '') =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

export const stripHtml = (html) => {
  if (!html) return '';
  return html
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/<[^>]*>?/gm, '')
    .replace(/&nbsp;/g, ' ')
    .trim();
};

export const transformBlog = (apiBlog) => {
  const firstSectionWithText = apiBlog.sections?.find((s) => s.text_content) || {};
  const image =
    resolveBlogImage(apiBlog.cover_image_url || apiBlog.cover_image) || FALLBACK_IMAGE;

  const slug = apiBlog.slug || generateSlug(apiBlog.title);
  const dateObj = new Date(apiBlog.published_at || apiBlog.created_at);

  const rawText = apiBlog.excerpt || firstSectionWithText.text_content || apiBlog.content || '';
  const stripped = stripHtml(rawText);
  const cleanExcerpt = stripped
    ? stripped.length > 150 && !apiBlog.excerpt
      ? stripped.substring(0, 150) + '...'
      : stripped
    : 'Read this amazing article on our blog.';

  return {
    ...apiBlog,
    title: apiBlog.title,
    slug,
    image,
    excerpt: cleanExcerpt,
    category: apiBlog.category?.name || 'Latest Updates',
    date: dateObj.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    readTime: '5 min read',
    author_avatar: resolveBlogImage(apiBlog.author_avatar),
  };
};

export async function getPosts({ page = 1, perPage = 50, signal } = {}) {
  const response = await fetch(`${BLOG_API_URL}?page=${page}&per_page=${perPage}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-API-KEY': BLOG_API_KEY,
    },
    signal,
  });
  if (!response.ok) throw new Error('Posts unavailable');
  return response.json();
}

export async function getPost(slug, { signal } = {}) {
  const response = await fetch(`${BLOG_API_URL}/${encodeURIComponent(slug)}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-API-KEY': BLOG_API_KEY,
    },
    signal,
  });
  if (!response.ok) throw new Error('Post unavailable');
  return (await response.json()).blog;
}
