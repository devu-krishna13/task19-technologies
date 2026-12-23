import { useState, useEffect } from 'react'
import SEO from '../components/SEO';
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import BlogCard from '../components/ui/BlogCard'
import PageHero from '../components/ui/PageHero'
import { getFromIDB, saveToIDB } from '../utils/idb'
import { BLOG_CACHE_KEY, getPosts, transformBlog } from '../utils/blogApi'

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [dynamicCategories, setDynamicCategories] = useState(['All', 'Latest Updates'])
  const [itemsToShow, setItemsToShow] = useState(9)

  useEffect(() => {
    const controller = new AbortController();

    // 1. Show cached data immediately if available (fast initial render)
    getFromIDB(BLOG_CACHE_KEY).then(cachedData => {
      if (cachedData && !controller.signal.aborted) {
        processBlogData(cachedData);
      }
    }).catch(() => {});

    // 2. Always fetch fresh live data in background to update immediately
    getPosts({ page: 1, perPage: 50, signal: controller.signal })
      .then(data => {
        saveToIDB(BLOG_CACHE_KEY, data).catch(err => console.warn('Could not save to IDB', err));
        processBlogData(data);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error(err);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [])

  const processBlogData = (data) => {
    if (data && data.blogs) {
      const transformedBlogs = data.blogs.map(transformBlog);
      setBlogs(transformedBlogs);
      
      const apiCategories = new Set(transformedBlogs.map(b => b.category));
      const uniqueCategories = ['All', 'Latest Updates'];
      
      apiCategories.forEach(cat => {
        if (cat !== 'Latest Updates') {
          uniqueCategories.push(cat);
        }
      });
      
      setDynamicCategories(uniqueCategories);
    }
    setLoading(false)
  } // Fetch ONLY once on mount

  // Filter locally
  const filtered = activeCategory === 'All'
    ? blogs
    : blogs.filter(p => p.category === activeCategory)

  // Reset to initial count when category changes
  useEffect(() => {
    setItemsToShow(9)
  }, [activeCategory])

  const currentCards = filtered.slice(0, itemsToShow)

  const handleLoadMore = () => {
    setItemsToShow(prev => prev + 9)
  }

  return (
    <>
      <SEO 
        title="Blog & Insights — Task19 Technologies"
        description="Expert insights on e-commerce development, Shopify optimization, digital transformation, and technology trends from the Task19 Technologies team."
        canonical="https://www.task19.com/blog"
      />

      {/* Hero */}
      <PageHero
        badgeText="Tech & E-commerce Blog"
        title={<><span className="whitespace-nowrap text-gray-900">Digital Strategies &</span><br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Actionable Insights.</span></>}
        description="Expert insights on e-commerce development, Shopify optimization, digital transformation, and technology trends from the Task19 Technologies team."
        orbColor1="bg-blue-300/20"
        orbColor2="bg-indigo-300/20"
      />

      {/* Blog Grid */}
      <section className="py-12 md:py-16 bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-[24px] lg:px-[40px]">

          {/* Category Filter */}
          <div className="flex overflow-x-auto gap-3 md:gap-4 mb-10 md:mb-14 md:flex-wrap justify-start md:justify-start pb-2 -mx-[24px] px-[24px] lg:-mx-[40px] lg:px-[40px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {dynamicCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap flex-shrink-0 flex items-center justify-center h-[48px] px-6 md:px-8 rounded-full text-[15px] font-medium transition-all duration-300 border focus:outline-none select-none
                  ${activeCategory === cat
                    ? 'bg-black text-white border-black hover:bg-black hover:text-white'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-[15px] text-[#6F7482]">Loading articles...</p>
            </div>
          ) : filtered.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
                {currentCards.map((post, i) => (
                  <BlogCard key={post.slug} {...post} index={i} />
                ))}
              </div>
              
              {itemsToShow < filtered.length && (
                <div className="mt-12 md:mt-16 flex justify-center">
                  <button 
                    onClick={handleLoadMore}
                    className="px-8 py-3 rounded-full border border-gray-200 bg-white text-[15px] font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-300 focus:outline-none select-none shadow-sm hover:shadow"
                  >
                    Load More Articles
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-[15px] text-[#6F7482]">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
