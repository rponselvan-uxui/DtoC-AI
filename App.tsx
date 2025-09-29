import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { CodeDisplay } from './components/CodeDisplay';
import { generateCodeFromImage } from './services/geminiService';

const App: React.FC = () => {
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerate = useCallback(async (imageFile: File, prompt: string) => {
    setIsLoading(true);
    setError('');
    setGeneratedCode('');
    try {
      const code = await generateCodeFromImage(imageFile, prompt);
      const cleanedCode = code.replace(/^```(?:tsx|jsx|html|javascript)?\s*|```$/g, '').trim();
      setGeneratedCode(cleanedCode);
    } catch (err: unknown) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate code. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-gray-900 text-brand-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <ImageUploader onGenerate={handleGenerate} isLoading={isLoading} />
          <CodeDisplay code={generatedCode} isLoading={isLoading} error={error} />
        </div>
      </main>
      <footer className="text-center py-6 text-brand-gray-500 text-sm">
        <p>Powered by Google Gemini. Built for brilliant UIs.</p>
      </footer>
    </div>
  );
};

export default App;
