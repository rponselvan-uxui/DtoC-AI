import React from 'react';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface CodeDisplayProps {
  code: string;
  isLoading: boolean;
  error: string;
}

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-brand-gray-500 p-8">
    <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
    <h3 className="text-lg font-semibold text-brand-gray-400">Your generated code will appear here.</h3>
    <p className="mt-1 text-sm">Upload a design and provide instructions to get started.</p>
  </div>
);

const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-brand-gray-400 p-8">
    <SpinnerIcon className="w-12 h-12 mb-4 animate-spin text-brand-blue-light" />
    <h3 className="text-lg font-semibold">Generating your code...</h3>
    <p className="mt-1 text-sm text-brand-gray-500">The AI is analyzing your design. This may take a moment.</p>
  </div>
);

const ErrorState: React.FC<{ error: string }> = ({ error }) => (
  <div className="flex flex-col items-center justify-center h-full text-center text-red-400 p-8">
    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <h3 className="text-lg font-semibold">An Error Occurred</h3>
    <p className="mt-1 text-sm max-w-md">{error}</p>
  </div>
);


export const CodeDisplay: React.FC<CodeDisplayProps> = ({ code, isLoading, error }) => {
  const [isCopied, copy] = useCopyToClipboard();

  const handleCopy = () => {
    copy(code);
  };

  const hasContent = !isLoading && !error && code;

  return (
    <div className="bg-brand-gray-800 rounded-lg border border-brand-gray-700 shadow-lg flex flex-col h-[70vh] lg:h-auto">
      <div className="flex justify-between items-center p-3 border-b border-brand-gray-700">
        <h2 className="text-lg font-semibold text-white">3. Generated Code</h2>
        {hasContent && (
          <button
            onClick={handleCopy}
            className="flex items-center space-x-2 bg-brand-gray-700 hover:bg-brand-gray-600 disabled:opacity-50 text-brand-gray-200 text-sm font-medium py-1 px-3 rounded-md transition-colors"
            disabled={isCopied}
          >
            <ClipboardIcon className="w-4 h-4" />
            <span>{isCopied ? 'Copied!' : 'Copy'}</span>
          </button>
        )}
      </div>
      <div className="flex-grow overflow-auto bg-[#0d1117] rounded-b-lg">
        {isLoading ? <LoadingState /> :
         error ? <ErrorState error={error} /> :
         code ? (
          <pre className="p-4 text-sm text-gray-300 whitespace-pre-wrap break-words"><code className="font-mono">{code}</code></pre>
         ) : <Placeholder />}
      </div>
    </div>
  );
};
