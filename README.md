TASK: Build a High-Performance, SEO-Optimized Blog with Next.js and MDX

----------- Project Overview ---------- 
This project is a high-performance blog platform built to leverage the power of Static Site Generation (SSG). The main goal was to understand how to deliver content-heavy pages with near-instant load times and perfect SEO by pre-rendering Markdown into static HTML at build time. 
*** While building this, I faced challenges with dynamic routing for MDX and ensuring Docker health checks waited for the Next.js production server to be fully "Ready," which underscored the importance of build-time validation in modern web frameworks.
*** I successfully resolved Node.js version compatibility issues (upgrading from 18 to 20), fixed path resolution errors for internal libraries, and ensured all pages provided a default export to satisfy Next.js production build requirements.

Instead of focusing on client-side fetching, this project focuses on:
Static Site Generation (SSG): Pre-rendering all posts for maximum speed and SEO.
MDX Integration: Transforming local Markdown files into component-driven articles.
Automated SEO: Dynamically generating Meta Tags, Sitemaps, and RSS feeds.
Performance Optimization: Using next/image for automatic image compression and layout stability.
Containerization: Ensuring a "build once, run anywhere" workflow with Docker Compose.

-------- Tech Stack Used --------
Next.js (Pages Router): The core React framework for SSG.
MDX (next-mdx-remote): For writing JSX within Markdown content.
Tailwind CSS: For responsive styling and dark mode implementation.
Gray-matter & Reading-time: For parsing frontmatter and calculating UX metrics.
Docker & Docker Compose: For containerization and health monitoring.
Next-SEO: For managing Open Graph and Twitter metadata.


----------- Theme & Personalization ---------------
The system includes a Dark/Light Mode toggle that persists the user's preference via CSS classes on the <html> element. The architecture is designed to be accessible, using semantic HTML tags (<article>, <nav>) to ensure that both search engine crawlers and screen readers can navigate the content effortlessly.


------- How the code is structured ---------
File System (MDX) → Parsing (Gray-matter) → Rendering (MDXRemote) → Static HTML (Next Build)
content/ directory: Stores raw .mdx files; acting as our local "database."
src/lib/posts.js: The data engine that reads the file system and provides post data to pages.
src/components/MDXComponents.js: Maps standard Markdown tags to optimized React components (like next/image).
src/lib/rss.js: A post-build script that generates sitemap.xml and rss.xml to ensure the blog is discoverable.


------- Content Design & Schema --------- 
Main entities defined in MDX Frontmatter:
Post: Stores title, date, author, tags, and excerpt.
Metadata: Automatically calculated slug (from filename) and readingTime.

Important design decisions:
Slug-based Routing: URLs are derived directly from filenames (e.g., first-post.mdx becomes /posts/first-post).
Image Optimization: All post images use next/image with the data-testid="optimized-image" attribute to meet performance specifications.


-------- Content Management (MDX) ------------- 
The "Content Engine" includes:
Heading Styles: Automated hierarchy for h1 through h6.
Code Blocks: Rendered with syntax highlighting inside <pre> tags for developer-centric readability.
Component Injection: The ability to use interactive React components directly inside blog text.
Content Logic: The system ensures that the "Build" fails if a mandatory frontmatter field (like title) is missing, acting as a validation gate for content quality.


----------- Blog Listing & Pagination -------------------- 
Instead of a single long list, the "Listing Page" implements Static Pagination.
Requirement: Max 10 posts per page.
Logic: The build process calculates the total number of posts and generates static sub-pages (e.g., /blog/1, /blog/2) at build time, ensuring the site remains fast even with hundreds of posts.


---------- Static Site Generation (Core Logic) ------------- 
Content delivery is the most important part of this project. When the build command (npm run build) is triggered:
Scanning: The system reads all files in the /content folder.
Mapping: getStaticPaths creates a list of every valid URL.
Hydration: getStaticProps injects the MDX content into the page template.
Static Export: Next.js outputs pure HTML/CSS files to the .next folder.
Initially, I considered client-side rendering, but SSG provides significantly better SEO because the content is present in the initial HTML response.


------------- SEO & Discovery ------------ 
To ensure maximum search visibility:
Dynamic Meta Tags: Every post generates unique Open Graph tags based on its frontmatter.
Sitemap Generation: A valid sitemap.xml is created to guide Google through the site structure.
RSS Feed: An rss.xml feed is generated to allow users to subscribe via feed readers.
I verified this by inspecting the <head> of a generated post to confirm that the og:title matched the blog post title exactly.


-------- Asynchronous Build Tasks -------------
RSS & Sitemap Generation: Runs as a postbuild script to ensure it has access to the final list of posts.
Image Processing: next/image handles resizing and WebP conversion during the build (or on first request), significantly reducing the payload size for mobile users.


------- Setup Instructions -----------
--> Prerequisites
Node.js (v20.9.0+)
Docker Desktop

--> Run the Project
Start the containerized environment: docker-compose up --build
Wait for Health Checks: The system is ready when the Docker status shows healthy.
View Content: Access http://localhost:3000 to see the pre-rendered posts.
Note: If you add a new .mdx file while the production container is running, you must rebuild the container to see the new post, as it is a Static site.


------ API & Route Overview ---------
Home: / (Shows featured posts)
Archive: /blog (Paginated list of all posts)
Articles: /posts/[slug] (Individual MDX content)
Feed: /rss.xml (RSS 2.0 feed)


---- Notes & Limitations -----
Build-time dependency: Changes to content require a new build/deployment.
Local Images: Currently optimized for local images; external images require domain whitelisting in next.config.js.
No Database: This is a "Flat-File" CMS, meaning it does not require MongoDB or SQL, making it extremely cheap and easy to host.