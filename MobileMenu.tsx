import React from 'react';
import { useLocation } from 'react-router-dom';

interface MobileMenuProps {
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ onClose }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 font-semibold' : 'text-gray-700 dark:text-gray-300';
  };

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div className="md:hidden border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <nav className="space-y-1 p-4">
        <a
          href="/"
          className={`block px-4 py-2 rounded-lg transition ${isActive('/')}`}
          onClick={handleLinkClick}
        >
          Home
        </a>
        <a
          href="/tools"
          className={`block px-4 py-2 rounded-lg transition ${isActive('/tools')}`}
          onClick={handleLinkClick}
        >
          Tools
        </a>
        <a
          href="/about"
          className={`block px-4 py-2 rounded-lg transition ${isActive('/about')}`}
          onClick={handleLinkClick}
        >
          About
        </a>
        <a
          href="/contact"
          className={`block px-4 py-2 rounded-lg transition ${isActive('/contact')}`}
          onClick={handleLinkClick}
        >
          Contact
        </a>
        <div className="border-t border-gray-200 dark:border-slate-700 pt-4 mt-4 space-y-1">
          <a
            href="/privacy"
            className="block px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-sky-600 dark:hover:text-sky-400 transition"
            onClick={handleLinkClick}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="block px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-sky-600 dark:hover:text-sky-400 transition"
            onClick={handleLinkClick}
          >
            Terms of Service
          </a>
        </div>
      </nav>
    </div>
  );
};

export default MobileMenu;
