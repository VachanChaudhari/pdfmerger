import React from 'react';

const Privacy: React.FC = () => {
  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Privacy Policy
        </h1>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Introduction
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              PDF Tools ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains our practices regarding data collection and your rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. No Data Collection
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              PDF Tools processes all files locally in your browser. We do not:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>• Upload your PDF files to any server</li>
              <li>• Store your files on our servers</li>
              <li>• Collect personal information</li>
              <li>• Track your activity or usage</li>
              <li>• Use cookies for tracking purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. Browser Storage
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              We may use browser storage (localStorage) only to store:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300 ml-4">
              <li>• Your theme preference (light/dark mode)</li>
              <li>• Your language preference</li>
              <li>• Other non-personal UI preferences</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 mt-4">
              This data is stored only on your device and is never sent to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Analytics
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              We do not use analytics services that track individual users. We may track anonymous, aggregated usage statistics to improve our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Third-Party Services
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              PDF Tools uses only open-source JavaScript libraries that process files locally. We do not use any third-party services that collect or transmit your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Changes to Privacy Policy
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              We may update this Privacy Policy from time to time. We will notify you of any changes by updating the "Last Updated" date below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Contact Us
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              If you have any questions about this Privacy Policy, please contact us through our contact page.
            </p>
          </section>

          <div className="border-t border-gray-200 dark:border-slate-700 pt-8 text-sm text-gray-600 dark:text-gray-400">
            <p>Last Updated: {new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Privacy;
