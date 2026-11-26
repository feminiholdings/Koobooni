import React from 'react';
import { MessageSquare, ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { PageHeader } from '../components/layout/PageHeader';
import { SafeImage } from '../components/ui/SafeImage';
import { BlogPost, BusinessConfig } from '../types';

interface BlogPostPageProps {
  slug: string;
  navigate: (route: string) => void;
  blogPosts: BlogPost[];
  config: BusinessConfig;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ slug, navigate, blogPosts }) => {
  const post = blogPosts.find((b) => b.slug === slug) || blogPosts[0];

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Koobooni, I read your article "${post.title}" and would like to inquire further.`
    );
    window.open(`https://wa.me/254113382823?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white pb-20">
      <Breadcrumbs
        items={[
          { label: 'Resource Centre', route: 'blog' },
          { label: post.title },
        ]}
        navigate={navigate}
      />

      <PageHeader
        kicker={`${post.category} · ${post.date} · ${post.readTime}`}
        title={post.title}
        description={`By ${post.author}`}
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-2xl overflow-hidden border border-[#CBEBFB] shadow-lg shadow-[#0098D1]/10 mb-10 aspect-[16/9] bg-[#EAF8FE]">
          <SafeImage
            src={post.image}
            alt={post.title}
            fallbackLabel={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 text-[#4F5D73] leading-relaxed">
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('### ')) {
              return (
                <h2 key={idx} className="text-2xl font-bold text-[#18202C] font-heading pt-4">
                  {paragraph.replace('### ', '')}
                </h2>
              );
            }
            return (
              <p key={idx} className="text-base sm:text-lg leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>

        <div className="mt-14 bg-[#EAF8FE] p-8 rounded-3xl border border-[#CBEBFB] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl font-bold text-[#18202C] font-heading">
              Need professional printing in Nairobi?
            </h3>
            <p className="text-sm text-[#4F5D73]">
              Visit us at GHE Plaza, Jogoo Road or chat with our team on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={openWhatsApp}
            className="bg-[#0098D1] hover:bg-[#007DAB] text-white px-7 py-3.5 rounded-xl font-semibold text-sm shadow-md transition-colors inline-flex items-center gap-2 shrink-0 whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Us Now</span>
          </button>
        </div>

        <div className="mt-10 pt-8 border-t border-[#DFF3FC]">
          <button
            type="button"
            onClick={() => {
              navigate('blog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-[#0098D1] font-semibold text-sm hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Resource Centre</span>
          </button>
        </div>
      </section>
    </div>
  );
};
