import { MDXRemote } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import { NextSeo } from 'next-seo';
import { getPostData, getAllPostSlugs } from '../../lib/posts';
import MDXComponents from '../../components/MDXComponents';

export default function Post({ postData, mdxSource }) {
  return (
    <article data-testid="blog-post" className="max-w-3xl mx-auto py-12 px-4">
      <NextSeo 
        title={postData.title}
        description={postData.excerpt}
        openGraph={{ title: postData.title, description: postData.excerpt }}
      />
      <h1 data-testid="post-title" className="text-4xl font-bold mb-2">{postData.title}</h1>
      <p data-testid="reading-time" className="text-gray-500 mb-8">{postData.readingTime}</p>
      <div data-testid="post-content" className="prose dark:prose-invert max-w-none">
        <MDXRemote {...mdxSource} components={MDXComponents} />
      </div>
    </article>
  );
}

export async function getStaticPaths() {
  const paths = getAllPostSlugs();
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.slug);
  const mdxSource = await serialize(postData.content);
  return { props: { postData, mdxSource } };
}