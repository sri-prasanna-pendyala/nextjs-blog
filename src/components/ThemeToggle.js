import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  // On mount, check the system preference or local storage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    }
  };

  return (
    <button
      data-testid="theme-toggle"
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:ring-2 ring-blue-400 transition-all"
      aria-label="Toggle Dark Mode"
    >
      {/* Sun Icon for Dark Mode (to switch to light) / Moon for Light Mode */}
      {theme === 'light' ? (
        <span className="text-xl">🌙</span> 
      ) : (
        <span className="text-xl">☀️</span>
      )}
    </button>
  );
}