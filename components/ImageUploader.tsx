import React, { useState, useCallback, useRef } from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface ImageUploaderProps {
  onGenerate: (imageFile: File, prompt: string) => void;
  isLoading: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onGenerate, isLoading }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('Create a responsive card component based on this design.');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      // Basic validation feedback
      alert('Please upload a valid image file (PNG, JPG, etc.).');
    }
  }, []);
  
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileChange(e.target.files?.[0] || null);
  };

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files?.[0] || null);
  }, [handleFileChange]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (imageFile && prompt && !isLoading) {
      onGenerate(imageFile, prompt);
    }
  };
  
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  }

  return (
    <div className="bg-brand-gray-800 p-6 rounded-lg border border-brand-gray-700 shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-white">1. Upload Your Design</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label 
            htmlFor="image-upload" 
            className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              isDragging ? 'border-brand-blue-light bg-brand-gray-700/50' : 'border-brand-gray-600 hover:border-brand-gray-500 hover:bg-brand-gray-700/30'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {imageUrl ? (
              <img src={imageUrl} alt="Design preview" className="max-h-full max-w-full object-contain rounded-md p-2"/>
            ) : (
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                  <svg className="w-8 h-8 mb-4 text-brand-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                  </svg>
                  <p className="mb-2 text-sm text-brand-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-brand-gray-500">PNG, JPG, GIF, WEBP</p>
              </div>
            )}
             <input id="image-upload" ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={onFileChange} />
          </label>
          {imageFile && (
            <div className="mt-2 text-sm text-brand-gray-400 flex justify-between items-center">
              <span>{imageFile.name}</span>
              <button type="button" onClick={triggerFileSelect} className="text-brand-blue-light hover:underline">Change</button>
            </div>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="prompt" className="block text-xl font-semibold mb-2 text-white">2. Add Instructions</label>
          <textarea
            id="prompt"
            rows={3}
            className="w-full bg-brand-gray-900 border border-brand-gray-600 rounded-md p-3 text-brand-gray-200 focus:ring-2 focus:ring-brand-blue-light focus:border-brand-blue-light transition-all"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Generate a login form based on this."
            disabled={isLoading}
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-brand-blue hover:bg-brand-blue-light disabled:bg-brand-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors"
          disabled={!imageFile || !prompt || isLoading}
        >
          {isLoading ? (
            <>
              <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
              Generating...
            </>
          ) : (
            'Generate Code'
          )}
        </button>
      </form>
    </div>
  );
};
