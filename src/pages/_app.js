import '../styles/globals.css';
import ThemeToggle from '../components/ThemeToggle';

export default function MyApp({ Component, pageProps }) {
  return (
    // The "dark:bg-gray-900" tells Tailwind: "If the 'dark' class is present on <html>, use this color."
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-500">
      <header className="p-4 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <a href="/" className="font-bold text-xl">MyBlog</a>
          <ThemeToggle />
        </div>
      </header>
      <Component {...pageProps} />
    </div>
  );
}