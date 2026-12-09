import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BlogPost } from '../data/blogs';

interface HomeJournalPreviewProps {
  blogs: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
  onOpenJournal: () => void;
}

const Eyebrow: React.FC<{ children: React.ReactNode; accent?: boolean }> = ({
  children,
  accent = false,
}) => (
  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6a6a6a]">
    {accent && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" aria-hidden="true" />}
    <span>{children}</span>
  </p>
);

/** Latest three Journal entries, surfaced on the homepage. */
export const HomeJournalPreview: React.FC<HomeJournalPreviewProps> = ({
  blogs,
  onSelectPost,
  onOpenJournal,
}) => {
  const posts = blogs.slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="w-full bg-transparent px-4 py-16 text-[#222222] sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow accent>The Alberka Journal</Eyebrow>
            <h2 className="mt-4 max-w-[20ch] text-[30px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#222222] sm:text-[40px]">
              Auction notes, engineering and ownership.
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-[1.75] text-[#6a6a6a]">
              Technical guides written by the desks that inspect, clear and prepare every unit.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenJournal}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#222222] transition-colors hover:bg-[#ebebeb] sm:self-auto"
          >
            <span>Read the Journal</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onSelectPost(post)}
              className="group flex cursor-pointer flex-col rounded-[16px] bg-white p-3 text-left transition-colors hover:bg-[#fcfcfc]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#f0f0f0]">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a8a8a]">
                  <span className="text-[#DC2626]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="mt-2 line-clamp-2 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-[#222222]">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#6a6a6a]">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#ebebeb] pt-3.5 mt-4">
                  <span className="text-[11.5px] text-[#8a8a8a]">{post.publishedDate}</span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#222222]">
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeJournalPreview;
