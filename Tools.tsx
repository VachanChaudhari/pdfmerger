import React, { useMemo } from 'react';
import { TOOLS } from '../utils/constants';
import ToolCard from '../components/ToolCard';

const Tools: React.FC = () => {
  const groupedTools = useMemo(() => {
    const groups: Record<string, typeof TOOLS> = {};
    TOOLS.forEach((tool) => {
      if (!groups[tool.category]) {
        groups[tool.category] = [];
      }
      groups[tool.category].push(tool);
    });
    return groups;
  }, []);

  const categoryLabels: Record<string, string> = {
    combine: 'Merge & Combine',
    split: 'Split & Extract',
    edit: 'Edit & Modify',
    convert: 'Convert Format',
    security: 'Security',
    compress: 'Compress',
  };

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            All PDF Tools
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {TOOLS.length} free tools to process your PDFs entirely in your browser
          </p>
        </div>

        {Object.entries(groupedTools).map(([category, tools]) => (
          <div key={category} className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {categoryLabels[category] || category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Tools;
