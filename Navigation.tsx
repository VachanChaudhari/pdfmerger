import React from 'react';
import { useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-sky-600 dark:text-sky-400 font-semibold' : 'text-gray-600 dark:text-gray-400';
  };

  return (
    <ul className="flex items-center gap-8">
      <li>
        <a
          href="/"
          className={`hover:text-sky-600 dark:hover:text-sky-400 transition ${isActive('/')}`}
        >
          Home
        </a>
      </li>
      <li>
        <a
          href="/tools"
          className={`hover:text-sky-600 dark:hover:text-sky-400 transition ${isActive('/tools')}`}
        >
          Tools
        </a>
      </li>
      <li>
        <a
          href="/about"
          className={`hover:text-sky-600 dark:hover:text-sky-400 transition ${isActive('/about')}`}
        >
          About
        </a>
      </li>
      <li>
        <a
          href="/contact"
          className={`hover:text-sky-600 dark:hover:text-sky-400 transition ${isActive('/contact')}`}
        >
          Contact
        </a>
      </li>
    </ul>
  );
};

export default Navigation;
