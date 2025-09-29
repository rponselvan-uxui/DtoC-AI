import React from 'react';
import { CodeIcon } from './icons/CodeIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-brand-gray-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-brand-gray-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-3">
          <CodeIcon className="w-8 h-8 text-brand-blue-light" />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Design to Code <span className="text-brand-blue-light">AI</span>
          </h1>
        </div>
      </div>
    </header>
  );
};
