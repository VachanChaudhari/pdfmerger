import React from 'react';
import { ToolInfo } from '../types';

interface ToolCardProps {
  tool: ToolInfo;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <a
      href={tool.path}
      className="block p-6 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-400 hover:shadow-lg transition-all duration-300 group"
    >
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
        {tool.icon}
      </div>
      <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">
        {tool.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        {tool.description}
      </p>
      <div className="mt-4 inline-block text-sky-600 dark:text-sky-400 font-medium text-sm group-hover:translate-x-2 transition-transform">
        Get Started →
      </div>
    </a>
  );
};

export default ToolCard;
