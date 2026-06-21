import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
              PDF Tools
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Free online PDF tools that work entirely in your browser. No uploads, no backend, 100% secure.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Tools
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/merge" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  Merge PDF
                </a>
              </li>
              <li>
                <a href="/split" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  Split PDF
                </a>
              </li>
              <li>
                <a href="/compress" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  Compress PDF
                </a>
              </li>
              <li>
                <a href="/tools" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  All Tools
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/about" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="https://github.com" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/privacy" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-sky-600 dark:hover:text-sky-400 transition">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-slate-700 pt-8">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} PDF Tools. All rights reserved. Built with React, TypeScript, and pdf-lib.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
