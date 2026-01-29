const fs = require('fs');
const path = require('path');
const RSS = require('rss');
const matter = require('gray-matter');

async function generateFeeds() {
  const postsDir = path.join(process.cwd(), 'content');
  const filenames = fs.readdirSync(postsDir);
  const baseUrl = 'https://example.com'; // Replace with your URL

  const feed = new RSS({
    title: 'My Next.js Blog',
    site_url: baseUrl,
    feed_url: `${baseUrl}/rss.xml`,
  });

  const sitemapEntries = filenames.map((filename) => {
    const slug = filename.replace(/\.mdx$/, '');
    const fullPath = path.join(postsDir, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(fileContents);

    feed.item({
      title: data.title,
      description: data.excerpt,
      url: `${baseUrl}/posts/${slug}`,
      date: data.date,
    });

    return `<url><loc>${baseUrl}/posts/${slug}</loc></url>`;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url><loc>${baseUrl}</loc></url>
      <url><loc>${baseUrl}/blog</loc></url>
      ${sitemapEntries.join('')}
    </urlset>`;

  fs.writeFileSync('./public/rss.xml', feed.xml());
  fs.writeFileSync('./public/sitemap.xml', sitemap);
}

generateFeeds();