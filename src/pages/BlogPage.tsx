import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { SafeImage } from '../components/ui/SafeImage';
import { BlogPost } from '../types';

interface BlogPageProps {
  navigate: (route: string, param?: string) => void;
  blogPosts: BlogPost[];
}

export const BlogPage: React.FC<BlogPageProps> = ({ navigate, blogPosts }) => {
  const handleNav = (route: string) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs items={[{ label: 'Resource Centre & Blog' }]} navigate={navigate} />

      <PageHeader
        kicker="Knowledge Hub"
        title="Koobooni Resource Centre"
        description="Practical guides on preparing files for print, graphic design basics, and apparel printing techniques in Nairobi."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {blogPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -4 }}
              onClick={() => handleNav(`blog-${post.slug}`)}
              className="bg-white rounded-2xl overflow-hidden border border-[#CBEBFB] shadow-xs hover:shadow-md hover:shadow-[#0098D1]/10 transition-all group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#EAF8FE]">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    fallbackLabel={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0098D1]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#18202C] font-heading group-hover:text-[#0098D1] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-[#4F5D73] text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 bg-[#F4FBFF] border-t border-[#DFF3FC] flex items-center justify-between text-xs">
                <span className="text-[#4F5D73] font-medium">{post.author}</span>
                <span className="font-semibold text-[#0098D1] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};
