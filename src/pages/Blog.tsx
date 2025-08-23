import React, { useState } from 'react';
import SectionHeading from '@/components/common/SectionHeading';
import BlogCard from '@/components/common/BlogCard';
import { mockBlogPosts } from '@/data/mockData';
import { Input } from '@/components/ui/input';
// import { Button } from '@/components/ui/button'; // Removed unused Button import
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import FadeIn from '@/components/animations/FadeIn';
import { Search } from 'lucide-react';

const ITEMS_PER_PAGE = 6; // Assuming more blog posts in a real scenario

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = mockBlogPosts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-light-cream py-20">
      <div className="container">
        <SectionHeading
          title="Our Latest Blog Posts"
          subtitle="Stay updated with our travel guides, tips, and inspiring stories from around the world."
        />

        {/* Search Bar */}
        <FadeIn delay={0.2} className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-warm-sand" />
            <Input
              type="text"
              placeholder="Search blog posts..."
              className="pl-10 pr-4 py-2 rounded-lg border-warm-sand/30 focus:border-deep-ocean-blue focus:ring-deep-ocean-blue"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // Reset pagination on search
              }}
              aria-label="Search blog posts"
            />
          </div>
        </FadeIn>

        {paginatedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} delay={0.1 + index * 0.05} />
            ))}
          </div>
        ) : (
          <FadeIn delay={0.3} className="text-center text-dark-text/70 text-xl py-16">
            No blog posts found matching your search.
          </FadeIn>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <FadeIn delay={0.5} className="mt-16">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 hover:text-light-cream disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </PaginationItem>
                {[...Array(totalPages)].map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink
                      onClick={() => setCurrentPage(i + 1)}
                      isActive={currentPage === i + 1}
                      className={currentPage === i + 1 ? 'bg-warm-sand text-dark-text hover:bg-warm-sand/80' : 'text-deep-ocean-blue hover:bg-warm-sand/20'}
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="bg-deep-ocean-blue text-light-cream hover:bg-deep-ocean-blue/90 hover:text-light-cream disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </FadeIn>
        )}
      </div>
    </div>
  );
};

export default Blog;
