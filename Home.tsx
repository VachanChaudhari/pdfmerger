import React from 'react';
import { TOOLS } from '../utils/constants';
import ToolCard from '../components/ToolCard';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const featuredTools = TOOLS.slice(0, 6);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6 inline-block">
            <span className="text-6xl">📄</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Free Online PDF Tools
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Process PDFs entirely in your browser. Merge, split, rotate, compress, convert, and more. No uploads, no backend, 100% secure and free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/tools"
              className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-lg transition"
            >
              Explore All Tools
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/merge"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 font-semibold py-3 px-8 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
            >
              Start Merging
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Popular PDF Tools
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Choose from our collection of free, browser-based PDF tools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="text-center">
            <a
              href="/tools"
              className="inline-flex items-center gap-2 text-sky-600 dark:text-sky-400 font-semibold hover:text-sky-700 dark:hover:text-sky-300 transition"
            >
              View all {TOOLS.length} tools
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 dark:bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose PDF Tools?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                100% Secure
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                All processing happens in your browser. Your files never leave your device.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                Lightning Fast
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                No server uploads mean instant processing of your PDF files.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                Completely Free
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                No account needed, no subscriptions, no hidden fees. Ever.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
