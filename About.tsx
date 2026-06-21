import React from 'react';

const About: React.FC = () => {
  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          About PDF Tools
        </h1>

        <div className="prose prose-invert max-w-none">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              What is PDF Tools?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              PDF Tools is a free, open-source collection of PDF utilities that run entirely in your web browser. We believe that PDF processing shouldn't require expensive software, account registrations, or uploading your files to unknown servers.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Every tool on this site processes your files locally in your browser using advanced JavaScript libraries. Your files never leave your device, ensuring complete privacy and security.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              To provide users with free, secure, and easy-to-use PDF tools that work entirely in the browser, eliminating the need for expensive software subscriptions or cloud uploads.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Key Features
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-sky-600 dark:text-sky-400 font-bold mt-1">✓</span>
                <span>No registration or login required</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-600 dark:text-sky-400 font-bold mt-1">✓</span>
                <span>100% free, no ads, no hidden fees</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-600 dark:text-sky-400 font-bold mt-1">✓</span>
                <span>All processing happens in your browser</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-600 dark:text-sky-400 font-bold mt-1">✓</span>
                <span>Works offline after initial load</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-600 dark:text-sky-400 font-bold mt-1">✓</span>
                <span>Responsive design for desktop and mobile</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-600 dark:text-sky-400 font-bold mt-1">✓</span>
                <span>Open source and transparent</span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Technology Stack
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              PDF Tools is built with modern web technologies:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• <strong>React</strong> - UI framework</li>
              <li>• <strong>TypeScript</strong> - Type-safe JavaScript</li>
              <li>• <strong>pdf-lib</strong> - PDF manipulation library</li>
              <li>• <strong>PDF.js</strong> - PDF rendering and processing</li>
              <li>• <strong>Tailwind CSS</strong> - Styling framework</li>
              <li>• <strong>Vite</strong> - Build tool</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
