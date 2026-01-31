import Link from 'next/link';
import { getSortedPostsData } from '../../lib/posts';

export default function BlogListing({ posts }) {
  const postsPerPage = 10;
  const displayPosts = posts.slice(0, postsPerPage);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">All Posts</h1>
      <div data-testid="post-list" className="space-y-4">
        {displayPosts.map((post) => (
          <div key={post.slug} data-testid={`post-card-${post.slug}`} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <Link href={`/posts/${post.slug}`} data-testid={`read-more-${post.slug}`} className="text-blue-500">
              Read More
            </Link>
          </div>
        ))}
      </div>
      {posts.length > postsPerPage && (
        <div data-testid="pagination" className="mt-8 flex gap-4">
          <button data-testid="pagination-prev" disabled>Prev</button>
          <button data-testid="pagination-next">Next</button>
        </div>
      )}
    </div>
  );
}

export async function getStaticProps() {
  const posts = getSortedPostsData();
  return { props: { posts } };
}